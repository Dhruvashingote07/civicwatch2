import React, { createContext, useContext, useState, useEffect } from 'react';
import { isAuthenticated, getUserRole, getUserName, getUserEmail, getAuthProvider, clearAuthToken } from '../services/authService';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check authentication status on app load
    if (isAuthenticated()) {
      setUser({
        role: getUserRole(),
        name: getUserName(),
        email: getUserEmail(),
        provider: getAuthProvider()
      });
    }
    setLoading(false);
  }, []);

  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    clearAuthToken();
    setUser(null);
    window.location.href = '/login';
  };

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'ADMIN',
    isOfficer: user?.role === 'OFFICER',
    isCitizen: user?.role === 'CITIZEN',
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
