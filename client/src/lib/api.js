import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

// Provider API
export const providerAPI = {
  getAll: (params) => api.get('/providers', { params }),
  getById: (id) => api.get(`/providers/${id}`),
  update: (id, data) => api.put(`/providers/${id}`, data),
  getPending: () => api.get('/providers/pending'),
  updateApproval: (id, data) => api.patch(`/providers/${id}/approval`, data),
  getMenu: (id) => api.get(`/providers/${id}/menu`),
  getReviews: (id) => api.get(`/providers/${id}/reviews`),
};

// Menu API
export const menuAPI = {
  create: (data) => api.post('/menu', data),
  update: (id, data) => api.put(`/menu/${id}`, data),
  delete: (id) => api.delete(`/menu/${id}`),
};

// Order API
export const orderAPI = {
  place: (data) => api.post('/orders', data),
  getMyOrders: () => api.get('/orders/my'),
  getProviderOrders: () => api.get('/orders/provider/my'),
  updateStatus: (id, data) => api.patch(`/orders/${id}/status`, data),
};

// Subscription API
export const subscriptionAPI = {
  create: (data) => api.post('/subscriptions', data),
  getMy: () => api.get('/subscriptions/my'),
  getProviderSubs: () => api.get('/subscriptions/provider/my'),
  pause: (id) => api.patch(`/subscriptions/${id}/pause`),
  resume: (id) => api.patch(`/subscriptions/${id}/resume`),
  cancel: (id) => api.patch(`/subscriptions/${id}/cancel`),
};

// Review API
export const reviewAPI = {
  create: (data) => api.post('/reviews', data),
};

// Complaint API
export const complaintAPI = {
  create: (data) => api.post('/complaints', data),
  getAll: () => api.get('/complaints'),
  resolve: (id) => api.patch(`/complaints/${id}/resolve`),
};

// Admin API
export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  getUsers: () => api.get('/admin/users'),
  toggleUser: (id) => api.patch(`/admin/users/${id}/toggle`),
};

export default api;
