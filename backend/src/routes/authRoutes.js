const express = require('express');
const bcrypt = require('bcryptjs');
const { body, validationResult } = require('express-validator');
const { generateToken, verifyToken } = require('../utils/tokenUtils');
const { userStore, findUserByEmail, findUserById, addUser, getUserCount } = require('../middleware/authMiddleware');

const router = express.Router();
let userIdCounter = 1;

/**
 * POST /api/auth/register
 * Register new user with email & password
 */
router.post('/register', [
  body('name')
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('email')
    .isEmail().withMessage('Invalid email address'),
  body('password')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('phone')
    .optional()
    .matches(/^[0-9]{10}$/).withMessage('Phone must be 10 digits')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errors.array()
      });
    }

    const { name, email, password, phone } = req.body;

    console.log(`\n📝 REGISTRATION REQUEST`);
    console.log(`📧 Email: ${email}`);
    console.log(`👤 Name: ${name}`);

    // Check if user already exists
    const existingUser = findUserByEmail(email);
    if (existingUser) {
      console.log(`❌ User already exists: ${email}`);
      return res.status(409).json({
        success: false,
        message: 'Email already registered. Please login or use a different email.',
        code: 'EMAIL_EXISTS'
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const userId = `user_${userIdCounter++}`;
    const newUser = {
      _id: userId,
      name,
      email,
      password: hashedPassword,
      phone: phone || '',
      primaryRole: 'customer',
      roles: ['customer'],
      emailVerified: true,
      phoneVerified: phone ? false : false,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    // Save to store
    addUser(newUser);

    // Generate token
    const token = generateToken(userId);

    console.log(`✅ User registered successfully: ${name} (${email})`);
    console.log(`🎫 Token generated\n`);

    res.status(201).json({
      success: true,
      message: '✅ Registration successful! Logging you in...',
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        primaryRole: newUser.primaryRole,
        roles: newUser.roles,
        avatar: newUser.avatar
      }
    });

  } catch (error) {
    console.error('❌ Registration Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Registration failed',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

/**
 * POST /api/auth/login
 * Login user with email & password
 */
router.post('/login', [
  body('email')
    .isEmail().withMessage('Invalid email address'),
  body('password')
    .notEmpty().withMessage('Password is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errors.array()
      });
    }

    const { email, password } = req.body;

    console.log(`\n🔓 LOGIN REQUEST`);
    console.log(`📧 Email: ${email}`);

    // Find user
    const user = findUserByEmail(email);

    if (!user) {
      console.log(`❌ User not found: ${email}`);
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
        code: 'INVALID_CREDENTIALS'
      });
    }

    // Verify password
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      console.log(`❌ Wrong password for: ${email}`);
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
        code: 'INVALID_CREDENTIALS'
      });
    }

    // Generate token
    const token = generateToken(user._id);

    console.log(`✅ Login successful: ${user.name}`);
    console.log(`🎫 Token: ${token.substring(0, 20)}...\n`);

    res.json({
      success: true,
      message: '✅ Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        primaryRole: user.primaryRole,
        roles: user.roles,
        avatar: user.avatar
      }
    });

  } catch (error) {
    console.error('❌ Login Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Login failed',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

/**
 * GET /api/auth/profile
 * Get current user profile
 */
router.get('/profile', (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No token provided'
      });
    }

    // Verify JWT token
    const decoded = verifyToken(token);
    if (!decoded || !decoded.userId) {
      return res.status(401).json({
        success: false,
        message: 'Invalid token'
      });
    }

    const user = findUserById(decoded.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        primaryRole: user.primaryRole,
        roles: user.roles,
        avatar: user.avatar
      }
    });

  } catch (error) {
    console.error('❌ Get Profile Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to get profile'
    });
  }
});

module.exports = router;
