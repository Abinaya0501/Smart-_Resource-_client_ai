import React, { useState, useEffect } from 'react';
import apiClient from '../api/apiClient';
import { useNotification } from '../context/NotificationContext';

const NGODashboard = () => {
  const { showSuccess, showError } = useNotification();
  const [ngoProfile, setNgoProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNGOProfile();
  }, []);

  const fetchNGOProfile = async () => {
    try {
      const response = await apiClient.get('/ngos/my-profile');
      setNgoProfile(response.data.ngo);
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to fetch NGO profile');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading NGO dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">🏢 NGO Dashboard</h1>

        {ngoProfile ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Profile Card */}
            <div className="md:col-span-2 bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-800">{ngoProfile.orgName}</h2>
                {ngoProfile.verified && (
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold flex items-center gap-1">
                    ✅ Verified
                  </span>
                )}
              </div>

              <p className="text-gray-600 mb-4">{ngoProfile.description}</p>

              <div className="space-y-3 border-t border-gray-200 pt-4">
                <div>
                  <p className="text-sm text-gray-600">Mission</p>
                  <p className="text-lg font-semibold text-gray-800">{ngoProfile.mission}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Category</p>
                  <p className="text-lg font-semibold text-gray-800">{ngoProfile.category}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Contact</p>
                  <p className="text-lg font-semibold text-gray-800">{ngoProfile.phone}</p>
                </div>
              </div>
            </div>

            {/* Stats Card */}
            <div className="space-y-4">
              <div className="bg-blue-500 text-white rounded-lg shadow p-6 text-center">
                <p className="text-3xl font-bold">{ngoProfile.volunteers?.length || 0}</p>
                <p className="text-sm mt-2">Active Volunteers</p>
              </div>
              <div className="bg-green-500 text-white rounded-lg shadow p-6 text-center">
                <p className="text-3xl font-bold">{ngoProfile.totalTransactions || 0}</p>
                <p className="text-sm mt-2">Transactions</p>
              </div>
              <div className="bg-purple-500 text-white rounded-lg shadow p-6 text-center">
                <p className="text-3xl font-bold">{ngoProfile.totalBeneficiaries || 0}</p>
                <p className="text-sm mt-2">Beneficiaries</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <p className="text-gray-600 text-lg">No NGO profile found</p>
            <button
              onClick={() => window.location.href = '/ngos/register'}
              className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition"
            >
              Register as NGO
            </button>
          </div>
        )}

        {/* Message */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>💚 Together we create lasting social impact ❤️</p>
        </div>
      </div>
    </div>
  );
};

export default NGODashboard;
