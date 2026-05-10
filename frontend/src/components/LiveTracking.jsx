import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Truck } from 'lucide-react';

const LiveTracking = () => {
  const [ambulancePos, setAmbulancePos] = useState({ lat: 0, lng: 0 });
  const [isTracking, setIsTracking] = useState(true);

  useEffect(() => {
    // Simulate live movement
    if (isTracking) {
      const interval = setInterval(() => {
        setAmbulancePos(prev => ({
          lat: prev.lat + (Math.random() - 0.5) * 0.01,
          lng: prev.lng + (Math.random() - 0.5) * 0.01
        }));
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isTracking]);

  return (
    <div className="card" style={{ marginBottom: '24px' }}>
      <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Truck size={20} color="var(--primary-color)"/> Live Ambulance Tracking
      </h3>
      
      <div style={{ 
        height: '300px', width: '100%', background: '#e5e7eb', borderRadius: '10px',
        position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        {/* Mock Map UI */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.5, backgroundImage: 'radial-gradient(#9ca3af 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        
        <div style={{ textAlign: 'center', zIndex: 1 }}>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <MapPin size={40} color="var(--danger)" />
            <div style={{ 
              position: 'absolute', top: '-10px', right: '-10px', 
              background: 'var(--primary-color)', color: 'white', 
              fontSize: '0.7rem', padding: '2px 6px', borderRadius: '10px'
            }}>AMB-102</div>
          </div>
          <p style={{ marginTop: '10px', fontWeight: 'bold' }}>Ambulance is 5 mins away</p>
          <p className="text-light" style={{ fontSize: '0.8rem' }}>Route: Sector 12 &rarr; City Hospital</p>
        </div>
        
        {/* Floating Controls */}
        <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'white', padding: '10px', borderRadius: '8px', boxShadow: 'var(--shadow-sm)' }}>
          <button className="btn btn-primary btn-sm" onClick={() => setIsTracking(!isTracking)}>
            {isTracking ? 'Pause Tracking' : 'Resume Tracking'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LiveTracking;
