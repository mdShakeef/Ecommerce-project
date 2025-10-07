import api from './api';

export async function login(credentials) {
    const { data } = await api.post('/auth/login', credentials);
    return data;
}

export async function register(payload) {
    const { data } = await api.post('/auth/register', payload);
    return data;
}

export async function getProfile() {
    const { data } = await api.get('/auth/profile');
    return data;
}

export async function adminLogin(credentials) {
    const { data } = await api.post('/admin/login', credentials);
    return data;
}
