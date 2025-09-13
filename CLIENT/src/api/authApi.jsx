import axios from 'axios';
import axiosInstance from './Api';

export const loginUser = async (email, password) => {
  const response = await axiosInstance.post('/login', { email, password });
  return response.data; // { token, user }
};

export const reguser = async (name,email,password) => {
    const response = await axiosInstance.post('/register', {name, email, password});
    return response.data;
}

export const getBooks = async (bookName) => {
  const response = await axiosInstance.get(`/book/get-books?bookName=${bookName}`, {
    headers: {
      'Cache-Control': 'no-cache',
      'Pragma': 'no-cache',
    },
  });
  return response.data;
};


export const addFavorite = async (userId, bookId, token) => {
  const response = await axiosInstance.post(
    '/favorites/add',
    { userId, bookId },
    {
      headers: { Authorization: `Bearer ${token}` }
    }
  );
  return response.data;
};

export const getFavoriteBooks = async (userId, token) => {
  const response = await axiosInstance.get(`/favorites/${userId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data; // Expected to be an array of favorite books
};