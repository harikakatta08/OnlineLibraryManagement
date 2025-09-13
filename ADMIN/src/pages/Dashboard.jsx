// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useDispatch } from 'react-redux';
// import { logout } from '../auth/authSlice';
// import axios from '../api/axios';

// const Dashboard = () => {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   useEffect(() => {
//     const fetchDashboardData = async () => {
//       try {
//         const response = await axios.get('/dashboard');
//         setData(response.data);
//         setError('');
//       } catch (err) {
//         setError(err.response?.data?.message || 'Failed to load dashboard data');
//         if (err.response?.status === 401) {
//           dispatch(logout());
//           navigate('/');
//         }
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDashboardData();
//   }, [navigate, dispatch]);
//   const handleLogout = () => {
//     dispatch(logout());
//     navigate('/');
//   };

//   if (loading) {
//     return (
//       <div style={{ textAlign: 'center', padding: '50px' }}>
//         Loading...
//       </div>
//     );
//   }

//   return (
//     <div style={{ 
//       maxWidth: '1200px', 
//       margin: '0 auto', 
//       padding: '20px' 
//     }}>
//       <div style={{ 
//         display: 'flex', 
//         justifyContent: 'space-between', 
//         alignItems: 'center',
//         marginBottom: '20px'
//       }}>
//         <h1>Admin Dashboard</h1>
//         <button
//           onClick={handleLogout}
//           style={{
//             padding: '8px 16px',
//             backgroundColor: '#dc3545',
//             color: 'white',
//             border: 'none',
//             borderRadius: '4px',
//             cursor: 'pointer'
//           }}
//         >
//           Logout
//         </button>
//       </div>

//       {error && (
//         <div style={{ 
//           color: 'red', 
//           padding: '10px', 
//           backgroundColor: '#ffebee',
//           borderRadius: '4px',
//           marginBottom: '20px'
//         }}>
//           {error}
//         </div>
//       )}

//       {data && (
//         <div style={{
//           backgroundColor: 'white',
//           padding: '20px',
//           borderRadius: '8px',
//           boxShadow: '0 0 10px rgba(0,0,0,0.1)'
//         }}>
//           <pre style={{ whiteSpace: 'pre-wrap' }}>
//             {JSON.stringify(data, null, 2)}
//           </pre>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Dashboard;

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../auth/authSlice';
import axios from '../api/axios';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await axios.get('/dashboard');
        setData(response.data);
        setError('');
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load dashboard data');
        if (err.response?.status === 401) {
          dispatch(logout());
          navigate('/');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [navigate, dispatch]);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        Loading...
      </div>
    );
  }

  return (
    <div style={{ 
      maxWidth: '1200px', 
      margin: '0 auto', 
      padding: '20px' 
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '20px'
      }}>
        <h1>Admin Dashboard</h1>
      </div>

      {error && (
        <div style={{ 
          color: 'red', 
          padding: '10px', 
          backgroundColor: '#ffebee',
          borderRadius: '4px',
          marginBottom: '20px'
        }}>
          {error}
        </div>
      )}
{data && (
  <div style={{
    backgroundColor: '#fff',
    padding: '24px',
    borderRadius: '12px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    maxWidth: '500px',
    marginTop: '20px'
  }}>
    <h2 style={{ 
      fontSize: '1.4rem', 
      marginBottom: '16px', 
      color: '#111827' 
    }}>User Information</h2>

    <p style={{ 
      fontSize: '1rem', 
      marginBottom: '8px', 
      color: '#333' 
    }}>
      <strong>Email:</strong> {data.user.email}
    </p>

    <p style={{ 
      fontSize: '1rem', 
      marginBottom: '8px', 
      color: '#333' 
    }}>
      <strong>Role:</strong> {data.user.role}
    </p>

    <p style={{ 
      fontSize: '1rem', 
      color: '#333' 
    }}>
      <strong>User ID:</strong> {data.user.id}
    </p>
  </div>
)}

    </div>
  );
};

export default Dashboard;
