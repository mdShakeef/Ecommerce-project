import React from 'react';
import { Navigate, useLocation, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ adminOnly = false, customerOnly = false }) => {
  const { token, user } = useSelector((state) => state.auth);
  const location = useLocation();

  // Not logged in - redirect to appropriate login page
  if (!token) {
    if (adminOnly) {
      return <Navigate to="/admin/login" state={{ from: location }} replace />;
    }
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Admin trying to access customer routes - redirect to admin dashboard
  if (customerOnly && user?.isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  // Non-admin trying to access admin routes - redirect to home
  if (adminOnly && !user?.isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;