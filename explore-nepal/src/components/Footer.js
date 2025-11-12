import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.footer 
      className="footer"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={footerVariants}
    >
      <div className="footer-container">
        {/* Main Footer Content - Compact Version */}
        <div className="footer-content">
          {/* Brand and Developer Info */}
          <div className="footer-main-section">
            <div className="brand-info">
              <div className="footer-logo">
                🏔️ ExploreNepal
              </div>
              <p className="footer-tagline">
                Discover the majestic beauty of Nepal
              </p>
            </div>
            
            <div className="developer-info">
              <div className="developer-badge">
                <span className="developer-icon">👨‍💻</span>
                <div className="developer-text">
                  <span className="developed-by">Developed by</span>
                  <span className="developer-name">Sahazad Alam</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links - Compact */}
          <div className="footer-links-section">
            <div className="footer-links-grid">
              <div className="link-group">
                <h4>Explore</h4>
                <Link to="/" className="footer-link">Home</Link>
                <Link to="/destinations" className="footer-link">Destinations</Link>
                <Link to="/hotels" className="footer-link">Hotels</Link>
              </div>
              <div className="link-group">
                <h4>Resources</h4>
                <Link to="/guides" className="footer-link">Guides</Link>
                <Link to="/weather" className="footer-link">Weather</Link>
                <Link to="/feedback" className="footer-link">Feedback</Link>
              </div>
              <div className="link-group">
                <h4>Connect</h4>
                <a href="mailto:sahazadalam02@gmail.com" className="footer-link">Email</a>
                <a href="https://github.com/sahazadalam" target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
                <a href="https://www.linkedin.com/in/sahazad-alam-aa9a49283?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target="_blank" rel="noopener noreferrer" className="footer-link">LinkedIn</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar - Compact */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="copyright">
              © {currentYear} ExploreNepal. All rights reserved.
            </div>
            <div className="footer-tech">
              React • Firebase • Framer Motion
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;