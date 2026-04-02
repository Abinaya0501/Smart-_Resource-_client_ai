import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import apiClient from '../api/apiClient';
import { useNotification } from '../context/NotificationContext';

const ListingPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { showError } = useNotification();

  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    type: searchParams.get('type') || '',
    city: '',
    page: 1,
    limit: 10
  });

  useEffect(() => {
    fetchListings();
  }, [filters]);

  const fetchListings = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.category) params.append('category', filters.category);
      if (filters.type) params.append('type', filters.type);
      if (filters.city) params.append('city', filters.city);
      params.append('page', filters.page);
      params.append('limit', filters.limit);

      const response = await apiClient.get(`/listings?${params.toString()}`);
      setListings(response.data.listings || []);
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to fetch listings');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      page: 1
    }));
  };

  const getTypeLabel = (type) => {
    return type === 'give' ? '📤 Give' : '🎁 Receive';
  };

  const getTypeColor = (type) => {
    return type === 'give' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">📋 Browse Listings</h1>
          <button
            onClick={() => navigate('/listings/create')}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg"
          >
            ➕ Create Listing
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">🔍 Filters</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Category</label>
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              >
                <option value="">All Categories</option>
                <option value="food">🍱 Food</option>
                <option value="vegetables">🥦 Vegetables</option>
                <option value="clothes">👕 Clothes</option>
                <option value="furniture">🪑 Furniture</option>
                <option value="books">📚 Books</option>
                <option value="learning">📖 Learning</option>
                <option value="teaching">🎓 Teaching</option>
                <option value="volunteering">🤝 Volunteering</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Type</label>
              <select
                value={filters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              >
                <option value="">All Types</option>
                <option value="give">📤 Give</option>
                <option value="receive">🎁 Receive</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">City</label>
              <input
                type="text"
                value={filters.city}
                onChange={(e) => handleFilterChange('city', e.target.value)}
                placeholder="Enter city"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div className="flex items-end">
              <button
                onClick={() => setFilters({
                  category: '',
                  type: '',
                  city: '',
                  page: 1,
                  limit: 10
                })}
                className="w-full bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg"
              >
                🔄 Reset Filters
              </button>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading listings...</p>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && listings.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No listings found.</p>
            <button
              onClick={() => navigate('/listings/create')}
              className="mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg"
            >
              Create First Listing
            </button>
          </div>
        )}

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map(listing => (
            <div
              key={listing._id}
              onClick={() => navigate(`/listings/${listing._id}`)}
              className="bg-white rounded-lg shadow-lg hover:shadow-xl transition cursor-pointer overflow-hidden"
            >
              {/* Image */}
              {listing.images?.length > 0 ? (
                <img
                  src={listing.images[0]}
                  alt={listing.title}
                  className="w-full h-40 object-cover"
                />
              ) : (
                <div className="w-full h-40 bg-gray-200 flex items-center justify-center">
                  <span className="text-4xl">📦</span>
                </div>
              )}

              <div className="p-4">
                {/* Badge */}
                <div className="flex gap-2 mb-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getTypeColor(listing.type)}`}>
                    {getTypeLabel(listing.type)}
                  </span>
                  {listing.price === 0 && (
                    <span className="px-3 py-1 rounded-full text-sm font-semibold bg-yellow-100 text-yellow-800">
                      Free
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-gray-800 mb-2 truncate">{listing.title}</h3>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{listing.description}</p>

                {/* Footer */}
                <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                  <div className="flex items-center gap-2">
                    <img
                      src={listing.userId?.avatar || '👤'}
                      alt={listing.userId?.name}
                      className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center"
                    />
                    <span className="text-sm text-gray-700">{listing.userId?.name}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span>⭐</span>
                    <span className="text-sm font-semibold">{listing.userId?.rating || 5}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Platform Message */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>💚 10% of every transaction profit is donated to NGOs ❤️</p>
        </div>
      </div>
    </div>
  );
};

export default ListingPage;
