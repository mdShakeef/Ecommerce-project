import axios from 'axios';

// In a Vite project, environment variables are accessed via `import.meta.env`.
// Only variables prefixed with `VITE_` are exposed to the client.
// Use relative path '/api' to leverage Vite's proxy configuration
const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
});

export default api;