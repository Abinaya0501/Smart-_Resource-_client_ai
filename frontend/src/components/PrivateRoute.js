import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

function PrivateRoute() {
  const { token } = useAuthStore();

  return token ? <Outlet /> : <Navigate to="/login" />;
}

export default PrivateRoute;
