import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5005/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const { token } = useAuthStore.getState();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

// Handle errors
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }
    return Promise.reject(error.response?.data || error);
  }
);

// Auth APIs
export const sendOTP = (phone) => api.post('/auth/send-otp', { phone });
export const verifyOTP = (phone, otp) => api.post('/auth/verify-otp', { phone, otp });

// User APIs
export const getProfile = () => api.get('/users/profile');
export const updateProfile = (data) => api.put('/users/profile', data);
export const switchRole = (role) => api.post('/users/switch-role', { role });

// Listing APIs
export const getListings = (query) => api.get('/listings', { params: query });
export const getListingById = (id) => api.get(`/listings/${id}`);
export const createListing = (data) => api.post('/listings', data);
export const updateListing = (id, data) => api.put(`/listings/${id}`, data);
export const deleteListing = (id) => api.delete(`/listings/${id}`);

// NGO APIs
export const getNGOs = () => api.get('/ngos');
export const getNearbyNGOs = (longitude, latitude) => 
  api.get(`/ngos/nearby?longitude=${longitude}&latitude=${latitude}`);
export const createNGO = (data) => api.post('/ngos', data);

// Payment APIs
export const createPayment = (data) => api.post('/payment/create-payment', data);
export const confirmPayment = (data) => api.post('/payment/confirm-payment', data);
export const getTransactions = () => api.get('/payment/transactions');

// Chat APIs
export const startChat = (recipientId) => api.post('/chat/start', { recipientId });
export const getChats = () => api.get('/chat');
export const getChatMessages = (conversationId) => api.get(`/chat/${conversationId}`);

// Admin APIs
export const getDashboard = () => api.get('/admin/dashboard');
export const verifyNGO = (ngoId, status, reason) => 
  api.put(`/admin/verify-ngo/${ngoId}`, { status, rejectionReason: reason });

export default api;
