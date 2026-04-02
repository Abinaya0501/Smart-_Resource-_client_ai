const express = require('express');
const { authMiddleware, findUserById, userStore } = require('../middleware/authMiddleware');

const router = express.Router();

// ===== GET PROFILE =====
router.get('/profile', authMiddleware, async (req, res) => {
  try {
    const user = findUserById(req.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    // Return user without password
    const { password, ...userWithoutPassword } = user;
    res.json({ success: true, user: userWithoutPassword });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch profile' });
  }
});

// ===== UPDATE PROFILE =====
router.put('/profile', authMiddleware, async (req, res) => {
  try {
    const { name, bio, address, avatar } = req.body;
    const user = findUserById(req.userId);
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Update user fields
    if (name) user.name = name;
    if (bio) user.bio = bio;
    if (address) user.address = address;
    if (avatar) user.avatar = avatar;
    user.updatedAt = new Date();

    // Return user without password
    const { password, ...userWithoutPassword } = user;
    res.json({ success: true, user: userWithoutPassword });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update profile' });
  }
});

// ===== SWITCH ROLE =====
router.post('/switch-role', authMiddleware, async (req, res) => {
  try {
    const { role } = req.body;
    const user = findUserById(req.userId);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (!user.roles.includes(role)) {
      return res.status(400).json({ success: false, message: 'Role not available' });
    }

    user.primaryRole = role;
    user.updatedAt = new Date();

    res.json({ success: true, message: 'Role switched', primaryRole: role });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to switch role' });
  }
});

// ===== GET ALL USERS (ADMIN) =====
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    // Convert Map to array and remove passwords
    const allUsers = Array.from(userStore.values()).map(user => {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    });

    const users = allUsers.slice(skip, skip + parseInt(limit));
    const total = allUsers.length;

    res.json({
      success: true,
      users,
      pagination: { total, pages: Math.ceil(total / limit), currentPage: parseInt(page) }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch users' });
  }
});

module.exports = router;
