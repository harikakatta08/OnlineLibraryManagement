import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  token: localStorage.getItem('token') || null,
  userRole: localStorage.getItem('userRole') || null,
  isAuthenticated: !!localStorage.getItem('token')
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.token = action.payload;
      state.isAuthenticated = true;
      localStorage.setItem('token', action.payload);
    },
    setUserRole: (state, action) => {
      state.userRole = action.payload;
      localStorage.setItem('userRole', action.payload);
    },
    logout: (state) => {
      state.token = null;
      state.userRole = null;
      state.isAuthenticated = false;
      localStorage.removeItem('token');
      localStorage.removeItem('userRole');
    }
  }
});

export const { loginSuccess, logout, setUserRole } = authSlice.actions;
export default authSlice.reducer; 