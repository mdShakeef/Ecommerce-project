import React, { createContext, useState, useContext, useEffect } from 'react';

// Create the context
const AuthContext = createContext(null);

// Custom hook to use the auth context
export const useAuth = () => {
  return useContext(AuthContext);
};

// AuthProvider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // This effect could be used to check for a user session on initial load
  useEffect(() => {
    // Example: check for a token in localStorage
    const token = localStorage.getItem('authToken');
    if (token) {
      // Here you would typically verify the token with your backend
      // and get user info. For this example, we'll use a mock user.
      // In a real app: fetch('/api/user/me', { headers: { Authorization: `Bearer ${token}` }})
      setUser({ name: 'Admin User', role: 'admin' }); // Mock admin user
    }
    setLoading(false);
  }, []);

  // In a real app, you'd have login/logout functions that call your API
  // and update the user state.
  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);

  const value = { user, login, logout, loading };

  return (
    <AuthContext.Provider value={value}>{!loading && children}</AuthContext.Provider>
  );
};