import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './HeroSection.css';

const HeroSection = () => {
  const { user } = useContext(AuthContext);
  
  const getDashboardLink = () => {
    if (!user) return '/login';
    if (user.role === 'admin') return '/admin-dashboard';
    if (user.role === 'doctor') return '/doctor-dashboard';
    return '/patient-dashboard';
  };

  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            The <span className="highlight">CareSync</span> World of Care
          </h1>
          <p className="hero-subtitle">
            Experience world-class healthcare with our advanced medical technologies and expert specialists.
          </p>
          <div className="hero-actions">
            <Link to={getDashboardLink()} className="btn btn-secondary btn-lg">Book Appointment &gt;</Link>
          </div>
        </div>
        <div className="hero-image">
          <img 
            src="https://images.unsplash.com/photo-1638202993928-7267aad84c31?auto=format&fit=crop&q=80&w=800" 
            alt="Healthcare Professionals" 
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
