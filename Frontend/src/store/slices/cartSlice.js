import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [],
    totalQuantity: 0,
    totalAmount: 0,
};

const recalc = (state) => {
    state.totalQuantity = state.items.reduce((sum, i) => sum + i.quantity, 0);
    state.totalAmount = state.items.reduce((sum, i) => sum + i.quantity * i.price, 0);
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart(state, action) {
            const product = action.payload;
            const existing = state.items.find((i) => i.id === product.id);
            if (existing) {
                existing.quantity += 1;
            } else {
                state.items.push({ ...product, quantity: 1 });
            }
            recalc(state);
        },
        removeFromCart(state, action) {
            const id = action.payload;
            state.items = state.items.filter((i) => i.id !== id);
            recalc(state);
        },
        updateQuantity(state, action) {
            const { id, quantity } = action.payload;
            const item = state.items.find((i) => i.id === id);
            if (item) {
                item.quantity = Math.max(1, quantity);
            }
            recalc(state);
        },
        clearCart(state) {
            state.items = [];
            recalc(state);
        },
    },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;


