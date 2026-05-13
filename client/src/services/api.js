import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

// Request interceptor to add the auth token header to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token expiration or unauthorized access
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      // Optional: automatically logout or refresh token here
      // For now, let the AuthContext or components handle it based on error
      if (error.response.data.message === 'Not authorized, token failed') {
         localStorage.removeItem('token');
         window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
