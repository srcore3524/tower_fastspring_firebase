// src/store/AuthContext.jsx
'use client';

import { createContext, useState, useContext, useCallback, useEffect } from 'react';
import { verifyUserId } from '@/lib/firebase/auth';

const USER_STORAGE_KEY = 'webstore_user';
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const loadUserFromStorage = () => {
      try {
        const storedUser = localStorage.getItem(USER_STORAGE_KEY);
        if (storedUser) {
          const userData = JSON.parse(storedUser);
          setUser(userData);
          setIsLoggedIn(true);
        }
      } catch (error) {
        console.error('Failed to load user from storage:', error);
      }
    };
    
    loadUserFromStorage();
  }, []);
  
  const login = useCallback(async (userId) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await verifyUserId(userId);
      
      const userData = {
        id: userId,
        name: `${response.username}-${userId}`,
      };
      
      setUser(userData);
      setIsLoggedIn(true);
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
      
      return true;
    } catch (error) {
      setError(error.message || 'Login failed');
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const logout = useCallback(() => {
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem(USER_STORAGE_KEY);
  }, []);
  
  const value = {
    isLoggedIn,
    user,
    isLoading,
    error,
    login,
    logout
  };
  
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};