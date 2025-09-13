import { createSlice } from "@reduxjs/toolkit";

// Correct: use getItem to read from localStorage
const tokenfromstore = localStorage.getItem('token');
const userfromstore = localStorage.getItem('user');

const authSlice = createSlice({
  name: "auth", // name must be a string
  initialState: {
    token: tokenfromstore ? tokenfromstore : null,
    user: userfromstore ? JSON.parse(userfromstore) : null,
    loading: false,
    error: null,
  },
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.token = action.payload.token;
      state.user = action.payload.user;
      localStorage.setItem('token', action.payload.token);
      localStorage.setItem('user', JSON.stringify(action.payload.user));
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload; // should be payload, not error
    },
    logout: (state) => {
      state.token = null;
      state.user = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },
  },
});

// Correct export syntax
export const { loginStart, loginSuccess, loginFailure, logout } = authSlice.actions;
export default authSlice.reducer;
