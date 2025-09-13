import React, { useState } from 'react';
import axios from '../api/axios';

const AddAdmin = () => {
  const [formData, setFormData] = useState({
    email: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await axios.post('/admin/addAdmin', formData);
      setSuccess('Admin role granted successfully');
      setFormData({
        email: ''
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to grant admin role');
      console.error('Error granting admin role:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Grant Admin Role</h2>

      {error && (
        <div style={{
          color: 'red',
          padding: '1rem',
          backgroundColor: '#ffebee',
          borderRadius: '4px',
          marginBottom: '1rem'
        }}>
          {error}
        </div>
      )}

      {success && (
        <div style={{
          color: 'green',
          padding: '1rem',
          backgroundColor: '#e8f5e9',
          borderRadius: '4px',
          marginBottom: '1rem'
        }}>
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{
        maxWidth: '400px',
        margin: '0 auto'
      }}>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>
            User Email:
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter user email to grant admin role"
              style={{
                width: '100%',
                padding: '0.5rem',
                borderRadius: '4px',
                border: '1px solid #ddd'
              }}
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            width: '50%',
            padding: '0.75rem',
            backgroundColor: loading ? '#ccc' : '#4caf50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '1rem',
            marginLeft: '25%'
          }}
        >
          {loading ? 'Granting Access...' : 'Grant Admin Access'}
        </button>
      </form>
    </div>
  );
};

export default AddAdmin; 