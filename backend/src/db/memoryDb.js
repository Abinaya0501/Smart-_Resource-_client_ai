// Simple in-memory database for development/testing when MongoDB is not available
const memoryStore = {
  users: [],
  listings: [],
  ngos: [],
  chats: [],
  transactions: [],
  deliveryPartners: []
};

// Utility function to generate IDs
const generateId = () => new Date().getTime().toString() + Math.random().toString(36).substr(2, 9);

// In-memory User operations
const UserRepo = {
  async findOne(query) {
    if (query.phone) {
      return memoryStore.users.find(u => u.phone === query.phone) || null;
    }
    if (query._id) {
      return memoryStore.users.find(u => u._id === query._id) || null;
    }
    return null;
  },

  async findById(id) {
    return memoryStore.users.find(u => u._id === id) || null;
  },

  async find(query = {}) {
    if (!query || Object.keys(query).length === 0) {
      return memoryStore.users;
    }
    return memoryStore.users.filter(user => {
      for (let key in query) {
        if (user[key] !== query[key]) return false;
      }
      return true;
    });
  },

  async countDocuments(query = {}) {
    if (!query || Object.keys(query).length === 0) {
      return memoryStore.users.length;
    }
    return (await this.find(query)).length;
  },

  async create(data) {
    const user = {
      _id: generateId(),
      createdAt: new Date(),
      updatedAt: new Date(),
      ...data
    };
    memoryStore.users.push(user);
    return user;
  },

  async save(user) {
    const index = memoryStore.users.findIndex(u => u._id === user._id);
    if (index >= 0) {
      memoryStore.users[index] = { ...memoryStore.users[index], ...user, updatedAt: new Date() };
      return memoryStore.users[index];
    }
    user._id = user._id || generateId();
    user.createdAt = user.createdAt || new Date();
    user.updatedAt = new Date();
    memoryStore.users.push(user);
    return user;
  },

  async findByIdAndUpdate(id, update) {
    const index = memoryStore.users.findIndex(u => u._id === id);
    if (index >= 0) {
      memoryStore.users[index] = { ...memoryStore.users[index], ...update, updatedAt: new Date() };
      return memoryStore.users[index];
    }
    return null;
  }
};

// In-memory Chat operations
const ChatRepo = {
  async findOne(query) {
    if (query.conversationId) {
      return memoryStore.chats.find(c => c.conversationId === query.conversationId) || null;
    }
    return null;
  },

  async find(query) {
    if (query.participants) {
      return memoryStore.chats.filter(c =>
        c.participants.includes(query.participants)
      );
    }
    return memoryStore.chats;
  },

  async create(data) {
    const chat = {
      _id: generateId(),
      createdAt: new Date(),
      ...data
    };
    memoryStore.chats.push(chat);
    return chat;
  },

  async save(chat) {
    const index = memoryStore.chats.findIndex(c => c._id === chat._id);
    if (index >= 0) {
      memoryStore.chats[index] = chat;
      return chat;
    }
    chat._id = chat._id || generateId();
    memoryStore.chats.push(chat);
    return chat;
  }
};

module.exports = {
  memoryStore,
  UserRepo,
  ChatRepo,
  generateId
};
