// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { toast } from 'react-toastify';
// import './style/login.css';

// const VerifyOtp = () => {
//   const [otp, setOtp] = useState('');
//   const navigate = useNavigate();

//   const handleVerify = async (e) => {
//     e.preventDefault();
//     const email = localStorage.getItem('resetEmail');

//     if (!otp) {
//       toast.error("Enter OTP.");
//       return;
//     }

//     try {
//       // await verifyOtp(email, otp);
//       toast.success("OTP verified.");
//       navigate('/reset-password');
//     } catch (err) {
//       toast.error("Invalid OTP. Try again.");
//     }
//   };

//   return (
//     <div className="login-container">
//       <form className='form' onSubmit={handleVerify}>
//         <h1>Verify OTP</h1>
//         <input
//           type="text"
//           placeholder="Enter OTP"
//           value={otp}
//           onChange={(e) => setOtp(e.target.value)}
//           required
//         />
//         <button type="submit">Verify</button>
//       </form>
//     </div>
//   );
// };






// export default VerifyOtp;
// import React, { useRef, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { toast } from 'react-toastify';
// import './style/login.css';
// import axios from 'axios';

// const VerifyOtp = () => {
//   const [otp, setOtp] = useState(['', '', '', '']);
//   const navigate = useNavigate();
//   const inputRefs = useRef([]);

//   const handleChange = (index, value) => {
//     if (!/^[0-9]?$/.test(value)) return;

//     const newOtp = [...otp];
//     newOtp[index] = value;
//     setOtp(newOtp);

//     if (value && index < 3) {
//       inputRefs.current[index + 1].focus();
//     }
//   };

//   const handleKeyDown = (index, e) => {
//     if (e.key === 'Backspace' && index > 0 && otp[index] === '') {
//       inputRefs.current[index - 1].focus();
//     }
//   };

//   const handleVerify = (e) => {
//     e.preventDefault();
//     const fullOtp = otp.join('');
//     const email = localStorage.getItem('resetEmail');

//     if (fullOtp.length !== 4) {
//       toast.error("Please enter the full 4-digit OTP.");
//       return;
//     }

//     try {
//       // await verifyOtp(email, fullOtp);
//       toast.success("OTP Verified");
//       navigate('/reset-password');
//     } catch (err) {
//       toast.error("OTP is invalid or expired.");
//     }
//   };

//   const handleResend = async () => {
//     const email = localStorage.getItem('resetEmail');
//     try {
//       // await resendOtp(email);
//       toast.success("OTP resent to your email");
//     } catch (err) {
//       toast.error("Failed to resend OTP.");
//     }
//     try {
//   const response = await axios.post('http://localhost:5000/api/auth/verify-otp', {
//     email,
//     otp: fullOtp,
//   });
//   toast.success("OTP Verified");
//   navigate('/reset-password');
// } catch (err) {
//   toast.error(err.response?.data?.error || "OTP is invalid or expired.");
// }

// // Inside handleResend:
// try {
//   await axios.post('http://localhost:5000/api/auth/forgot-password', { email });
//   toast.success("OTP resent to your email");
// } catch (err) {
//   toast.error("Failed to resend OTP.");
// }
//   };

//   return (
//     <div className="login-container">
//       <form className='form' onSubmit={handleVerify}>
//         <h1>Verify OTP</h1>
//         <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
//           {otp.map((digit, index) => (
//             <input
//               key={index}
//               type="text"
//               value={digit}
//               onChange={(e) => handleChange(index, e.target.value)}
//               onKeyDown={(e) => handleKeyDown(index, e)}
//               maxLength="1"
//               ref={(el) => (inputRefs.current[index] = el)}
//               style={{
//                 width: '40px',
//                 height: '40px',
//                 textAlign: 'center',
//                 fontSize: '20px',
//                 border: '1px solid #ccc',
//                 borderRadius: '6px',
//               }}
//             />
//           ))}
//         </div>

//         <button type="submit" style={{ marginTop: '20px' }}>Verify</button>
//         <p style={{ marginTop: '10px' }}>
//           Didn't receive OTP?{' '}
//           <span
//             onClick={handleResend}
//             style={{ color: 'red', cursor: 'pointer', fontWeight: 'bold' }}
//           >
//             Resend OTP
//           </span>
//         </p>
//       </form>
//     </div>
//   );
// };

// export default VerifyOtp;






import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import './style/login.css';
import axios from 'axios';

const VerifyOtp = () => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [serverOtp, setServerOtp] = useState('');
  const navigate = useNavigate();
  const inputRefs = useRef([]);

  const handleChange = (index, value) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && index > 0 && otp[index] === '') {
      inputRefs.current[index - 1].focus();
    }
  };

  // const handleVerify = async (e) => {
  //   e.preventDefault();
  //   const fullOtp = otp.join('');
  //   const email = localStorage.getItem('resetEmail');

  //   if (!email) {
  //     toast.error("Email not found. Please start from forgot password.");
  //     return;
  //   }

  //   if (fullOtp.length !== 4) {
  //     toast.error("Please enter the full 4-digit OTP.");
  //     return;
  //   }

  //   try {
  //     const response = await axios.post('http://localhost:5000/api/auth/verify-otp', {
  //       email,
  //       otp: fullOtp
  //     });

  //     if (response.data.success) {
  //       toast.success("OTP Verified Successfully");
  //       navigate('/reset-password');
  //     } else {
  //       toast.error(response.data.message || "OTP verification failed");
  //     }
  //   } catch (err) {
  //     toast.error(err.response?.data?.message || "OTP is invalid or expired.");
  //   }
  // };

const handleVerify = async (e) => {
  e.preventDefault();
  const fullOtp = otp.join('');
  const email = localStorage.getItem('resetEmail');

  if (!email) {
    toast.error("Email not found.");
    return;
  }

  if (fullOtp.length !== 4) {
    toast.error("Please enter all 4 digits.");
    return;
  }

  try {
    const response = await axios.post('http://13.222.77.45:5000/api/auth/verify-otp', {
      email,
      otp: fullOtp,
    });

    // ✅ Correct success handling
    // if (response.data.success) {
    //   toast.success("OTP Verified!");
    //   navigate('/reset-password'); // redirect if OTP verified
    // } else {
    //   toast.error(response.data.message || "OTP verification failed.");
    // }
//  if (response.data.success) {
//       toast.success("OTP verified.");
//       setTimeout(() => {
//         navigate('/reset-password');
//       }, 1500); // small delay to show toast
//     } else {
//       // ❌ backend returned failure
//       toast.error(response.data.message || "OTP verification failed.");
//     }



//   } catch (err) {
//     // ✅ Only show error toast when it's actually a failure
//     toast.error(err.response?.data?.error || "OTP verification failed.");
//   }
// };


 if (response.status === 200 && response.data.message === "OTP verified.") {
      toast.success("OTP verified.");
      
      // ✅ Small delay before redirect
      setTimeout(() => {
        navigate('/reset-password');
      }, 1500);
    } else {
      toast.error(response.data.message || "OTP verification failed.");
    }
  } catch (err) {
    console.error("Verification error:", err);
    toast.error(err.response?.data?.error || "OTP verification failed.");
  }
};



  const handleResend = async () => {
    const email = localStorage.getItem('resetEmail');

    if (!email) {
      toast.error("Email not found. Please restart the process.");
      return;
    }

    try {
      const response = await axios.post('http://13.222.77.45:5000/api/auth/forgot-password', { email });
      const otpFromServer = response.data.otp; // should return from backend
      setServerOtp(otpFromServer); // only for demo
      toast.success("OTP resent to your email");
    } catch (err) {
      toast.error("Failed to resend OTP.");
    }
  };

  return (
    <div className="login-container">
      <form className='form' onSubmit={handleVerify}>
        <h1>Verify OTP</h1>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
          {otp.map((digit, index) => (
            <input
              key={index}
              type="text"
              inputMode="numeric"
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              maxLength="1"
              ref={(el) => (inputRefs.current[index] = el)}
              // style={{
              //   width: '40px',
              //   height: '40px',
              //   textAlign: 'center',
              //   fontSize: '20px',
              //   border: '1px solid #ccc',
              //   borderRadius: '6px',
              //   backgroundColor: 'white',
              //   color: 'black',
              // }}
             style={{
    width: '50px',
    height: '50px',
    fontSize: '24px',
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'black',
    backgroundColor: 'white',
    border: '2px solid #ccc',
    borderRadius: '8px'
  }}

            />
          ))}
        </div>

        <button type="submit" style={{ marginTop: '20px' }}>Verify</button>

        <p style={{ marginTop: '10px' }}>
          Didn't receive OTP?{' '}
          <span
            onClick={handleResend}
            style={{ color: 'red', cursor: 'pointer', fontWeight: 'bold' }}
          >
            Resend OTP
          </span>
        </p>

        {serverOtp && (
          <p style={{ marginTop: '10px', color: 'green', fontWeight: 'bold' }}>
            Demo OTP: {serverOtp}
          </p>
        )}
      </form>
    </div>
  );
};

export default VerifyOtp;
