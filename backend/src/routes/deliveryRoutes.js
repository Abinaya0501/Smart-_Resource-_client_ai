const express = require('express');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

// In-memory stores
const partnerStore = new Map();
const transactionStore = new Map();
let partnerIdCounter = 1;
let transactionIdCounter = 1;

// ===== REGISTER DELIVERY PARTNER =====
router.post('/register', authMiddleware, async (req, res) => {
  try {
    const { vehicle, bankDetails, documents } = req.body;

    const partnerId = `partner_${partnerIdCounter++}`;
    const partner = {
      _id: partnerId,
      userId: req.userId,
      vehicle,
      bankDetails,
      documents: documents || [],
      verificationStatus: 'pending',
      verified: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    partnerStore.set(partnerId, partner);
    res.json({ success: true, partner });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to register' });
  }
});

// ===== GET ACTIVE DELIVERIES =====
router.get('/active', authMiddleware, async (req, res) => {
  try {
    const partner = Array.from(partnerStore.values()).find(p => p.userId === req.userId);
    
    if (!partner) {
      return res.json({ success: true, deliveries: [] });
    }

    const deliveries = Array.from(transactionStore.values()).filter(t => 
      t.deliveryPartnerId === partner._id &&
      ['pending', 'picked', 'in_transit'].includes(t.deliveryStatus)
    );

    res.json({ success: true, deliveries });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch deliveries' });
  }
});

// ===== UPDATE DELIVERY STATUS =====
router.put('/:deliveryId/status', authMiddleware, async (req, res) => {
  try {
    const { status, otp } = req.body;

    const transaction = transactionStore.get(req.params.deliveryId);
    
    if (!transaction) {
      return res.status(404).json({ success: false, message: 'Delivery not found' });
    }

    transaction.deliveryStatus = status;
    transaction.updatedAt = new Date();

    res.json({ success: true, transaction });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update status' });
  }
});

module.exports = router;
