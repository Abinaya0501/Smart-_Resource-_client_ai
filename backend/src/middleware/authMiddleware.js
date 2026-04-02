const { verifyToken } = require('../utils/tokenUtils');

// In-memory user store (shared with authRoutes)
const userStore = new Map();
let userIdCounter = 1;

/**
 * Find user by email
 */
const findUserByEmail = (email) => {
  for (let [, user] of userStore) {
    if (user.email === email) {
      return user;
    }
  }
  return null;
};

/**
 * Find user by ID
 */
const findUserById = (id) => {
  return userStore.get(id) || null;
};

/**
 * Add user to store (used by authRoutes)
 */
const addUser = (user) => {
  userStore.set(user._id, user);
};

/**
 * Get user store size
 */
const getUserCount = () => userStore.size;

const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ success: false, message: 'No token provided' });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return res.status(401).json({ success: false, message: 'Invalid token' });
    }

    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(500).json({ success: false, message: 'Auth error' });
  }
};

const roleMiddleware = (allowedRoles) => {
  return async (req, res, next) => {
    try {
      const user = findUserById(req.userId);

      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }

      if (!allowedRoles.includes(user.primaryRole)) {
        return res.status(403).json({ success: false, message: 'Access denied' });
      }

      req.user = user;
      next();
    } catch (error) {
      res.status(500).json({ success: false, message: 'Role check error' });
    }
  };
};

module.exports = {
  authMiddleware,
  roleMiddleware,
  userStore,
  userIdCounter,
  findUserByEmail,
  findUserById,
  addUser,
  getUserCount
};
