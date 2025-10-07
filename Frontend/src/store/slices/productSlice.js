import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [],
    status: 'idle', // idle | loading | succeeded | failed
    error: null,
};

const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        setProducts(state, action) {
            state.items = action.payload || [];
            state.status = 'succeeded';
            state.error = null;
        },
        setLoading(state) {
            state.status = 'loading';
        },
        setError(state, action) {
            state.status = 'failed';
            state.error = action.payload || 'Failed to load products';
        },
        // Real-time socket actions
        addProduct(state, action) {
            const newProduct = action.payload;
            const exists = state.items.find(p => (p._id || p.id) === (newProduct._id || newProduct.id));
            if (!exists) {
                state.items.unshift(newProduct);
            }
        },
        updateProduct(state, action) {
            const updatedProduct = action.payload;
            const index = state.items.findIndex(p => (p._id || p.id) === (updatedProduct._id || updatedProduct.id));
            if (index !== -1) {
                state.items[index] = updatedProduct;
            }
        },
        removeProduct(state, action) {
            const productId = action.payload;
            state.items = state.items.filter(p => (p._id || p.id) !== productId);
        },
    },
});

export const { 
    setProducts, 
    setLoading, 
    setError, 
    addProduct, 
    updateProduct, 
    removeProduct 
} = productSlice.actions;
export default productSlice.reducer;


