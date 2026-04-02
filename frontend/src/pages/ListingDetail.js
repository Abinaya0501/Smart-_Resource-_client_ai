import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getListingById, startChat } from '../services/api';
import '../styles/ListingDetail.css';

function ListingDetail() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const res = await getListingById(id);
        setListing(res.listing);
      } catch (error) {
        console.error('Error fetching listing:', error);
      }
      setLoading(false);
    };
    fetchListing();
  }, [id]);

  const handleContactUser = async () => {
    try {
      const res = await startChat(listing.userId._id);
      alert('Chat started! Go to messages.');
    } catch (error) {
      alert('Failed to start chat');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!listing) return <div className="error">Listing not found</div>;

  return (
    <div className="listing-detail">
      <div className="listing-images">
        {listing.images && listing.images[0] && (
          <img src={listing.images[0]} alt={listing.title} />
        )}
      </div>

      <div className="listing-content">
        <h1>{listing.title}</h1>
        <div className="listing-meta">
          <span className="category">{listing.category}</span>
          <span className="type">{listing.type}</span>
          <span className="price">{listing.price === 0 ? 'FREE' : `₹${listing.price}`}</span>
        </div>

        <section className="description">
          <h2>Details</h2>
          <p>{listing.description}</p>
          {listing.quantity && <p>Quantity: {listing.quantity}</p>}
          {listing.condition && <p>Condition: {listing.condition}</p>}
        </section>

        <section className="seller-info">
          <h2>Seller Information</h2>
          <div className="seller-card">
            <h3>{listing.userId?.name}</h3>
            <p>Rating: ⭐ {listing.userId?.rating?.toFixed(1)}</p>
            <p>📞 {listing.userId?.phone}</p>
            <button onClick={handleContactUser} className="btn-primary">
              💬 Contact Seller
            </button>
          </div>
        </section>

        <div className="impact-notice">
          <h3>💚 Your Impact</h3>
          <p>10% of this transaction will go to verified NGOs</p>
          {listing.ngoFund > 0 && <p>NGO Fund: ₹{listing.ngoFund}</p>}
        </div>
      </div>
    </div>
  );
}

export default ListingDetail;
