import api from './api';

const userService = {
  getNotifications: async () => {
    const response = await api.get('/users/notifications');
    return response.data;
  },

  markRead: async (id) => {
    const response = await api.put(`/users/notifications/${id}`);
    return response.data;
  },

  reportItem: async (id, reason) => {
    const response = await api.post(`/users/report/${id}`, { reason });
    return response.data;
  }
};

export default userService;
