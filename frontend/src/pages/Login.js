import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';
import '../styles/Auth.css';

function Login() {
  const navigate = useNavigate();
  const { setToken, setUser } = useAuthStore();

  // States
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  /**
   * Handle input change
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  /**
   * Handle login
   */
  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Validation
      if (!formData.email.includes('@')) {
        setError('Please enter a valid email address');
        setLoading(false);
        return;
      }

      if (!formData.password) {
        setError('Password is required');
        setLoading(false);
        return;
      }

      // API call
      const response = await axios.post(
        'http://localhost:5005/api/auth/login',
        {
          email: formData.email,
          password: formData.password
        }
      );

      if (response.data.success) {
        setSuccess('✅ Login successful! Redirecting...');
        setToken(response.data.token);
        setUser(response.data.user);

        // Redirect after 1 second
        setTimeout(() => {
          navigate('/dashboard');
        }, 1000);
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Login failed';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* Left Side - Info */}
      <div className="auth-left">
        <div className="auth-info">
          <h1>🌱 SRR Platform</h1>
          <p className="tagline">Share More. Waste Less. Change Lives.</p>
          <div className="features">
            <div className="feature">
              <span className="icon">🍱</span>
              <span>Food Redistribution</span>
            </div>
            <div className="feature">
              <span className="icon">👕</span>
              <span>Item Sharing</span>
            </div>
            <div className="feature">
              <span className="icon">📚</span>
              <span>Learning & Teaching</span>
            </div>
            <div className="feature">
              <span className="icon">🤝</span>
              <span>Volunteering</span>
            </div>
          </div>
          <div className="impact">
            <p>❤️ 10% of every transaction goes to NGOs</p>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="auth-right">
        <div className="auth-container">
          <div className="auth-card">
            <h2>🔓 Login</h2>
            <p className="subtitle">Welcome back! Sign in to your account</p>

            <form onSubmit={handleLogin}>
              {/* Email Field */}
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                  required
                />
              </div>

              {/* Password Field */}
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={loading}
                  required
                />
              </div>

              {/* Error Alert */}
              {error && <div className="alert alert-error">{error}</div>}

              {/* Success Alert */}
              {success && <div className="alert alert-success">{success}</div>}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary btn-large"
              >
                {loading ? '⏳ Logging in...' : '🚀 Login'}
              </button>
            </form>

            {/* Register Link */}
            <div className="auth-footer">
              <p>Don't have an account? <Link to="/register">Sign up here</Link></p>
            </div>
          </div>

          <div className="footer-text">
            <p>Secure • Fast • Community-Driven</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
