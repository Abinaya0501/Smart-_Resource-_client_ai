const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    coordinates: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: [0, 0] } // [longitude, latitude]
    }
  },
  roles: {
    type: [String],
    enum: ['customer', 'ngo', 'volunteer', 'sponsor', 'delivery'],
    default: ['customer']
  },
  primaryRole: { type: String, default: 'customer' },

  // Verification
  phoneVerified: { type: Boolean, default: false },
  emailVerified: { type: Boolean, default: false },

  // Profile
  avatar: String,
  bio: String,
  rating: { type: Number, default: 5, min: 1, max: 5 },
  totalRatings: { type: Number, default: 0 },

  // OTP & Security
  otp: { code: String, expiresAt: Date },
  lastOtpSent: Date,

  // Timestamps
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, {
  index: { coordinates: '2dsphere' }
});

module.exports = mongoose.model('User', userSchema);
