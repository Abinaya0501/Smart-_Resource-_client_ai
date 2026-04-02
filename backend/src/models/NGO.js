const mongoose = require('mongoose');

const ngoSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  orgName: { type: String, required: true },
  registrationId: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  mission: String,
  description: String,

  // Documents
  documents: [{
    type: String, // file path or URL
    uploadedAt: { type: Date, default: Date.now }
  }],

  // Verification
  verified: { type: Boolean, default: false },
  verificationStatus: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  verifiedBadge: { type: Boolean, default: false },
  rejectionReason: String,

  // Location
  headquarters: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    coordinates: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: [0, 0] }
    }
  },

  // Operations
  needs: [String], // Types of help needed
  volunteers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  totalTransactions: { type: Number, default: 0 },
  totalBeneficiaries: { type: Number, default: 0 },

  // Contact
  contactPerson: String,
  phone: String,
  website: String,

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('NGO', ngoSchema);
