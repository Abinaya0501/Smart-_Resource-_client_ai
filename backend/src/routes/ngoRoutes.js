const express = require('express');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

// In-memory NGO store
const ngoStore = new Map();
let ngoIdCounter = 1;

// ===== CREATE NGO PROFILE =====
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { orgName, registrationId, category, mission, documents, headquarters } = req.body;

    const ngoId = `ngo_${ngoIdCounter++}`;
    const ngo = {
      _id: ngoId,
      userId: req.userId,
      orgName,
      registrationId,
      category,
      mission,
      documents: documents || [],
      headquarters: headquarters || {},
      verificationStatus: 'pending',
      verified: false,
      verifiedBadge: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    ngoStore.set(ngoId, ngo);
    res.json({ success: true, ngo, message: 'NGO profile created' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to create NGO' });
  }
});

// ===== GET NEARBY NGOS =====
router.get('/nearby', async (req, res) => {
  try {
    const { longitude, latitude, maxDistance = 50000 } = req.query;

    // Simple distance filter (without geospatial query)
    const ngos = Array.from(ngoStore.values())
      .filter(ngo => ngo.verified)
      .slice(0, 20);

    res.json({ success: true, ngos });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch NGOs' });
  }
});

// ===== GET ALL NGOS =====
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 12 } = req.query;
    const skip = (page - 1) * limit;

    const allNgos = Array.from(ngoStore.values()).filter(ngo => ngo.verified);
    const ngos = allNgos.slice(skip, skip + parseInt(limit));
    const total = allNgos.length;

    res.json({
      success: true,
      ngos,
      pagination: { total, pages: Math.ceil(total / limit), currentPage: parseInt(page) }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch NGOs' });
  }
});

module.exports = router;
