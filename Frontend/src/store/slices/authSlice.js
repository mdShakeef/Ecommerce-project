import { createSlice } from '@reduxjs/toolkit';

const tokenFromStorage = (() => {
    try { return localStorage.getItem('token'); } catch { return null; }
})();

const initialState = {
    token: tokenFromStorage,
    user: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginSuccess(state, action) {
            state.token = action.payload.token;
            state.user = action.payload.user || null;
            try { localStorage.setItem('token', state.token || ''); } catch { }
        },
        logout(state) {
            state.token = null;
            state.user = null;
            try { localStorage.removeItem('token'); } catch { }
        },
        setUser(state, action) {
            state.user = action.payload;
        },
    },
});

export const { loginSuccess, logout, setUser } = authSlice.actions;
export default authSlice.reducer;


