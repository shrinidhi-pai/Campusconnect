import api from './api';

const authService = {
  // Handled mostly by AuthContext now to manage state, 
  // but keeping for consistency if needed elsewhere outside context
  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  }
};

export default authService;
