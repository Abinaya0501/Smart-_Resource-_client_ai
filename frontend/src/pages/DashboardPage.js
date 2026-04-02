import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';

const DashboardPage = ({ socket }) => {
  const navigate = useNavigate();
  const { user, switchRole, logout } = useAuth();
  const { showSuccess } = useNotification();
  const [roleSwitchLoading, setRoleSwitchLoading] = useState(false);

  const categories = [
    { id: 'food', icon: '🍱', label: 'Food', color: 'bg-orange-100' },
    { id: 'vegetables', icon: '🥦', label: 'Vegetables', color: 'bg-green-100' },
    { id: 'clothes', icon: '👕', label: 'Clothes', color: 'bg-blue-100' },
    { id: 'furniture', icon: '🪑', label: 'Furniture', color: 'bg-purple-100' },
    { id: 'books', icon: '📚', label: 'Books', color: 'bg-yellow-100' },
    { id: 'learning', icon: '📖', label: 'Learning', color: 'bg-indigo-100' },
    { id: 'teaching', icon: '🎓', label: 'Teaching', color: 'bg-pink-100' },
    { id: 'volunteering', icon: '🤝', label: 'Volunteering', color: 'bg-red-100' }
  ];

  const handleCategoryClick = (categoryId) => {
    navigate(`/listings?category=${categoryId}`);
  };

  const handleSwitchRole = async (newRole) => {
    setRoleSwitchLoading(true);
    try {
      await switchRole(newRole);
      showSuccess(`Switched to ${newRole} role`);
    } catch (err) {
      alert('Failed to switch role: ' + err.message);
    } finally {
      setRoleSwitchLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-green-600">SRR Platform</h1>
            <p className="text-sm text-gray-600">Welcome, {user?.name}!</p>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/profile')}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
            >
              👤 Profile
            </button>
            <button
              onClick={() => navigate('/chat/all')}
              className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition"
            >
              💬 Messages
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </header>

      {/* Role Switcher */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">📋 Switch Role (No Re-login Required)</h2>
          <div className="flex flex-wrap gap-3">
            {user?.roles?.map(role => (
              <button
                key={role}
                onClick={() => handleSwitchRole(role)}
                disabled={roleSwitchLoading || user?.primaryRole === role}
                className={`px-6 py-2 rounded-lg font-semibold transition ${
                  user?.primaryRole === role
                    ? 'bg-green-600 text-white cursor-default'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                } disabled:opacity-50`}
              >
                {role === 'customer' && '👤'}
                {role === 'ngo' && '🏢'}
                {role === 'volunteer' && '⭐'}
                {role === 'sponsor' && '💰'}
                {role === 'delivery' && '🚚'}
                {' '}{role.charAt(0).toUpperCase() + role.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Mission Message */}
        <div className="bg-gradient-to-r from-green-100 to-blue-100 border-l-4 border-green-600 p-6 rounded-lg mb-6">
          <p className="text-lg font-semibold text-gray-800">
            💚 10% of every transaction profit is donated to NGOs ❤️
          </p>
          <p className="text-sm text-gray-600 mt-2">
            "Share More. Waste Less. Change Lives."
          </p>
        </div>

        {/* Categories */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold mb-6">🎯 Browse Categories</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className={`${category.color} hover:shadow-lg transition rounded-lg p-6 text-center cursor-pointer transform hover:scale-105`}
              >
                <div className="text-4xl mb-2">{category.icon}</div>
                <p className="font-semibold text-gray-800">{category.label}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => navigate('/listings/create')}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-lg transition text-lg"
          >
            ➕ Create New Listing
          </button>
          <button
            onClick={() => navigate('/listings?type=receive')}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-lg transition text-lg"
          >
            🎁 Browse Available Items
          </button>
          <button
            onClick={() => navigate('/listings?type=give')}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-lg transition text-lg"
          >
            📤 View My Listings
          </button>
        </div>
      </div>

      {/* Role-Specific Cards */}
      {user?.primaryRole === 'ngo' && <NGOCard />}
      {user?.primaryRole === 'volunteer' && <VolunteerCard />}
      {user?.primaryRole === 'delivery' && <DeliveryCard navigate={navigate} />}
      {user?.primaryRole === 'sponsor' && <SponsorCard navigate={navigate} />}
    </div>
  );
};

const NGOCard = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg shadow-lg p-6 text-white">
      <h3 className="text-2xl font-bold mb-2">🏢 NGO Dashboard</h3>
      <p className="mb-4">Manage volunteers, track impact, and access verification status.</p>
      <button className="bg-white text-blue-600 font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition">
        Go to NGO Panel
      </button>
    </div>
  </div>
);

const VolunteerCard = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
    <div className="bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg shadow-lg p-6 text-white">
      <h3 className="text-2xl font-bold mb-2">⭐ Volunteer Hub</h3>
      <p className="mb-4">Join skills-based programs, contribute to community, earn recognition.</p>
      <button className="bg-white text-purple-600 font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition">
        Find Opportunities
      </button>
    </div>
  </div>
);

const DeliveryCard = ({ navigate }) => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
    <div className="bg-gradient-to-r from-yellow-500 to-orange-600 rounded-lg shadow-lg p-6 text-white">
      <h3 className="text-2xl font-bold mb-2">🚚 Delivery Partner</h3>
      <p className="mb-4">Track deliveries in real-time, earn money, view performance stats.</p>
      <button
        onClick={() => navigate('/delivery')}
        className="bg-white text-yellow-600 font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition"
      >
        View Active Deliveries
      </button>
    </div>
  </div>
);

const SponsorCard = ({ navigate }) => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
    <div className="bg-gradient-to-r from-red-500 to-pink-600 rounded-lg shadow-lg p-6 text-white">
      <h3 className="text-2xl font-bold mb-2">💰 Sponsor Program</h3>
      <p className="mb-4">Support NGOs, track donations, see real-world impact.</p>
      <button
        onClick={() => navigate('/sponsor')}
        className="bg-white text-red-600 font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition"
      >
        Become a Sponsor
      </button>
    </div>
  </div>
);

export default DashboardPage;
