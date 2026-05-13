import api from './api';

const adminService = {
  getUsers: async (params) => {
    const response = await api.get('/admin/users', { params });
    return response.data;
  },

  banUser: async (id) => {
    const response = await api.put(`/admin/ban/${id}`);
    return response.data;
  },

  deleteItem: async (id) => {
    const response = await api.delete(`/admin/item/${id}`);
    return response.data;
  },

  getReports: async () => {
    const response = await api.get('/admin/reports');
    return response.data;
  },

  resolveReport: async (id, status) => {
    const response = await api.put(`/admin/report/${id}`, { status });
    return response.data;
  },

  getAdminStats: async () => {
    const response = await api.get('/admin/stats');
    return response.data;
  }
};

export default adminService;
