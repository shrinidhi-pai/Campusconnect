import api from './api';

const itemService = {
  getItems: async (params) => {
    const response = await api.get('/items', { params });
    return response.data;
  },

  getItemById: async (id) => {
    const response = await api.get(`/items/${id}`);
    return response.data;
  },

  createItem: async (itemData) => {
    const formData = new FormData();
    Object.keys(itemData).forEach((key) => {
      if (itemData[key] !== null && itemData[key] !== undefined) {
        formData.append(key, itemData[key]);
      }
    });

    const response = await api.post('/items/create', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  updateItem: async (id, itemData) => {
    const formData = new FormData();
    Object.keys(itemData).forEach((key) => {
      if (itemData[key] !== null && itemData[key] !== undefined) {
        formData.append(key, itemData[key]);
      }
    });

    const response = await api.put(`/items/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  deleteItem: async (id) => {
    const response = await api.delete(`/items/${id}`);
    return response.data;
  },

  getMyItems: async () => {
    const response = await api.get('/items/my');
    return response.data;
  },

  resolveItem: async (id) => {
    const response = await api.put(`/items/${id}/resolve`);
    return response.data;
  },

  getStats: async () => {
    const response = await api.get('/items/stats');
    return response.data;
  },

  getSimilarItems: async (id) => {
    const response = await api.get(`/items/${id}/similar`);
    return response.data;
  }
};

export default itemService;
