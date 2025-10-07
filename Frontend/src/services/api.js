import axios from 'axios';

// With Vite, import.meta.env is always defined in client code
const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5002';

const api = axios.create({ 
  baseURL: `${baseURL}/api`
});

api.interceptors.request.use((config) => {
    try {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    } catch { }
    return config;
});

export default api;


