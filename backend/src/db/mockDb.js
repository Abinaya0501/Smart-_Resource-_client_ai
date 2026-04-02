// In-memory mock database for development
const mockDB = {
  users: new Map(),
  listings: new Map(),
  ngos: new Map(),
  chats: new Map(),
  transactions: new Map()
};

// Mock User Model
const MockUser = function(data) {
  this._id = Date.now().toString();
  Object.assign(this, data);
};

MockUser.prototype.save = async function() {
  mockDB.users.set(this._id, this);
  return this;
};

MockUser.findOne = async function(query) {
  for (let [key, user] of mockDB.users) {
    if (query.phone && user.phone === query.phone) return user;
    if (query._id && user._id === query._id) return user;
  }
  return null;
};

MockUser.findById = async function(id) {
  return mockDB.users.get(id) || null;
};

MockUser.find = async function() {
  return Array.from(mockDB.users.values());
};

MockUser.countDocuments = async function() {
  return mockDB.users.size;
};

MockUser.findByIdAndUpdate = async function(id, update) {
  let user = mockDB.users.get(id);
  if (user) {
    Object.assign(user, update);
  }
  return user;
};

MockUser.select = function() { return this; };

// Mock other models similarly
const MockListing = function(data) {
  this._id = Date.now().toString();
  Object.assign(this, data);
};

MockListing.prototype.save = async function() {
  mockDB.listings.set(this._id, this);
  return this;
};

MockListing.find = async function(query) {
  return Array.from(mockDB.listings.values()).filter(listing => {
    if (query.status && listing.status !== query.status) return false;
    if (query.category && listing.category !== query.category) return false;
    return true;
  });
};

MockListing.countDocuments = async function() {
  return mockDB.listings.size;
};

MockListing.findByIdAndUpdate = async function(id, update) {
  let listing = mockDB.listings.get(id);
  if (listing) {
    Object.assign(listing, update);
  }
  return listing;
};

MockListing.findOneAndUpdate = async function(query, update) {
  for (let [key, listing] of mockDB.listings) {
    if (query._id && listing._id === query._id) {
      Object.assign(listing, update);
      return listing;
    }
  }
  return null;
};

MockListing.populate = function() { return this; };
MockListing.skip = function() { return this; };
MockListing.limit = function() { return this; };
MockListing.sort = function() { return this; };

module.exports = {
  mockDB,
  MockUser,
  MockListing
};
