import api from './api';

const claimService = {
  submitClaim: async (id, claimData) => {
    const formData = new FormData();
    Object.keys(claimData).forEach(key => {
      formData.append(key, claimData[key]);
    });

    const response = await api.post(`/claims/request/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      }
    });
    return response.data;
  },

  getUserClaims: async () => {
    const response = await api.get('/claims/user');
    return response.data;
  },

  getIncomingClaims: async () => {
    const response = await api.get('/claims/incoming');
    return response.data;
  },

  getItemClaims: async (id) => {
    const response = await api.get(`/claims/item/${id}`);
    return response.data;
  },

  approveClaim: async (id) => {
    const response = await api.put(`/claims/approve/${id}`);
    return response.data;
  },

  rejectClaim: async (id) => {
    const response = await api.put(`/claims/reject/${id}`);
    return response.data;
  }
};

export default claimService;
