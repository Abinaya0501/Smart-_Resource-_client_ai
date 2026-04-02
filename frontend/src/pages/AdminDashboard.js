import React, { useState, useEffect } from 'react';
import { getDashboard } from '../services/api';
import '../styles/AdminDashboard.css';

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await getDashboard();
        setStats(res.stats);
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
      setLoading(false);
    };
    fetchStats();
  }, []);

  if (loading) return <div className="loading">Loading...</div>;
  if (!stats) return <div className="error">Failed to load stats</div>;

  return (
    <div className="admin-dashboard">
      <h1>📊 Admin Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>👥 Total Users</h3>
          <p className="stat-number">{stats.totalUsers || 0}</p>
        </div>

        <div className="stat-card">
          <h3>🏢 NGOs Verified</h3>
          <p className="stat-number">{stats.totalNGOs || 0}</p>
        </div>

        <div className="stat-card">
          <h3>🚚 Deliveries</h3>
          <p className="stat-number">{stats.totalDeliveries || 0}</p>
        </div>

        <div className="stat-card highlight">
          <h3>💚 NGO Fund Generated</h3>
          <p className="stat-number">₹{(stats.ngoFund || 0).toFixed(2)}</p>
        </div>
      </div>

      <section className="admin-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <button className="action-btn">✅ Verify NGOs</button>
          <button className="action-btn">🚗 Verify Delivery Partners</button>
          <button className="action-btn">🚩 Review Reports</button>
          <button className="action-btn">📊 View Reports</button>
        </div>
      </section>
    </div>
  );
}

export default AdminDashboard;
