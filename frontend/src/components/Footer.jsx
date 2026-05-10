import React from 'react';
import { Activity } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <Activity size={24} className="logo-icon" />
            <span>CareSync Health</span>
          </div>
          <p className="footer-tagline">Providing world-class healthcare with a human touch.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} CareSync Health. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
