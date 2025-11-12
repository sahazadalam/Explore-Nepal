import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { currentUser, isGuest, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      setIsOpen(false);
      navigate('/login');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/destinations', label: 'Destinations' },
    { path: '/hotels', label: 'Hotels' },
    { path: '/guides', label: 'Travel Guides' },
    { path: '/weather', label: 'Weather' },
  ];

  return (
    <motion.nav 
      className="navbar"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={() => setIsOpen(false)}>
          🏔️ ExploreNepal
          {isGuest && <span className="guest-badge">Guest</span>}
        </Link>

        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          
          {/* Show user-specific links */}
          {(currentUser || isGuest) && (
            <>
              <Link to="/feedback" className="nav-link" onClick={() => setIsOpen(false)}>
                Feedback
              </Link>
              
              {/* Only show Dashboard for logged-in users (not guests) */}
              {currentUser && !isGuest && (
                <Link to="/dashboard" className="nav-link" onClick={() => setIsOpen(false)}>
                  Dashboard
                </Link>
              )}
              
              {/* Logout button */}
              <button onClick={handleLogout} className="nav-link logout-btn">
                {isGuest ? 'Exit Guest Mode' : 'Logout'}
              </button>
              
              {/* User info */}
              <div className="user-info">
                {isGuest ? (
                  <span className="user-name">👤 Guest Explorer</span>
                ) : (
                  <span className="user-name">
                    {currentUser?.photoURL ? (
                      <img src={currentUser.photoURL} alt="Profile" className="user-avatar" />
                    ) : (
                      '👤'
                    )}
                    {currentUser?.displayName || 'User'}
                  </span>
                )}
              </div>
            </>
          )}
        </div>

        <div 
          className={`nav-toggle ${isOpen ? 'active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;