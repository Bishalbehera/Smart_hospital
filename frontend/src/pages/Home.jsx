import React from 'react';
import HeroSection from '../components/HeroSection';
import ServiceCards from '../components/ServiceCards';
import { ShieldCheck, HeartPulse, Stethoscope } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <HeroSection />
      <ServiceCards />

      <section className="why-choose-us">
        <div className="container">
          <div className="section-header text-center">
            <h2>Why Choose <span className="highlight">CareSync Health?</span></h2>
            <p>We combine world-class medical expertise with compassionate care.</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <ShieldCheck size={48} className="feature-icon" />
              <h3>Excellence in Care</h3>
              <p>Our clinical excellence is rooted in our team of expert doctors who specialize in diverse medical fields.</p>
            </div>
            <div className="feature-card">
              <HeartPulse size={48} className="feature-icon" />
              <h3>Advanced Technology</h3>
              <p>We use state-of-the-art medical technology to provide accurate diagnoses and effective treatments.</p>
            </div>
            <div className="feature-card">
              <Stethoscope size={48} className="feature-icon" />
              <h3>24/7 Support</h3>
              <p>Our emergency services and dedicated support staff are available round the clock to assist you.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
