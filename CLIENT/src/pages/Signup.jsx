// import React from 'react'
// import { motion } from 'motion/react'
// import { Link, Navigate, useNavigate } from 'react-router-dom'
// import { FaUser } from 'react-icons/fa';
// import { FaEnvelope } from 'react-icons/fa';
// import { FaLock } from 'react-icons/fa';
// import { useState } from 'react';

// import { toast } from 'react-toastify';
// import './style/signup.css'
// import { reguser } from '../api/authApi';

// const Signup = () => {
//   const navigate = useNavigate();
//   const [name,setName] =  useState('');
//   const [email,setEmail] = useState('');
//   const [password,setPassword] = useState('');

//   const handlesubmit = async (e) =>{
//     e.preventDefault();
//     try{
//       const responce = await reguser(name,email,password);
//       toast.success('Registration successful!');
//       navigate('/login');
//     }
//     catch(err){
//       toast.error(err.response?.data?.message);
//     }
//   }
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: -50 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5, ease: "easeOut" }}
//       className="login-container" 
//     >
//       <div className="content-wrapper"> 
//         <div className="illustration-container">
//           <img src='2345130.jpg' alt='signup'/> {/* Example image source */}
//         </div>
//         <div className="form-container"> {/* Container for the form */}
//           <motion.h1
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.3, delay: 0.1 }}
//           >
//             Create Your Account
//           </motion.h1>
//           <p>Join us to get started with amazing features!<br/>It's free and easy.</p>
//           <form onSubmit={handlesubmit}>
//           <div className="input-icon-container">
//             <FaUser/>
//             <motion.input type="text" placeholder="Full Name" onChange={(e)=>{setName(e.target.value)}}/>
//           </div>
//           <div className="input-icon-container"> 
//             <FaEnvelope/>
//             <motion.input type="email" placeholder="E-mail" onChange={(e)=>{setEmail(e.target.value)}}/>
//           </div>
//           <div className="input-icon-container">
//             <FaLock/>
//             <motion.input type="password" placeholder="Password" onChange={(e)=>{setPassword(e.target.value)}}/>
//           </div>
//           <motion.button
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             type='submit'
//           >
//             <div className="button-content">
//               Sign Up <span className="arrow-icon">▸</span>
//             </div>
//           </motion.button>
//           </form>
//           <p>Already have an account? <Link to='/login'>Login</Link> </p> 
//         </div>
//       </div>
//     </motion.div>
//   )
// }

// export default Signup
// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { Link, useNavigate } from 'react-router-dom';
// import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
// import { toast } from 'react-toastify';
// import './style/signup.css';
// import { reguser } from '../api/authApi';

// const Signup = () => {
//   const navigate = useNavigate();
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);

//   const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
//   const validatePassword = (password) =>
//     /^(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).{8,}$/.test(password);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!validateEmail(email)) {
//       toast.error('Invalid email format');
//       return;
//     }

//     if (!validatePassword(password)) {
//       toast.error('Password must be at least 8 characters long and include one special character');
//       return;
//     }

//     try {
//       await reguser(name, email, password);
//       toast.success('Registration successful!');
//       navigate('/login');
//     } catch (err) {
//       toast.error(err.response?.data?.message || 'Registration failed');
//     }
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: -50 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5 }}
//       className="login-container"
//     >
//       <div className="content-wrapper">
//         <div className="illustration-container">
//           <img src='2345130.jpg' alt='signup' />
//         </div>
//         <div className="form-container">
//           <motion.h1>Create Your Account</motion.h1>
//           <p>Join us to get started with amazing features!<br />It's free and easy.</p>
//           <form onSubmit={handleSubmit}>
//             <div className="input-icon-container">
//               <FaUser />
//               <motion.input
//                 type="text"
//                 placeholder="Full Name"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 required
//               />
//             </div>
//             <div className="input-icon-container">
//               <FaEnvelope />
//               <motion.input
//                 type="email"
//                 placeholder="E-mail"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//               />
//             </div>
//             <div className="input-icon-container password-container">
//               <FaLock />
//               <motion.input
//                 type={showPassword ? 'text' : 'password'}
//                 placeholder="Password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//               />
//               <span
//                 className="toggle-password"
//                 onClick={() => setShowPassword(prev => !prev)}
//               >
//                 {showPassword ? <FaEyeSlash /> : <FaEye />}
//               </span>
//             </div>
//             <motion.button type="submit" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
//               <div className="button-content">
//                 Sign Up <span className="arrow-icon">▸</span>
//               </div>
//             </motion.button>
//           </form>
//           <p>Already have an account? <Link to='/login'>Login</Link></p>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default Signup;
// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { Link, useNavigate } from 'react-router-dom';
// import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
// import { toast } from 'react-toastify';
// import './style/signup.css';
// import { reguser } from '../api/authApi';

// const Signup = () => {
//   const navigate = useNavigate();
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);

//   const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
//   const validatePassword = (password) =>
//     /^(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).{8,}$/.test(password);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!validateEmail(email)) {
//       toast.error('Invalid email format');
//       return;
//     }

//     if (!validatePassword(password)) {
//       toast.error('Password must be at least 8 characters and include one special character');
//       return;
//     }

//     try {
//       await reguser(name, email, password);
//       toast.success('Registration successful!');
//       navigate('/login');
//     } catch (err) {
//       toast.error(err.response?.data?.message || 'Registration failed');
//     }
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: -50 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5 }}
//       className="signup-container"
//     >
//       <div className="content-wrapper">
//         <div className="illustration-container">
//           <img src="2345130.jpg" alt="signup" />
//         </div>
//         <div className="form-container">
//           <motion.h1>Create Your Account</motion.h1>
//           <p>Join us to get started with amazing features!<br />It's free and easy.</p>
//           <form onSubmit={handleSubmit}>
//             <div className="input-icon-container">
//               <FaUser />
//               <input
//                 type="text"
//                 placeholder="Full Name"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 required
//               />
//             </div>
//             <div className="input-icon-container">
//               <FaEnvelope />
//               <input
//                 type="email"
//                 placeholder="E-mail"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//               />
//             </div>
//             <div className="input-icon-container password-container">
//               <FaLock />
//               <input
//                 type={showPassword ? 'text' : 'password'}
//                 placeholder="Password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//               />
//               <span
//                 className="toggle-password"
//                 onClick={() => setShowPassword(prev => !prev)}
//               >
//                 {showPassword ? <FaEyeSlash /> : <FaEye />}
//               </span>
//             </div>
//             <motion.button type="submit" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
//               <div className="button-content">
//                 Sign Up <span className="arrow-icon">▸</span>
//               </div>
//             </motion.button>
//           </form>
//           <p>Already have an account? <Link to="/login">Login</Link></p>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default Signup;

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import { toast } from 'react-toastify';
import './style/signup.css';
import { reguser } from '../api/authApi';

const Signup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // 👁️ visibility state

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePassword = (password) =>
    /^(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).{8,}$/.test(password);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      toast.error('Invalid email format');
      return;
    }

    if (!validatePassword(password)) {
      toast.error('Password must be at least 8 characters and include one special character');
      return;
    }

    try {
      await reguser(name, email, password);
      toast.success('Registration successful!');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="login-container"
    >
      <div className="content-wrapper">
        <div className="illustration-container">
          <img src="2345130.jpg" alt="signup" />
        </div>
        <div className="form-container">
          <motion.h1>Create Your Account</motion.h1>
          <p>
            Join us to get started with amazing features!
            <br />
            It's free and easy.
          </p>
          <form onSubmit={handleSubmit}>
            <div className="input-icon-container">
              <FaUser className="icon" />
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="input-icon-container">
              <FaEnvelope className="icon" />
              <input
                type="email"
                placeholder="E-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password with eye icon */}
            <div className="input-icon-container password-container" style={{ position: 'relative' }}>
              <FaLock className="icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  color: '#333'
                }}
              >
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </span>
            </div>

            <motion.button type="submit" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <div className="button-content">
                Sign Up <span className="arrow-icon">▸</span>
              </div>
            </motion.button>
          </form>
          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default Signup;

