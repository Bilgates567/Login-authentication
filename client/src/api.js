import axios from 'axios';

// Change this in one place if your server URL changes
const API = axios.create({
  baseURL: 'http://localhost:4000', // your Express server
});

// If you want to auto-attach token (optional, simple):
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token'); // saved at login
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default API;
