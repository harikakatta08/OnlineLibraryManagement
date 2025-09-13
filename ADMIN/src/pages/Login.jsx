// import React, { useState } from 'react';
// import { useDispatch } from 'react-redux';
// import { loginSuccess, setUserRole, logout } from '../auth/authSlice';
// import { useNavigate } from 'react-router-dom';
// import axios from '../api/axios';

// const Login = () => {
//   const [formData, setFormData] = useState({
//     email: '',
//     password: ''
//   });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');
    
//     try {
//       const response = await axios.post('/login', formData);
//       console.log('Login response:', response.data);
      
//       if (response.data && response.data.accessToken) {
//         dispatch(loginSuccess(response.data.accessToken));
        
//         if (response.data.user && response.data.user.role) {
//           console.log('Setting user role:', response.data.user.role);
//           dispatch(setUserRole(response.data.user.role));
          
//           if (response.data.user.role !== 'admin') {
//             setError('Access denied. Admin privileges required.');
//             dispatch(logout());
//             return;
//           }
          
//           localStorage.setItem('userRole', response.data.user.role);
//           navigate('/dashboard');
//         } else {
//           setError('User role not found in response');
//           dispatch(logout());
//         }
//       } else {
//         throw new Error(response.data.message || 'Invalid response from server');
//       }
//     } catch (err) {
//       console.error('Login error:', err);
//       setError(
//         err.response?.data?.message || 
//         err.message || 
//         'Login failed. Please try again.'
//       );
//       dispatch(logout());
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{ 
//       maxWidth: '400px', 
//       margin: '40px auto', 
//       padding: '20px',
//       boxShadow: '0 0 10px rgba(0,0,0,0.1)',
//       borderRadius: '8px'
//     }}>
//       <form onSubmit={handleSubmit}>
//         <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Admin Login</h2>
        
//         {error && (
//           <div style={{ 
//             color: 'red', 
//             marginBottom: '10px', 
//             padding: '10px',
//             backgroundColor: '#ffebee',
//             borderRadius: '4px'
//           }}>
//             {error}
//           </div>
//         )}

//         <div style={{ marginBottom: '15px' }}>
//           <input
//             type="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             placeholder="Email"
//             required
//             style={{
//               width: '100%',
//               padding: '8px',
//               borderRadius: '4px',
//               border: '1px solid #ddd'
//             }}
//           />
//         </div>

//         <div style={{ marginBottom: '15px' }}>
//           <input
//             type="password"
//             name="password"
//             value={formData.password}
//             onChange={handleChange}
//             placeholder="Password"
//             required
//             style={{
//               width: '100%',
//               padding: '8px',
//               borderRadius: '4px',
//               border: '1px solid #ddd'
//             }}
//           />
//         </div>

//         <button
//           type="submit"
//           disabled={loading}
//           style={{
//             width: '100%',
//             padding: '10px',
//             backgroundColor: loading ? '#ccc' : '#1976d2',
//             color: 'white',
//             border: 'none',
//             borderRadius: '4px',
//             cursor: loading ? 'not-allowed' : 'pointer'
//           }}
//         >
//           {loading ? 'Logging in...' : 'Login'}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Login;





// import React, { useState } from 'react';
// import { useDispatch } from 'react-redux';
// import { loginSuccess, setUserRole, logout } from '../auth/authSlice';
// import { useNavigate } from 'react-router-dom';
// import axios from '../api/axios';

// const Login = () => {
//   const [formData, setFormData] = useState({ email: '', password: '' });
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const togglePassword = () => setShowPassword(prev => !prev);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

//     try {
//       const response = await axios.post('/login', formData);

//       if (response.data?.accessToken) {
//         dispatch(loginSuccess(response.data.accessToken));

//         if (response.data.user?.role) {
//           dispatch(setUserRole(response.data.user.role));

//           if (response.data.user.role !== 'admin') {
//             setError('Access denied. Admin privileges required.');
//             dispatch(logout());
//             return;
//           }

//           localStorage.setItem('userRole', response.data.user.role);
//           navigate('/dashboard');
//         } else {
//           setError('User role not found in response');
//           dispatch(logout());
//         }
//       } else {
//         throw new Error(response.data.message || 'Invalid response from server');
//       }
//     } catch (err) {
//       setError(err.response?.data?.message || err.message || 'Login failed.');
//       dispatch(logout());
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{
//       minHeight: '100vh',
//       backgroundColor: '#f8f9fa',
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       padding: '20px'
//     }}>
//       <div style={{
//         backgroundColor: '#ffffff',
//         padding: '35px 30px',
//         borderRadius: '10px',
//         boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
//         width: '100%',
//         maxWidth: '450px'
//       }}>
//         <form onSubmit={handleSubmit}>
//           <h2 style={{
//             textAlign: 'center',
//             marginBottom: '25px',
//             fontSize: '24px',
//             color: '#000',
//             fontWeight: 'bold'
//           }}>
//             Admin Login
//           </h2>

//           {error && (
//             <div style={{
//               backgroundColor: '#ffe0e0',
//               color: '#d32f2f',
//               padding: '12px',
//               borderRadius: '5px',
//               marginBottom: '15px',
//               fontSize: '14px'
//             }}>
//               {error}
//             </div>
//           )}

//           <div style={{ marginBottom: '18px' }}>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               placeholder="Email"
//               required
//               style={{
//                 width: '100%',
//                 padding: '12px',
//                 borderRadius: '6px',
//                 border: '1px solid #ccc',
//                 fontSize: '15px',
//                 outline: 'none',
//                 boxSizing: 'border-box'
//               }}
//             />
//           </div>

//           {/* Password with real Eye-Off icon */}
//           <div style={{ marginBottom: '18px', position: 'relative' }}>
//             <input
//               type={showPassword ? 'text' : 'password'}
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               placeholder="Password"
//               required
//               style={{
//                 width: '100%',
//                 padding: '12px 40px 12px 12px',
//                 borderRadius: '6px',
//                 border: '1px solid #ccc',
//                 fontSize: '15px',
//                 outline: 'none',
//                 boxSizing: 'border-box'
//               }}
//             />
//             <span
//               onClick={togglePassword}
//               style={{
//                 position: 'absolute',
//                 right: '12px',
//                 top: '50%',
//                 transform: 'translateY(-50%)',
//                 cursor: 'pointer'
//               }}
//             >
//               {showPassword ? (
//                 // Eye Open
//                 <svg xmlns="http://www.w3.org/2000/svg" height="22" width="22" fill="none" viewBox="0 0 24 24" stroke="#333" strokeWidth="2">
//                   <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
//                   <circle cx="12" cy="12" r="3" />
//                 </svg>
//               ) : (
//                 // Eye Off (with strike through)
//                 <svg xmlns="http://www.w3.org/2000/svg" height="22" width="22" fill="none" viewBox="0 0 24 24" stroke="#333" strokeWidth="2">
//                   <path d="M17.94 17.94A10.94 10.94 0 0112 19c-7 0-11-7-11-7a20.29 20.29 0 014.53-5.74" />
//                   <path d="M1 1l22 22" stroke="#333" strokeWidth="2" />
//                   <path d="M14.12 14.12a3 3 0 01-4.24-4.24" />
//                 </svg>
//               )}
//             </span>
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             style={{
//               width: '100%',
//               padding: '12px',
//               backgroundColor: loading ? '#aaa' : '#0d6efd',
//               color: 'white',
//               border: 'none',
//               borderRadius: '6px',
//               fontSize: '16px',
//               cursor: loading ? 'not-allowed' : 'pointer'
//             }}
//           >
//             {loading ? 'Logging in...' : 'Login'}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;








import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { loginSuccess, setUserRole, logout } from '../auth/authSlice';
import { useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import { FaEye, FaEyeSlash } from 'react-icons/fa'; // ✅ Import icons

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const togglePassword = () => setShowPassword(prev => !prev);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/login', formData);

      if (response.data?.accessToken) {
        dispatch(loginSuccess(response.data.accessToken));

        if (response.data.user?.role) {
          dispatch(setUserRole(response.data.user.role));

          if (response.data.user.role !== 'admin') {
            setError('Access denied. Admin privileges required.');
            dispatch(logout());
            return;
          }

          localStorage.setItem('userRole', response.data.user.role);
          navigate('/dashboard');
        } else {
          setError('User role not found in response');
          dispatch(logout());
        }
      } else {
        throw new Error(response.data.message || 'Invalid response from server');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Login failed.');
      dispatch(logout());
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f8f9fa',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: '#ffffff',
        padding: '35px 30px',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
        width: '100%',
        maxWidth: '450px'
      }}>
        <form onSubmit={handleSubmit}>
          <h2 style={{
            textAlign: 'center',
            marginBottom: '25px',
            fontSize: '24px',
            color: '#000',
            fontWeight: 'bold'
          }}>
            Admin Login
          </h2>

          {error && (
            <div style={{
              backgroundColor: '#ffe0e0',
              color: '#d32f2f',
              padding: '12px',
              borderRadius: '5px',
              marginBottom: '15px',
              fontSize: '14px'
            }}>
              {error}
            </div>
          )}

          <div style={{ marginBottom: '18px' }}>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              required
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '6px',
                border: '1px solid #ccc',
                fontSize: '15px',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Password field with toggle */}
          <div style={{ marginBottom: '18px', position: 'relative' }}>
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              required
              style={{
                width: '100%',
                padding: '12px 40px 12px 12px',
                borderRadius: '6px',
                border: '1px solid #ccc',
                fontSize: '15px',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
            <span
              onClick={togglePassword}
              style={{
                position: 'absolute',
                right: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                cursor: 'pointer',
                color: '#555',
                fontSize: '18px'
              }}
            >
              {showPassword ? <FaEye /> : <FaEyeSlash />}
            </span>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: loading ? '#aaa' : '#0d6efd',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '16px',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
        