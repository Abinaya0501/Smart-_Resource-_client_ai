const express = require('express');
const { authMiddleware, findUserById } = require('../middleware/authMiddleware');

const router = express.Router();

// In-memory listings store
const listingStore = new Map();
let listingIdCounter = 1;

// ===== CREATE LISTING =====
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, category, type, description, quantity, price, location, images } = req.body;

    const listingId = `listing_${listingIdCounter++}`;
    const listing = {
      _id: listingId,
      userId: req.userId,
      title,
      category,
      type,
      description,
      quantity: quantity || 1,
      price: price || 0,
      location: location || {},
      images: images || [],
      status: 'active',
      views: 0,
      platformProfit: price ? Math.round(price * 0.1) : 0,
      ngoFund: price ? Math.round(price * 0.1) : 0,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    listingStore.set(listingId, listing);
    
    // Populate user info
    const user = findUserById(req.userId);
    const populatedListing = {
      ...listing,
      userId: user ? { _id: user._id, name: user.name, avatar: user.avatar, rating: user.rating || 5.0 } : listing.userId
    };
    
    res.json({ success: true, listing: populatedListing, message: 'Listing created successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to create listing' });
  }
});

// ===== GET ALL LISTINGS =====
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 12, category, type } = req.query;
    const skip = (page - 1) * limit;
    
    // Filter listings
    let listings = Array.from(listingStore.values()).filter(l => l.status === 'active');
    
    if (category) listings = listings.filter(l => l.category === category);
    if (type) listings = listings.filter(l => l.type === type);
    
    const total = listings.length;
    
    // Paginate
    listings = listings.slice(skip, skip + parseInt(limit));
    
    // Populate user info
    const populatedListings = listings.map(listing => {
      const user = findUserById(listing.userId);
      return {
        ...listing,
        userId: user ? { _id: user._id, name: user.name, avatar: user.avatar, rating: user.rating || 5.0 } : listing.userId
      };
    });

    res.json({
      success: true,
      listings: populatedListings,
      pagination: { total, pages: Math.ceil(total / limit), currentPage: parseInt(page) }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch listings' });
  }
});

// ===== GET LISTING BY ID =====
router.get('/:id', async (req, res) => {
  try {
    const listing = listingStore.get(req.params.id);
    
    if (!listing) {
      return res.status(404).json({ success: false, message: 'Listing not found' });
    }
    
    // Increment views
    listing.views = (listing.views || 0) + 1;
    
    // Populate user info
    const user = findUserById(listing.userId);
    const populatedListing = {
      ...listing,
      userId: user ? { _id: user._id, name: user.name, avatar: user.avatar, phone: user.phone } : listing.userId
    };

    res.json({ success: true, listing: populatedListing });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch listing' });
  }
});

// ===== UPDATE LISTING =====
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const listing = listingStore.get(req.params.id);
    
    if (!listing) {
      return res.status(404).json({ success: false, message: 'Listing not found' });
    }
    
    if (listing.userId !== req.userId) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    // Update fields
    Object.assign(listing, req.body, { updatedAt: new Date() });
    
    // Populate user info
    const user = findUserById(req.userId);
    const populatedListing = {
      ...listing,
      userId: user ? { _id: user._id, name: user.name, avatar: user.avatar } : listing.userId
    };

    res.json({ success: true, listing: populatedListing });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update listing' });
  }
});

// ===== DELETE LISTING =====
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const listing = listingStore.get(req.params.id);
    
    if (!listing) {
      return res.status(404).json({ success: false, message: 'Listing not found' });
    }
    
    if (listing.userId !== req.userId) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    listing.status = 'cancelled';
    listing.updatedAt = new Date();

    res.json({ success: true, message: 'Listing deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete listing' });
  }
});

module.exports = router;
