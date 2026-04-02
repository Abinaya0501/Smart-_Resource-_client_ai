const Chat = require('../models/Chat');

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('✅ User connected:', socket.id);

    // Join room for user
    socket.on('join-room', (userId) => {
      socket.join(`user_${userId}`);
      console.log(`User ${userId} joined room`);
    });

    // Handle new message
    socket.on('send-message', async (data) => {
      try {
        const { conversationId, senderId, text } = data;

        const chat = await Chat.findOne({ conversationId });
        if (chat) {
          chat.messages.push({
            senderId,
            text,
            timestamp: new Date(),
            read: false
          });
          chat.lastMessage = text;
          chat.lastMessageAt = new Date();
          await chat.save();

          // Emit to both participants
          io.to(`user_${chat.participants[0]}`).emit('new-message', {
            conversationId,
            message: chat.messages[chat.messages.length - 1]
          });
          io.to(`user_${chat.participants[1]}`).emit('new-message', {
            conversationId,
            message: chat.messages[chat.messages.length - 1]
          });
        }
      } catch (error) {
        console.error('Message error:', error);
      }
    });

    // Live location tracking
    socket.on('update-location', (data) => {
      const { userId, latitude, longitude } = data;
      io.emit('delivery-location-update', {
        userId,
        latitude,
        longitude,
        timestamp: new Date()
      });
    });

    // Handle disconnect
    socket.on('disconnect', () => {
      console.log('❌ User disconnected:', socket.id);
    });
  });
};
