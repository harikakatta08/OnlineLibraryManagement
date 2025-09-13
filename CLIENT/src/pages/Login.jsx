// // import React, { useState } from 'react';
// // import { motion } from 'framer-motion';
// // import { Link, useNavigate } from 'react-router-dom';
// // import { useDispatch } from 'react-redux';
// // import './style/login.css';
// // import { loginStart, loginSuccess, loginFailure } from '../store/Authslice';
// // import { loginUser } from '../api/authApi'; // ✅ Use API function instead of raw axios
// // import { toast } from 'react-toastify';
// // const Login = () => {
// //   const dispatch = useDispatch();
// //   const navigate = useNavigate();

// //   // Form state
// //   const [email, setEmail] = useState('');
// //   const [password, setPassword] = useState('');

// //   // Submit handler
// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     dispatch(loginStart());

// //     try {
// //       const data = await loginUser(email, password); // ✅ call API helper
// //       dispatch(loginSuccess({ token: data.accessToken, user: data.user }));
// //       toast.success("User Authenticated");
// //       navigate('/main');
// //     } catch (err) {
// //       dispatch(loginFailure(err.message || 'Login failed'));
// //       toast.error('Login failed: '+ (err.response?.data?.message || err.message))
// //     }
// //   };

// //   return (
// //     <motion.div
// //       initial={{ opacity: 0, y: -50 }}
// //       animate={{ opacity: 1, y: 0 }}
// //       transition={{ duration: 0.5, ease: "easeOut" }}
// //       className="login-container"
// //     >
// //       <motion.img
// //         initial={{ x: 20 }}
// //         animate={{ x: 0 }}
// //         transition={{
// //           duration: 2,
// //           repeat: Infinity,
// //           repeatType: "reverse",
// //           ease: "easeInOut",
// //         }}
// //         src="hot-air.png"
// //         width={350}
// //         style={{
// //           position: 'absolute',
// //           top: 100,
// //           left: 40,
// //           zIndex: 10,
// //           opacity: 0.5,
// //           rotate: 14
// //         }}
// //       />

// //       <motion.form
// //       className='form'
// //         onSubmit={handleSubmit}
// //         initial={{ opacity: 0, y: 50 }}
// //         animate={{ opacity: 1, y: 0 }}
// //         transition={{ duration: 0.5, delay: 0.2 }}
// //       >
// //         <motion.h1
// //           initial={{ opacity: 0, y: -20 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           transition={{ duration: 0.3, delay: 0.1 }}
// //         >
// //           Login
// //         </motion.h1>

// //         <motion.input
// //           type="email"
// //           placeholder="Email"
// //           value={email}
// //           onChange={(e) => setEmail(e.target.value)}
// //           required
// //         />
// //         <motion.input
// //           type="password"
// //           placeholder="Password"
// //           value={password}
// //           onChange={(e) => setPassword(e.target.value)}
// //           required
// //         />
// //         <motion.button
// //           type="submit"
// //           whileHover={{ scale: 1.05 }}
// //           whileTap={{ scale: 0.95 }}
// //         >
// //           Login
// //         </motion.button>

// //         <p>
// //           Don't have an account? <Link to='/signup' className='lastchild'>Signup</Link>
// //         </p>
// //       </motion.form>
// //     </motion.div>
// //   );
// // };

// // export default Login;
// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { Link, useNavigate } from 'react-router-dom';
// import { useDispatch } from 'react-redux';
// import { loginStart, loginSuccess, loginFailure } from '../store/Authslice';
// import { loginUser } from '../api/authApi';
// import { toast } from 'react-toastify';
// import './style/login.css';
// import { FaEye, FaEyeSlash } from 'react-icons/fa';

// const Login = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);

//   const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
//   const validatePassword = (password) =>
//     /^(?=.[!@#$%^&()_+{}\[\]:;<>,.?~\\/-]).{8,}$/.test(password);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!validateEmail(email)) {
//       toast.error('Invalid email format');
//       return;
//     }

//     if (!validatePassword(password)) {
//       toast.error('Password must be at least 8 characters and one special character');
//       return;
//     }

//     dispatch(loginStart());

//     try {
//       const data = await loginUser(email, password);
//       dispatch(loginSuccess({ token: data.accessToken, user: data.user }));
//       toast.success("User Authenticated");
//       navigate('/main');
//     } catch (err) {
//       dispatch(loginFailure(err.message || 'Login failed'));
//       toast.error('Login failed: ' + (err.response?.data?.message || err.message));
//     }
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: -50 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5 }}
//       className="login-container"
//     >
//       <motion.img
//         initial={{ x: 20 }}
//         animate={{ x: 0 }}
//         transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
//         src="hot-air.png"
//         width={350}
//         style={{
//           position: 'absolute',
//           top: 100,
//           left: 40,
//           zIndex: 10,
//           opacity: 0.5,
//           rotate: 14
//         }}
//       />
//       <motion.form
//         className='form'
//         onSubmit={handleSubmit}
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5, delay: 0.2 }}
//       >
//         <motion.h1>Login</motion.h1>

//         <motion.input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//           style={{
//             height: '40px',
//             paddingLeft: '10px',
//             boxSizing: 'border-box'
//           }}
//         />

//         <div style={{ position: 'relative', width: '100%' }}>
//           <motion.input
//             type={showPassword ? 'text' : 'password'}
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             style={{
//               width: '100%',
//               height: '40px',
//               paddingRight: '40px',
//               paddingLeft: '10px',
//               boxSizing: 'border-box',
//               lineHeight: 'normal',
//             }}
//           />
//           <span
//             onClick={() => setShowPassword(!showPassword)}
//             style={{
//               position: 'absolute',
//               top: '50%',
//               right: '12px',
//               transform: 'translateY(-50%)',
//               cursor: 'pointer',
//               color: '#555',
//               fontSize: '1rem',
//               zIndex: 2,
//             }}
//           >
//             {showPassword ? <FaEyeSlash /> : <FaEye />}
//           </span>
//         </div>

//         <motion.button
//           type="submit"
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//         >
//           Login
//         </motion.button>

//         <p>
//           <Link to='/forgot-password' className='forgot-password-link'>Forgot Password?</Link>
//         </p>
//         <p>
//           Don't have an account? <Link to='/signup' className='lastchild'>Signup</Link>
//         </p>
//       </motion.form>
//     </motion.div>
//   );
// };

// export default Login;

// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { Link, useNavigate } from 'react-router-dom';
// import { useDispatch } from 'react-redux';
// import { loginStart, loginSuccess, loginFailure } from '../store/Authslice';
// import { loginUser } from '../api/authApi';
// import { toast } from 'react-toastify';
// import './style/login.css';
// import { FaEye, FaEyeSlash } from 'react-icons/fa';

// const Login = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);

//   const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

//   const validatePassword = (password) =>
//     /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).{8,}$/.test(password);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!validateEmail(email)) {
//       toast.error('Invalid email format');
//       return;
//     }

//     if (!validatePassword(password)) {
//       toast.error(
//         'Password must be at least 8 characters, include one uppercase letter and one special character'
//       );
//       return;
//     }

//     dispatch(loginStart());

//     try {
//       const data = await loginUser(email, password);
//       dispatch(loginSuccess({ token: data.accessToken, user: data.user }));
//       toast.success('User Authenticated');
//       navigate('/main');
//     } catch (err) {
//       dispatch(loginFailure(err.message || 'Login failed'));
//       toast.error('Login failed: ' + (err.response?.data?.message || err.message));
//     }
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: -50 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5 }}
//       className="login-container"
//     >
//       <motion.img
//         initial={{ x: 20 }}
//         animate={{ x: 0 }}
//         transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
//         src="hot-air.png"
//         width={350}
//         style={{
//           position: 'absolute',
//           top: 100,
//           left: 40,
//           zIndex: 10,
//           opacity: 0.5,
//           rotate: 14
//         }}
//         alt="hot-air"
//       />

//       <motion.form
//         className="form"
//         onSubmit={handleSubmit}
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5, delay: 0.2 }}
//       >
//         <motion.h1>Login</motion.h1>

//         <motion.input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//           style={{
//             height: '40px',
//             paddingLeft: '10px',
//             boxSizing: 'border-box'
//           }}
//         />

//         <div style={{ position: 'relative', width: '100%' }}>
//           <motion.input
//             type={showPassword ? 'text' : 'password'}
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             style={{
//               width: '100%',
//               height: '40px',
//               paddingRight: '40px',
//               paddingLeft: '10px',
//               boxSizing: 'border-box',
//               lineHeight: 'normal'
//             }}
//           />
//           <span
//             onClick={() => setShowPassword(!showPassword)}
//             style={{
//               position: 'absolute',
//               top: '50%',
//               right: '12px',
//               transform: 'translateY(-50%)',
//               cursor: 'pointer',
//               color: '#555',
//               fontSize: '1rem',
//               zIndex: 2
//             }}
//           >
//             {showPassword ? <FaEyeSlash /> : <FaEye />}
//           </span>
//         </div>

//         <motion.button
//           type="submit"
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//         >
//           Login
//         </motion.button>

//         <p>
//           <Link to="/forgot-password" className="forgot-password-link">
//             Forgot Password?
//           </Link>
//         </p>
//         <p>
//           Don't have an account?{' '}
//           <Link to="/signup" className="lastchild">
//             Signup
//           </Link>
//         </p>
//       </motion.form>
//     </motion.div>
//   );
// };

// export default Login;
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginStart, loginSuccess, loginFailure } from '../store/Authslice';
import { loginUser } from '../api/authApi';
import { toast } from 'react-toastify';
import './style/login.css';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  // const validatePassword = (password) =>
  //   /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).{8,}$/.test(password);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      toast.error('Invalid email format');
      return;
    }

    // if (!validatePassword(password)) {
    //   toast.error(
    //     'Password must be at least 8 characters, include one uppercase letter and one special character'
    //   );
    //   return;
    // }

    dispatch(loginStart());

    try {
      const data = await loginUser(email, password);
      dispatch(loginSuccess({ token: data.accessToken, user: data.user }));
      toast.success('User Authenticated');
      navigate('/main');
    } catch (err) {
      dispatch(loginFailure(err.message || 'Login failed'));
      toast.error('Login failed: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="login-container"
    >
      <motion.img
        initial={{ x: 20 }}
        animate={{ x: 0 }}
        transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
        src="hot-air.png"
        width={350}
        style={{
          position: 'absolute',
          top: 100,
          left: 40,
          zIndex: 10,
          opacity: 0.5,
          rotate: 14
        }}
        alt="hot-air"
      />

      <motion.form
        className="form"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <motion.h1>Login</motion.h1>

        <motion.input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            height: '40px',
            paddingLeft: '10px',
            boxSizing: 'border-box'
          }}
        />

        {/* Password Input with Toggle Icon */}
        <div style={{ position: 'relative', width: '100%' }}>
          <motion.input
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              width: '100%',
              height: '40px',
              paddingRight: '40px',
              paddingLeft: '10px',
              boxSizing: 'border-box',
              lineHeight: 'normal'
            }}
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: 'absolute',
              top: '50%',
              right: '14px',
              transform: 'translateY(-50%)',
              cursor: 'pointer',
              color: '#555',
              fontSize: '1.2rem',
              zIndex: 2
            }}
          >
            {showPassword ? <FaEye /> : <FaEyeSlash />}
          </span>
        </div>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Login
        </motion.button>

        <p>
          <Link to="/forgot-password" className="forgot-password-link">
            Forgot Password?
          </Link>
        </p>
        <p>
          Don't have an account?{' '}
          <Link to="/signup" className="lastchild">
            Signup
          </Link>
        </p>
      </motion.form>
    </motion.div>
  );
};

export default Login;

