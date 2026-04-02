import React, { useState, useEffect } from 'react';
import { FaUsers, FaBox, FaTruck, FaMoneyBill } from 'react-icons/fa';
import api from '../services/api';

function AdminPanel() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/admin/dashboard');
      setStats(response.data.stats);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

        {/* Stats Grid */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <StatCard
              icon={<FaUsers />}
              label="Total Users"
              value={stats.totalUsers}
              color="bg-blue-500"
            />
            <StatCard
              icon={<FaBox />}
              label="Active NGOs"
              value={stats.totalNGOs}
              color="bg-green-500"
            />
            <StatCard
              icon={<FaTruck />}
              label="Deliveries"
              value={stats.totalDeliveries}
              color="bg-orange-500"
            />
            <StatCard
              icon={<FaMoneyBill />}
              label="NGO Fund"
              value={`₹${stats.ngoFund}`}
              color="bg-red-500"
            />
          </div>
        )}

        {/* Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* NGO Verification */}
          <Section title="NGO Verification">
            <p className="text-gray-600">Manage NGO applications and verify organizations</p>
            <button className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700">
              Review Applications
            </button>
          </Section>

          {/* Delivery Partners */}
          <Section title="Delivery Partners">
            <p className="text-gray-600">Approve and manage delivery partner registrations</p>
            <button className="mt-4 bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700">
              Manage Partners
            </button>
          </Section>

          {/* Reports */}
          <Section title="Reports">
            <p className="text-gray-600">View daily, weekly, and monthly statistics</p>
            <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
              View Reports
            </button>
          </Section>

          {/* NGO Fund Distribution */}
          <Section title="NGO Fund">
            <p className="text-gray-600">Track and distribute 10% NGO contributions</p>
            <button className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700">
              Distribute Funds
            </button>
          </Section>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }) {
  return (
    <div className={`${color} text-white p-6 rounded-lg shadow-lg`}>
      <div className="text-3xl mb-2">{icon}</div>
      <p className="text-sm opacity-80">{label}</p>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      {children}
    </div>
  );
}

export default AdminPanel;
