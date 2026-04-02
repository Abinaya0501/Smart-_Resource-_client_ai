import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import '../styles/Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  const { user, logout, primaryRole, switchRole } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/dashboard" className="navbar-logo">
          🌱 SRR Platform
        </Link>

        <div className="navbar-center">
          <span className="ngo-notice">💚 10% of every transaction goes to NGOs</span>
        </div>

        <div className="navbar-right">
          <select 
            value={primaryRole} 
            onChange={(e) => switchRole(e.target.value)}
            className="role-selector"
          >
            <option value="customer">👤 Customer</option>
            <option value="ngo">🏢 NGO</option>
            <option value="volunteer">🤝 Volunteer</option>
            <option value="sponsor">💰 Sponsor</option>
            <option value="delivery">🚗 Delivery</option>
          </select>

          <Link to="/create-listing" className="btn-primary">+ New Listing</Link>
          <span className="user-name">{user?.name}</span>
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
