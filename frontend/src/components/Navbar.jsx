import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Activity, LogOut, User, Menu, X } from 'lucide-react';

import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
    navigate('/');
  };

  const closeMenu = () => setIsMobileMenuOpen(false);


  return (
    <header className="navbar-header">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <Activity size={28} className="logo-icon" />
          <span>CareSync Health</span>
        </Link>
        
        <button 
          className="mobile-menu-toggle" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        <nav className={`navbar-nav ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <Link to="/" className="nav-link" onClick={closeMenu}>Home</Link>
          
          {user ? (
            <>
              {user.role === 'patient' && (
                <Link to="/patient-dashboard" className="nav-link" onClick={closeMenu}>Dashboard</Link>
              )}
              {user.role === 'doctor' && (
                <Link to="/doctor-dashboard" className="nav-link" onClick={closeMenu}>Dashboard</Link>
              )}
              {user.role === 'admin' && (
                <Link to="/admin-dashboard" className="nav-link" onClick={closeMenu}>Dashboard</Link>
              )}
              
              <div className="user-menu">
                <span className="user-name"><User size={16} /> {user.name}</span>
                <button onClick={handleLogout} className="btn btn-outline btn-sm logout-btn">
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-outline nav-btn" onClick={closeMenu}>Login</Link>
              <Link to="/register" className="btn btn-secondary nav-btn" onClick={closeMenu}>Register</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
