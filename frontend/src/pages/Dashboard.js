import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getListings } from '../services/api';
import '../styles/Dashboard.css';

function Dashboard() {
  const [listings, setListings] = useState([]);
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const filter = category !== 'all' ? { category } : {};
        const res = await getListings(filter);
        setListings(res.listings || []);
      } catch (error) {
        console.error('Error fetching listings:', error);
      }
      setLoading(false);
    };
    fetchListings();
  }, [category]);

  const categories = [
    { id: 'all', name: '🌍 All', icon: 'all' },
    { id: 'food', name: '🍱 Food' },
    { id: 'vegetables', name: '🥦 Vegetables' },
    { id: 'clothes', name: '👕 Clothes' },
    { id: 'furniture', name: '🪑 Furniture' },
    { id: 'books', name: '📚 Books' },
    { id: 'learning', name: '📚 Learning' },
    { id: 'teaching', name: '🎓 Teaching' },
    { id: 'volunteering', name: '🤝 Volunteering' }
  ];

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>📱 Welcome to SRR Platform</h1>
        <p>💚 10% of every transaction goes to NGOs</p>
      </header>

      <div className="category-filter">
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`category-btn ${category === cat.id ? 'active' : ''}`}
            onClick={() => setCategory(cat.id)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading">Loading listings...</div>
      ) : listings.length === 0 ? (
        <div className="empty-state">
          <p>No listings found</p>
          <Link to="/create-listing" className="btn-primary">Create First Listing</Link>
        </div>
      ) : (
        <div className="listings-grid">
          {listings.map((listing) => (
            <Link key={listing._id} to={`/listing/${listing._id}`} className="listing-card">
              <div className="listing-image">
                {listing.images?.[0] ? (
                  <img src={listing.images[0]} alt={listing.title} />
                ) : (
                  <div className="image-placeholder">📷</div>
                )}
              </div>
              <div className="listing-info">
                <h3>{listing.title}</h3>
                <p className="category">{listing.category}</p>
                <p className="price">{listing.price === 0 ? 'FREE' : `₹${listing.price}`}</p>
                <div className="user-info">
                  <span>by {listing.userId?.name}</span>
                  <span className="rating">⭐ {listing.userId?.rating?.toFixed(1)}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
