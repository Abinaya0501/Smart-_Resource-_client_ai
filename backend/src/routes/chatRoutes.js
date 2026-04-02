const express = require('express');
const { authMiddleware, findUserById } = require('../middleware/authMiddleware');

const router = express.Router();

// In-memory chat store
const chatStore = new Map();

// ===== GET OR CREATE CHAT =====
router.post('/start', authMiddleware, async (req, res) => {
  try {
    const { recipientId } = req.body;

    const participants = [req.userId, recipientId].sort();
    const conversationId = participants.join('_');

    let chat = chatStore.get(conversationId);

    if (!chat) {
      chat = {
        conversationId,
        participants,
        messages: [],
        createdAt: new Date(),
        lastMessageAt: new Date()
      };
      chatStore.set(conversationId, chat);
    }

    res.json({ success: true, chat });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to start chat' });
  }
});

// ===== GET CHAT HISTORY =====
router.get('/:conversationId', authMiddleware, async (req, res) => {
  try {
    const chat = chatStore.get(req.params.conversationId);
    
    if (!chat) {
      return res.status(404).json({ success: false, message: 'Chat not found' });
    }

    // Populate participants
    const populatedChat = {
      ...chat,
      participants: chat.participants.map(pid => findUserById(pid) || pid)
    };

    res.json({ success: true, chat: populatedChat });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch chat' });
  }
});

// ===== GET ALL CONVERSATIONS =====
router.get('/', authMiddleware, async (req, res) => {
  try {
    let chats = Array.from(chatStore.values())
      .filter(chat => chat.participants.includes(req.userId))
      .sort((a, b) => new Date(b.lastMessageAt) - new Date(a.lastMessageAt));

    // Populate participants
    const populatedChats = chats.map(chat => ({
      ...chat,
      participants: chat.participants.map(pid => findUserById(pid) || pid)
    }));

    res.json({ success: true, chats: populatedChats });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch conversations' });
  }
});

module.exports = router;
