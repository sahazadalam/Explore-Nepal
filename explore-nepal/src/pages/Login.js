import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { signInWithGoogle } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { currentUser, isGuest, loginAsGuest } = useAuth();
  const navigate = useNavigate();

  // Redirect if already logged in or guest
  useEffect(() => {
    console.log('Login page - Current user:', currentUser, 'Is guest:', isGuest);
    if (currentUser || isGuest) {
      navigate('/');
    }
  }, [currentUser, isGuest, navigate]);

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    setError('');
    try {
      await signInWithGoogle();
      // Navigation will happen automatically due to auth state change
    } catch (error) {
      setError('Failed to sign in with Google. Please try again.');
      console.error('Google sign-in error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGuestAccess = () => {
    console.log('Starting guest access...');
    loginAsGuest();
    navigate('/');
  };

  // If user is already logged in, don't show login page
  if (currentUser || isGuest) {
    return null;
  }

  return (
    <div className="login-container">
      {/* Background with Nepal theme */}
      <div className="login-background">
        <div className="nepal-mountains"></div>
        <div className="login-overlay"></div>
      </div>
      
      {/* Main Login Card */}
      <motion.div 
        className="login-card"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, type: "spring" }}
      >
        {/* Header Section */}
        <div className="login-header">
          <motion.div
            className="logo"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            🏔️ ExploreNepal
          </motion.div>
          <motion.h1
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Welcome to Nepal's Adventure
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Choose how you'd like to explore Nepal's majestic beauty
          </motion.p>
        </div>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="error-message"
          >
            {error}
          </motion.div>
        )}

        {/* Login Options */}
        <motion.div 
          className="login-options"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {/* Google Sign In */}
          <motion.button
            className="login-option google-option"
            onClick={handleGoogleSignIn}
            disabled={isLoading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            {isLoading ? (
              <div className="loading-spinner"></div>
            ) : (
              <>
                <svg className="option-icon" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Continue with Google
              </>
            )}
          </motion.button>

          {/* Guest Access */}
          <motion.button
            className="login-option guest-option"
            onClick={handleGuestAccess}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            <span className="option-icon">👤</span>
            Continue as Guest
          </motion.button>
        </motion.div>

        {/* Features List */}
        <motion.div 
          className="features-list"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="feature-item">
            <span className="feature-icon">🗺️</span>
            <span>Explore 50+ destinations across Nepal</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🏨</span>
            <span>Find the best hotels and accommodations</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🌤️</span>
            <span>Real-time weather updates for your trips</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">📖</span>
            <span>Expert travel guides and local insights</span>
          </div>
        </motion.div>

        {/* Guest Notice */}
        <motion.div 
          className="guest-notice"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p>
            <strong>Guest Access:</strong> Explore all features without creating an account. 
            Your preferences will be saved in this browser.
          </p>
        </motion.div>

        {/* Footer Note */}
        <motion.div 
          className="login-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          <p>
            By continuing, you agree to our{' '}
            <a href="#terms" className="footer-link">Terms of Service</a> and{' '}
            <a href="#privacy" className="footer-link">Privacy Policy</a>
          </p>
        </motion.div>
      </motion.div>

      {/* Background Decorations */}
      <div className="background-elements">
        <div className="floating-element element-1">⛰️</div>
        <div className="floating-element element-2">🏞️</div>
        <div className="floating-element element-3">🕌</div>
        <div className="floating-element element-4">🌄</div>
      </div>
    </div>
  );
};

export default Login;