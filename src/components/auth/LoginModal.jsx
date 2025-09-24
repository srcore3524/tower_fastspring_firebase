'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/store/AuthContext';
import { FaUser, FaExclamationCircle } from 'react-icons/fa';
import { toast } from 'react-toastify';

import '@/styles/LoginModal.css';

export default function LoginModal({ onClose }) {
  const { login, isLoading, error: authError } = useAuth();
  const [userId, setUserId] = useState('');
  const [error, setError] = useState('');
  
  useEffect(() => {
    if (authError) {
      setError(authError);
    }
  }, [authError]);
  
  useEffect(() => {
    if (userId && error) {
      setError('');
    }
  }, [userId, error]);
  
  async function handleSubmit(e) {
    e.preventDefault();
    
    if (!userId.trim()) {
      setError('User ID is required');
      toast.error('User ID is required');
      return;
    }
    
    try {
      await login(userId);
      toast.success('Login successful!');
      onClose();
    } catch (error) {
      toast.error(error.message || 'Login failed');
    }
  }
  
  return (
    <div className="login-modal">
      <div className="login-header">
        <h2>Log In to Your Account</h2>
        <p className="login-subheader">Enter your User ID to continue with your purchase</p>
      </div>

      {error && (
        <div className="error-message">
          <FaExclamationCircle className="error-icon" />
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="login-form">
        <div className="form-group">
          <label htmlFor="userId">
            Your User ID
          </label>
          <div className="input-wrapper">
            <FaUser className="input-icon" />
            <input
              type="text"
              id="userId"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder="Enter your User ID"
              disabled={isLoading}
            />
          </div>
        </div>
        
        <button 
          type="submit" 
          className="login-button"
          disabled={isLoading}
        >
          {isLoading ? 'Logging in...' : 'Log In'}
        </button>
      </form>
      
      <div className="login-help">
        <p>
          Having trouble? <a href="#support">Contact Support</a>
        </p>
      </div>
    </div>
  );
}