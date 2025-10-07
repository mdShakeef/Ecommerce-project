import api from './api';

export async function fetchProducts() {
    const { data } = await api.get('/products');
    // Backend returns shape: { products, page, pages }
    return data?.products || [];
}

export async function fetchProductById(id) {
    const { data } = await api.get(`/products/${id}`);
    return data;
}


