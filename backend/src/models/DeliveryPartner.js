const mongoose = require('mongoose');

const deliveryPartnerSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  // Documents
  documents: {
    profilePhoto: String,
    drivingLicense: String,
    panCard: String,
    vehicleRC: String,
    insurance: String,
    fitnessCertificate: String
  },

  // Vehicle Info
  vehicle: {
    type: { type: String, enum: ['bike', 'auto', 'van'], required: true },
    number: { type: String, required: true },
    insuranceValidity: Date
  },

  // Verification
  verified: { type: Boolean, default: false },
  verificationStatus: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  rejectionReason: String,

  // Statistics
  totalDeliveries: { type: Number, default: 0 },
  completedDeliveries: { type: Number, default: 0 },
  cancelledDeliveries: { type: Number, default: 0 },
  rating: { type: Number, default: 5, min: 1, max: 5 },
  totalRatings: { type: Number, default: 0 },

  // Earnings
  totalEarnings: { type: Number, default: 0 },
  monthlyEarnings: { type: Number, default: 0 },

  // Status
  isActive: { type: Boolean, default: false },
  isOnline: { type: Boolean, default: false },
  currentLocation: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], default: [0, 0] }
  },

  // Bank Info
  bankDetails: {
    accountHolderName: String,
    accountNumber: String,
    ifscCode: String,
    bankName: String
  },

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('DeliveryPartner', deliveryPartnerSchema);
