import { createSlice } from '@reduxjs/toolkit';

const token = localStorage.getItem('token');
const userRole = localStorage.getItem('userRole');

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: token || null,
    userRole: userRole || null,
    isLoading: false,
    error: null
  },
  reducers: {
    loginStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.isLoading = false;
      state.token = action.payload;
      state.error = null;
      localStorage.setItem('token', action.payload);
    },
    loginFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
      state.token = null;
      state.userRole = null;
      localStorage.removeItem('token');
      localStorage.removeItem('userRole');
    },
    logout: (state) => {
      state.token = null;
      state.userRole = null;
      state.error = null;
      state.isLoading = false;
      localStorage.removeItem('token');
      localStorage.removeItem('userRole');
    },
    setUserRole: (state, action) => {
      state.userRole = action.payload;
      localStorage.setItem('userRole', action.payload);
    }
  },
});

export const { loginStart, loginSuccess, loginFailure, logout, setUserRole } = authSlice.actions;
export default authSlice.reducer;
