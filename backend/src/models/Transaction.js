const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  listingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Listing', required: true },
  senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  receiverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  deliveryPartnerId: { type: mongoose.Schema.Types.ObjectId, ref: 'DeliveryPartner' },
  ngoId: { type: mongoose.Schema.Types.ObjectId, ref: 'NGO' },

  // Amount breakdown
  amount: Number,
  platformProfit: Number,
  ngoFund: Number, // 10% of platform profit
  deliveryCharges: Number,
  finalAmount: Number,

  // Payment
  paymentMethod: { type: String, enum: ['upi', 'card', 'wallet', 'free'], default: 'free' },
  paymentStatus: { type: String, enum: ['pending', 'completed', 'failed', 'refunded'], default: 'pending' },
  stripePaymentId: String,

  // Delivery
  deliveryStatus: {
    type: String,
    enum: ['pending', 'picked', 'in_transit', 'delivered', 'cancelled'],
    default: 'pending'
  },
  pickupOTP: String,
  deliveryOTP: String,
  pickupTime: Date,
  deliveryTime: Date,

  // Rating & Feedback
  senderRating: Number,
  receiverRating: Number,
  senderFeedback: String,
  receiverFeedback: String,

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Transaction', transactionSchema);
