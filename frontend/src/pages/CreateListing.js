import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createListing } from '../services/api';
import '../styles/CreateListing.css';

function CreateListing() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    category: 'food',
    type: 'give',
    description: '',
    quantity: '',
    price: 0,
    condition: 'first-hand'
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const categories = ['food', 'vegetables', 'clothes', 'furniture', 'books', 'learning', 'teaching', 'volunteering'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createListing(formData);
      navigate('/dashboard');
    } catch (error) {
      setMessage('Failed to create listing');
    }
    setLoading(false);
  };

  return (
    <div className="create-listing">
      <h1>📝 Create New Listing</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="What are you sharing?"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Category</label>
            <select name="category" value={formData.category} onChange={handleChange}>
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>

          <div className="form-group">
            <label>Type</label>
            <select name="type" value={formData.type} onChange={handleChange}>
              <option value="give">Give</option>
              <option value="receive">Receive</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe what you're sharing..."
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Quantity</label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="How much?"
            />
          </div>

          <div className="form-group">
            <label>Condition</label>
            <select name="condition" value={formData.condition} onChange={handleChange}>
              <option value="first-hand">First-hand</option>
              <option value="second-hand">Second-hand</option>
            </select>
          </div>

          <div className="form-group">
            <label>Price (Optional)</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="0 for free"
            />
          </div>
        </div>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Creating...' : 'Create Listing'}
        </button>
      </form>

      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default CreateListing;
