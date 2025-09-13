import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PrivateRoute = ({ children }) => {
  const { isAuthenticated, userRole } = useSelector((state) => state.auth);
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (userRole !== 'admin') {
    return (
      <div style={{
        padding: '20px',
        textAlign: 'center',
        color: 'red',
        backgroundColor: '#ffebee',
        margin: '20px',
        borderRadius: '8px'
      }}>
        <h2>Access Denied</h2>
        <p>You need admin privileges to access this area.</p>
      </div>
    );
  }

  return children;
};

export default PrivateRoute; 