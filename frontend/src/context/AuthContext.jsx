import React, { createContext, useEffect, useState } from 'react';
import api from '../api/axiosConfig';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('ee_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user?.token) {
      localStorage.setItem('ee_user', JSON.stringify(user));
      api.defaults.headers.common.Authorization = `Bearer ${user.token}`;
    } else {
      localStorage.removeItem('ee_user');
      delete api.defaults.headers.common.Authorization;
    }
  }, [user]);

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
