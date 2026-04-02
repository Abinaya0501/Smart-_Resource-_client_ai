import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';
import '../styles/Auth.css';

function Register() {
  const navigate = useNavigate();
  const { setToken, setUser } = useAuthStore();

  // States
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: ''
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
   * Handle registration
   */
  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Validation
      if (!formData.name.trim()) {
        setError('Name is required');
        setLoading(false);
        return;
      }

      if (!formData.email.includes('@')) {
        setError('Invalid email address');
        setLoading(false);
        return;
      }

      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters');
        setLoading(false);
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        setLoading(false);
        return;
      }

      if (formData.phone && formData.phone.length !== 10) {
        setError('Phone must be 10 digits');
        setLoading(false);
        return;
      }

      // API call
      const response = await axios.post(
        'http://localhost:5004/api/auth/register',
        {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          phone: formData.phone || undefined
        }
      );

      if (response.data.success) {
        setSuccess('✅ Registration successful! Redirecting...');
        setToken(response.data.token);
        setUser(response.data.user);

        // Redirect after 1 second
        setTimeout(() => {
          navigate('/dashboard');
        }, 1000);
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Registration failed';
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
            <h2>📝 Create Account</h2>
            <p className="subtitle">Join our community and start sharing</p>

            <form onSubmit={handleRegister}>
              {/* Name Field */}
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={loading}
                  required
                />
              </div>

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

              {/* Phone Field */}
              <div className="form-group">
                <label htmlFor="phone">Phone Number (Optional)</label>
                <div className="phone-input-wrapper">
                  <span className="country-code">+91</span>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    placeholder="9999999999"
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      phone: e.target.value.replace(/\D/g, '').slice(0, 10)
                    }))}
                    disabled={loading}
                    maxLength="10"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  name="password"
                  placeholder="At least 6 characters"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={loading}
                  required
                />
              </div>

              {/* Confirm Password Field */}
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  id="confirmPassword"
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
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
                {loading ? '⏳ Creating Account...' : '✨ Create Account'}
              </button>
            </form>

            {/* Login Link */}
            <div className="auth-footer">
              <p>Already have an account? <Link to="/login">Login here</Link></p>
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

export default Register;
