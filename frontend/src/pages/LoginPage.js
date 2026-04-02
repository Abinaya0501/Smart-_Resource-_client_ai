import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { authAPI } from '../services/api';
import { FaPhone, FaLock } from 'react-icons/fa';

function LoginPage() {
  const navigate = useNavigate();
  const { login, setError } = useAuthStore();
  const [step, setStep] = useState('phone'); // 'phone' or 'otp'
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setLocalError] = useState('');
  const [devOtp, setDevOtp] = useState('');

  const handleSendOTP = async () => {
    if (!phone.trim()) {
      setLocalError('Please enter your phone number');
      return;
    }

    setLoading(true);
    setLocalError('');
    try {
      const response = await authAPI.sendOTP(phone);
      if (response.data.success) {
        setDevOtp(response.data.devOtp || ''); // Show in dev mode
        setStep('otp');
      }
    } catch (err) {
      setLocalError('Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (!otp.trim() || otp.length < 4) {
      setLocalError('Please enter a valid OTP');
      return;
    }

    setLoading(true);
    setLocalError('');
    try {
      const response = await authAPI.verifyOTP(phone, otp);
      if (response.data.success) {
        localStorage.setItem('token', response.data.token);
        useAuthStore.setState({ 
          user: response.data.user, 
          token: response.data.token 
        });
        navigate('/dashboard');
      }
    } catch (err) {
      setLocalError(err.response?.data?.message || 'Verification failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-center mb-2 text-green-600">🌱 SmartResourceHub</h1>
        <p className="text-center text-gray-600 mb-8">Share More. Waste Less. Change Lives.</p>

        {step === 'phone' ? (
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              <FaPhone className="inline mr-2" /> Phone Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
              disabled={loading}
            />
            <button
              onClick={handleSendOTP}
              disabled={loading}
              className="w-full mt-6 bg-green-600 text-white py-2 rounded-lg font-bold hover:bg-green-700 disabled:bg-gray-400"
            >
              {loading ? 'Sending...' : 'Send OTP'}
            </button>
          </div>
        ) : (
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              <FaLock className="inline mr-2" /> Enter OTP
            </label>
            <p className="text-sm text-gray-600 mb-4">OTP sent to {phone}</p>
            {devOtp && (
              <p className="text-sm bg-yellow-100 border border-yellow-400 rounded p-2 mb-4">
                📱 Dev Mode OTP: <span className="font-bold">{devOtp}</span>
              </p>
            )}
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value.slice(0, 6))}
              placeholder="000000"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 text-center text-2xl tracking-widest"
              disabled={loading}
            />
            <button
              onClick={handleVerifyOTP}
              disabled={loading}
              className="w-full mt-6 bg-green-600 text-white py-2 rounded-lg font-bold hover:bg-green-700 disabled:bg-gray-400"
            >
              {loading ? 'Verifying...' : 'Verify & Login'}
            </button>
            <button
              onClick={() => {
                setStep('phone');
                setOtp('');
              }}
              className="w-full mt-2 text-green-600 font-semibold hover:underline"
            >
              Change Phone Number
            </button>
          </div>
        )}

        {error && (
          <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error || devOtp}
          </div>
        )}
        {localError && (
          <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {localError}
          </div>
        )}

        <p className="text-center text-sm text-gray-600 mt-6">
          💚 10% of every transaction goes to NGOs
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
