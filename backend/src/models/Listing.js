const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },

  category: {
    type: String,
    enum: ['food', 'vegetables', 'clothes', 'furniture', 'books', 'learning', 'teaching', 'volunteering'],
    required: true
  },

  type: {
    type: String,
    enum: ['give', 'receive'],
    required: true
  },

  // Conditional fields
  description: String,
  quantity: Number,
  unit: String, // kg, pieces, etc.
  condition: { type: String, enum: ['first-hand', 'second-hand'] },
  expiry: Date, // for food items

  // Pricing
  price: { type: Number, default: 0 },
  priceType: { type: String, enum: ['free', 'minimal', 'discounted', 'full'], default: 'free' },
  platformProfit: Number, // 10% goes to NGO fund
  ngoFund: Number, // 10% contribution

  // For skill-based listings (teaching, learning, volunteering)
  subject: String,
  skills: [String],
  mode: { type: String, enum: ['online', 'offline', 'hybrid'] },
  availability: String, // time slots
  ageRequirement: Number, // minimum age

  // Location
  location: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    coordinates: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: [0, 0] }
    }
  },

  // Media
  images: [String],
  videos: [String],

  // Status
  status: { type: String, enum: ['active', 'completed', 'cancelled'], default: 'active' },
  applicants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  acceptedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },

  // Engagement
  views: { type: Number, default: 0 },
  rating: { type: Number, default: 5 },

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Listing', listingSchema);
