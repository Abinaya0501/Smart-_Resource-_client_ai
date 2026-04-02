const express = require('express');
const { body, validationResult } = require('express-validator');
const { authMiddleware, findUserById } = require('../middleware/authMiddleware');

const router = express.Router();

// In-memory transaction store
const transactionStore = new Map();
let transactionIdCounter = 1;

// Initialize Stripe only if secret key is provided
let stripe = null;
const isStripeConfigured = process.env.STRIPE_SECRET_KEY && process.env.STRIPE_SECRET_KEY.startsWith('sk_');

if (isStripeConfigured) {
  try {
    stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
    console.log('✅ Stripe configured successfully');
  } catch (error) {
    console.warn('⚠️  Stripe configuration failed:', error.message);
  }
} else {
  console.warn('⚠️  Stripe not configured. Using mock payment service for development.');
}

// ===== CREATE PAYMENT INTENT =====
router.post('/create-payment', authMiddleware, [
  body('listingId').notEmpty().withMessage('Listing ID required'),
  body('receiverId').notEmpty().withMessage('Receiver ID required'),
  body('amount').isFloat({ min: 0 }).withMessage('Invalid amount')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { listingId, receiverId, amount } = req.body;

    // Calculate fees
    const platformProfit = Math.round(amount * 0.1);
    const ngoFund = platformProfit; // 10% goes to NGO
    const finalAmount = amount + platformProfit;

    // Create transaction record
    const transactionId = `txn_${transactionIdCounter++}`;
    const transaction = {
      _id: transactionId,
      listingId,
      senderId: req.userId,
      receiverId,
      amount,
      platformProfit,
      ngoFund,
      finalAmount,
      paymentStatus: 'pending',
      deliveryStatus: 'pending',
      stripePaymentId: null,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    transactionStore.set(transactionId, transaction);

    // If Stripe is not configured, use mock
    if (!isStripeConfigured || !stripe) {
      console.log(`💳 [DEV MODE] Mock payment intent created for ₹${finalAmount}`);
      return res.json({
        success: true,
        clientSecret: `pi_mock_${Date.now()}_secret_${Math.random().toString(36).substr(2, 9)}`,
        transactionId: transactionId,
        amount: finalAmount,
        mode: 'development'
      });
    }

    // Create Stripe PaymentIntent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(finalAmount * 100), // Stripe uses cents
      currency: 'inr',
      metadata: {
        transactionId: transaction._id.toString(),
        userId: req.userId
      }
    });

    res.json({
      success: true,
      clientSecret: paymentIntent.client_secret,
      transactionId: transaction._id,
      amount: finalAmount
    });
  } catch (error) {
    console.error('❌ Payment creation error:', error);
    res.status(500).json({ success: false, message: 'Failed to create payment' });
  }
});

// ===== CONFIRM PAYMENT =====
router.post('/confirm-payment', authMiddleware, [
  body('transactionId').notEmpty().withMessage('Transaction ID required'),
  body('paymentIntentId').notEmpty().withMessage('Payment intent ID required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { transactionId, paymentIntentId } = req.body;

    // If using mock payment (development mode)
    if (!isStripeConfigured || !stripe) {
      console.log(`💳 [DEV MODE] Mock payment confirmed for ${transactionId}`);

      const transaction = transactionStore.get(transactionId);
      if (!transaction) {
        return res.status(404).json({ success: false, message: 'Transaction not found' });
      }

      transaction.paymentStatus = 'completed';
      transaction.stripePaymentId = paymentIntentId;
      transaction.deliveryStatus = 'pending';
      transaction.updatedAt = new Date();

      return res.json({
        success: true,
        message: 'Payment confirmed successfully (development mode)',
        transaction,
        ngoContribution: transaction.ngoFund,
        mode: 'development'
      });
    }

    // Verify with Stripe
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    if (paymentIntent.status !== 'succeeded') {
      return res.status(400).json({ success: false, message: 'Payment not successful' });
    }

    // Update transaction
    const transaction = transactionStore.get(transactionId);
    if (!transaction) {
      return res.status(404).json({ success: false, message: 'Transaction not found' });
    }

    transaction.paymentStatus = 'completed';
    transaction.stripePaymentId = paymentIntentId;
    transaction.deliveryStatus = 'pending';
    transaction.updatedAt = new Date();

    res.json({
      success: true,
      message: 'Payment confirmed successfully',
      transaction,
      ngoContribution: transaction.ngoFund
    });
  } catch (error) {
    console.error('❌ Payment confirmation error:', error);
    res.status(500).json({ success: false, message: 'Failed to confirm payment' });
  }
});

// ===== GET TRANSACTION HISTORY =====
router.get('/transactions', authMiddleware, async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    // Filter transactions for current user
    let transactions = Array.from(transactionStore.values()).filter(t => 
      t.senderId === req.userId || t.receiverId === req.userId
    );
    
    const total = transactions.length;
    
    // Sort by createdAt desc and paginate
    transactions = transactions
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(skip, skip + parseInt(limit));
    
    // Populate user and listing info
    const populatedTransactions = transactions.map(t => ({
      ...t,
      senderId: findUserById(t.senderId) || t.senderId,
      receiverId: findUserById(t.receiverId) || t.receiverId
    }));

    res.json({
      success: true,
      transactions: populatedTransactions,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: parseInt(page)
      }
    });
  } catch (error) {
    console.error('❌ Get transactions error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch transactions' });
  }
});

// ===== WEBHOOK (Stripe payment updates) =====
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  try {
    // Skip webhook if Stripe is not configured
    if (!isStripeConfigured || !stripe) {
      console.log('⚠️  Webhook received but Stripe is not configured. Skipping.');
      return res.json({ received: true });
    }

    const sig = req.headers['stripe-signature'];
    const event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );

    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent = event.data.object;
      const transactionId = paymentIntent.metadata.transactionId;

      const transaction = transactionStore.get(transactionId);
      if (transaction) {
        transaction.paymentStatus = 'completed';
        transaction.stripePaymentId = paymentIntent.id;
        transaction.updatedAt = new Date();
      }
    }

    if (event.type === 'payment_intent.payment_failed') {
      const paymentIntent = event.data.object;
      const transactionId = paymentIntent.metadata.transactionId;

      const transaction = transactionStore.get(transactionId);
      if (transaction) {
        transaction.paymentStatus = 'failed';
        transaction.updatedAt = new Date();
      }
    }

    res.json({ received: true });
  } catch (error) {
    console.error('❌ Webhook error:', error);
    res.status(400).send(`Webhook error: ${error.message}`);
  }
});

module.exports = router;
