import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { CalendarClock, Stethoscope, Search, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import './ServiceCards.css';

const services = [
  {
    id: 1,
    title: 'Book Appointment',
    desc: 'Schedule a visit with our specialists',
    icon: <CalendarClock size={32} />,
    color: '#f9e79f',
    link: '/login'
  },
  {
    id: 2,
    title: 'Find Doctor',
    desc: 'Search our directory of experts',
    icon: <Stethoscope size={32} />,
    color: '#a3e4d7',
    link: '/login'
  },
  {
    id: 3,
    title: 'AI Symptom Checker',
    desc: 'Quickly check your symptoms online',
    icon: <Search size={32} />,
    color: '#f5b7b1',
    link: '/login'
  },
  {
    id: 4,
    title: 'Health Records',
    desc: 'Access your medical history securely',
    icon: <FileText size={32} />,
    color: '#aed6f1',
    link: '/login'
  }
];

const ServiceCards = () => {
  const { user } = useContext(AuthContext);
  
  const getDashboardLink = () => {
    if (!user) return '/login';
    if (user.role === 'admin') return '/admin-dashboard';
    if (user.role === 'doctor') return '/doctor-dashboard';
    return '/patient-dashboard';
  };

  return (
    <section className="services-section">
      <div className="container">
        <div className="service-cards-container">
          {services.map((service) => (
            <Link to={getDashboardLink()} key={service.id} className="service-card" style={{ backgroundColor: service.color }}>
              <div className="service-icon">{service.icon}</div>
              <div className="service-info">
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceCards;
