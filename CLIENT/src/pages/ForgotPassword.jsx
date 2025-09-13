import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import './style/login.css';
import axios from 'axios';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSendOtp = async (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email.");
      return;
    }

    try {
      // Replace with actual API call
      // await sendOtpToEmail(email);
      localStorage.setItem('resetEmail', email);
      toast.success("OTP sent to email!");
      navigate('/verify-otp');
    } catch (err) {
      toast.error("Failed to send OTP. Try again.");
    }
    try {
  const response = await axios.post('http://13.222.77.45:5000/api/auth/forgot-password', { email });
  localStorage.setItem('resetEmail', email);
  toast.success("OTP sent to email!");
  navigate('/verify-otp');
} catch (err) {
  toast.error(err.response?.data?.error || "Failed to send OTP.");
}
  };


  return (
    <div className="login-container">
      <form className='form' onSubmit={handleSendOtp}>
        <h1>Forgot Password</h1>
        <input
          type="email"
          placeholder="Enter your registered email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit">Next</button>
      </form>
    </div>
  );
};

export default ForgotPassword;
