
import axios from 'axios';

// Backend API configuration
const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  `${window.location.protocol}//${window.location.hostname}:5000/api`
).replace(/\/+$/, '');

// Create Axios instance
export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 15000,
  withCredentials: true
});

// Attach authentication token to API requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('kh_token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle API response errors
api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response) {
      console.error(
        'K-H Drive Store API Error:',
        error.response.status,
        error.response.data
      );
    } else if (error.request) {
      console.error(
        'Cannot connect to K-H Drive Store backend.',
        'Please check whether the backend server is running.',
        error.message
      );
    } else {
      console.error(
        'API Request Error:',
        error.message
      );
    }

    return Promise.reject(error);
  }
);

export default api;
