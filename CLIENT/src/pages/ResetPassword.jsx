import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import './style/login.css';
import axios from 'axios';

const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState('');
  const navigate = useNavigate();

  const validatePassword = (password) =>
    /^(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).{8,}$/.test(password);

  const handleReset = async (e) => {
    e.preventDefault();
    const email = localStorage.getItem('resetEmail');

    if (!validatePassword(newPassword)) {
      toast.error("Password must be 8 characters and include one special character.");
      return;
    }

    try {
      // await resetPassword(email, newPassword);
      toast.success("Password reset successfully!");
      navigate('/login');
    } catch (err) {
      toast.error("Error resetting password.");
    }
    try {
  await axios.post('http://13.222.77.45:5000/api/auth/reset-password', {
    email,
    newPassword,
  });
  toast.success("Password reset successfully!");
  navigate('/login');
} catch (err) {
  toast.error(err.response?.data?.error || "Error resetting password.");
}
  };

  return (
    <div className="login-container">
      <form className='form' onSubmit={handleReset}>
        <h1>Reset Password</h1>
        <input
          type="password"
          placeholder="Enter New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
        />
        <button type="submit">Reset</button>
      </form>
    </div>
  );
};

export default ResetPassword;
