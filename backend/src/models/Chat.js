const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
  conversationId: String, // unique identifier for unique pair
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }],

  messages: [{
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    text: String,
    attachments: [String], // file URLs
    timestamp: { type: Date, default: Date.now },
    read: { type: Boolean, default: false },
    readAt: Date
  }],

  lastMessage: String,
  lastMessageAt: Date,
  unreadCount: { type: Number, default: 0 },

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Chat', chatSchema);
