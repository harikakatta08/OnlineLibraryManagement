import React from 'react';
import { useSelector } from 'react-redux';
import { Outlet, Navigate } from 'react-router-dom';

const PrivateRoutes = () => {
  // Get user and token from your Redux auth state
  const { user, token } = useSelector((state) => state.auth);

  // Check if user and token exist, indicating authentication
  // You might have additional checks here, e.g., if the token is valid/expired
  const isAuthenticated = user && token; 

  // If authenticated, render the child routes, otherwise redirect to login
  return isAuthenticated ? <Outlet /> : <Navigate to="/" />;
};

export default PrivateRoutes; 