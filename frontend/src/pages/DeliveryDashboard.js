import React, { useState, useEffect } from 'react';
import apiClient from '../api/apiClient';
import { useNotification } from '../context/NotificationContext';

const DeliveryDashboard = ({ socket }) => {
  const { showSuccess, showError } = useNotification();
  const [deliveries, setDeliveries] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(false);

  useEffect(() => {
    fetchDeliveryData();
  }, []);

  const fetchDeliveryData = async () => {
    try {
      const response = await apiClient.get('/delivery/available-deliveries');
      setDeliveries(response.data.deliveries || []);

      const earningsResponse = await apiClient.get('/delivery/earnings');
      setStats(earningsResponse.data.earnings);
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to fetch deliveries');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleOnline = async () => {
    try {
      await apiClient.post('/delivery/toggle-status', { isOnline: !isOnline });
      setIsOnline(!isOnline);
      showSuccess(isOnline ? 'Going offline...' : 'You are now online!');
    } catch (err) {
      showError('Failed to update status');
    }
  };

  const handleAcceptDelivery = async (deliveryId) => {
    try {
      await apiClient.post(`/delivery/accept-delivery/${deliveryId}`);
      showSuccess('Delivery accepted!');
      fetchDeliveryData();
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to accept delivery');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading deliveries...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">🚚 Delivery Dashboard</h1>
          <button
            onClick={handleToggleOnline}
            className={`px-6 py-2 rounded-lg font-bold text-white transition ${
              isOnline
                ? 'bg-red-600 hover:bg-red-700'
                : 'bg-green-600 hover:bg-green-700'
            }`}
          >
            {isOnline ? '🔴 Go Offline' : '🟢 Go Online'}
          </button>
        </div>

        {/* Stats */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <p className="text-3xl font-bold text-yellow-600">₹ {stats.total}</p>
              <p className="text-sm text-gray-600 mt-2">Total Earnings</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <p className="text-3xl font-bold text-orange-600">₹ {stats.monthly}</p>
              <p className="text-sm text-gray-600 mt-2">This Month</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <p className="text-3xl font-bold text-green-600">{stats.completedDeliveries}</p>
              <p className="text-sm text-gray-600 mt-2">Completed</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <p className="text-3xl font-bold text-blue-600">⭐ {stats.rating}</p>
              <p className="text-sm text-gray-600 mt-2">Rating</p>
            </div>
          </div>
        )}

        {/* Active Deliveries */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold mb-6">📦 Available Deliveries</h2>

          {deliveries.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No available deliveries at the moment</p>
              <p className="text-sm text-gray-500 mt-2">Check back soon!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {deliveries.map(delivery => (
                <div
                  key={delivery._id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">
                        From: {delivery.senderId?.name}
                      </h3>
                      <p className="text-sm text-gray-600">To: {delivery.receiverId?.name}</p>
                    </div>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold">
                      ₹ {delivery.finalAmount}
                    </span>
                  </div>

                  <p className="text-gray-700 mb-4">Category: {delivery.listingId?.category}</p>

                  <button
                    onClick={() => handleAcceptDelivery(delivery._id)}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg transition"
                  >
                    ✅ Accept Delivery
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Message */}
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>🚗 Real-time tracking | 💚 Quality service builds trust</p>
        </div>
      </div>
    </div>
  );
};

export default DeliveryDashboard;
