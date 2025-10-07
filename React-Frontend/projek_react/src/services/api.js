import axios from 'axios';

// Sesuaikan dengan URL Laravel backend Anda
const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Request interceptor untuk menambahkan token jika ada
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor untuk handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const bookAPI = {
  // Get all books (public)
  getAll: () => api.get('/books'),
  
  // Get single book (public)
  getById: (id) => api.get(`/books/${id}`),
  
  // Create book (admin only)
  create: (bookData) => api.post('/books', bookData),
  
  // Update book (admin only)
  update: (id, bookData) => api.put(`/books/${id}`, bookData),
  
  // Delete book (admin only)
  delete: (id) => api.delete(`/books/${id}`),
};

export const authAPI = {
  // Login admin
  login: (credentials) => api.post('/login', credentials),
  
  // Logout admin
  logout: () => api.post('/logout'),
  
  // Get current user
  getUser: () => api.get('/user'),
};

export default api;