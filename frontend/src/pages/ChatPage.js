import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import apiClient from '../api/apiClient';

const ChatPage = ({ socket }) => {
  const { userId } = useParams();
  const { user, token } = useAuth();
  const { showError } = useNotification();

  const [conversation, setConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (userId && userId !== 'all') {
      fetchConversation();
      setupSocketListeners();
    } else {
      setLoading(false);
    }
  }, [userId]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const fetchConversation = async () => {
    try {
      const response = await apiClient.get(`/chat/conversation/${userId}`);
      setConversation(response.data.conversation);
      setMessages(response.data.messages || []);
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to fetch conversation');
    } finally {
      setLoading(false);
    }
  };

  const setupSocketListeners = () => {
    if (!socket) return;

    socket.on('receive_message', (data) => {
      if (data.conversationId === `${[user._id, userId].sort().join('-')}`) {
        setMessages(prev => [...prev, data]);
      }
    });

    return () => {
      socket.off('receive_message');
    };
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!newMessage.trim()) return;

    try {
      // Via Socket.io (real-time)
      if (socket) {
        socket.emit('send_message', {
          senderId: user._id,
          recipientId: userId,
          text: newMessage,
          senderName: user.name
        });
      }

      // Also save via API
      await apiClient.post('/chat/send', {
        recipientId: userId,
        text: newMessage
      });

      setNewMessage('');
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to send message');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading chat...</p>
        </div>
      </div>
    );
  }

  if (!userId || userId === 'all') {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">💬 Messages</h1>
          <p className="text-gray-600">Select a conversation to start messaging</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow p-4 flex items-center gap-4">
        <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-600 rounded-full flex items-center justify-center text-xl">
          👤
        </div>
        <div>
          <h2 className="text-lg font-bold">Conversation</h2>
          <p className="text-sm text-gray-600">Online now</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center text-center">
            <div>
              <p className="text-2xl mb-2">👋</p>
              <p className="text-gray-600">No messages yet. Start the conversation!</p>
            </div>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.senderId === user._id ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs px-4 py-2 rounded-lg ${
                  msg.senderId === user._id
                    ? 'bg-green-600 text-white rounded-br-none'
                    : 'bg-gray-300 text-gray-800 rounded-bl-none'
                }`}
              >
                <p>{msg.text}</p>
                <p className="text-xs mt-1 opacity-70">
                  {new Date(msg.timestamp).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSendMessage} className="bg-white border-t border-gray-200 p-4 flex gap-2">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
        />
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-2 rounded-lg transition"
        >
          📤 Send
        </button>
      </form>
    </div>
  );
};

export default ChatPage;
