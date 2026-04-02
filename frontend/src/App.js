import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ListingDetail from './pages/ListingDetail';
import CreateListing from './pages/CreateListing';
import AdminDashboard from './pages/AdminDashboard';
import Landing from './pages/Landing';
import './App.css';

function PrivateRoute({ children }) {
  const { token } = useAuthStore();
  return token ? children : <Navigate to="/login" />;
}

function App() {
  const { token } = useAuthStore();

  return (
    <Router>
      <div className="app">
        {token && <Navbar />}
        <Routes>
          <Route path="/" element={token ? <Navigate to="/dashboard" /> : <Landing />} />
          <Route path="/login" element={token ? <Navigate to="/dashboard" /> : <Login />} />
          
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/listing/:id" element={<PrivateRoute><ListingDetail /></PrivateRoute>} />
          <Route path="/create-listing" element={<PrivateRoute><CreateListing /></PrivateRoute>} />
          <Route path="/admin" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
