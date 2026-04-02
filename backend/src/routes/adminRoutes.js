const express = require('express');
const { authMiddleware, userStore } = require('../middleware/authMiddleware');

const router = express.Router();

// In-memory stores (shared with other routes)
const ngoStore = new Map();
const partnerStore = new Map();
const transactionStore = new Map();

// ===== VERIFY NGO =====
router.put('/verify-ngo/:ngoId', authMiddleware, async (req, res) => {
  try {
    const { status, rejectionReason } = req.body;

    const ngo = ngoStore.get(req.params.ngoId);
    if (!ngo) {
      return res.status(404).json({ success: false, message: 'NGO not found' });
    }

    ngo.verificationStatus = status;
    ngo.verified = status === 'approved';
    ngo.verifiedBadge = status === 'approved';
    ngo.rejectionReason = rejectionReason || null;
    ngo.updatedAt = new Date();

    res.json({ success: true, ngo });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to verify NGO' });
  }
});

// ===== VERIFY DELIVERY PARTNER =====
router.put('/verify-delivery/:partnerId', authMiddleware, async (req, res) => {
  try {
    const { status, rejectionReason } = req.body;

    const partner = partnerStore.get(req.params.partnerId);
    if (!partner) {
      return res.status(404).json({ success: false, message: 'Partner not found' });
    }

    partner.verificationStatus = status;
    partner.verified = status === 'approved';
    partner.rejectionReason = rejectionReason || null;
    partner.updatedAt = new Date();

    res.json({ success: true, partner });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to verify delivery partner' });
  }
});

// ===== GET DASHBOARD STATS =====
router.get('/dashboard', authMiddleware, async (req, res) => {
  try {
    const totalUsers = userStore.size;
    const totalNGOs = Array.from(ngoStore.values()).filter(n => n.verified).length;
    const totalDeliveries = transactionStore.size;
    const totalNGOFund = Array.from(transactionStore.values()).reduce((sum, t) => sum + (t.ngoFund || 0), 0);

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalNGOs,
        totalDeliveries,
        ngoFund: totalNGOFund
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch stats' });
  }
});

module.exports = router;
