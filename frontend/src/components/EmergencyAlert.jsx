import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import { AlertCircle, Bell, X } from 'lucide-react';

const socket = io('/', { path: '/socket.io' }); // Assumes backend and frontend are on same host or proxied

const EmergencyAlert = ({ userRole }) => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    socket.on('receive-emergency-alert', (alert) => {
      // Only show for doctors, nurses, and admins
      if (['doctor', 'nurse', 'super_admin', 'hospital_admin'].includes(userRole)) {
        setAlerts(prev => [alert, ...prev]);
        // Play alert sound
        const audio = new Audio('/alert-sound.mp3'); // Need to provide this asset
        audio.play().catch(e => console.log('Audio play failed'));
      }
    });

    return () => {
      socket.off('receive-emergency-alert');
    };
  }, [userRole]);

  const sendAlert = (type, message) => {
    socket.emit('send-emergency-alert', {
      type,
      message,
      location: 'ER/ICU',
      senderName: 'Staff Member'
    });
  };

  if (alerts.length === 0) {
    return (
      <div style={{ marginBottom: '20px' }}>
        {['doctor', 'nurse'].includes(userRole) && (
          <button 
            className="btn btn-danger" 
            onClick={() => sendAlert('Medical Emergency', 'Immediate assistance required in ICU!')}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <AlertCircle size={20} /> Trigger Emergency Alert
          </button>
        )}
      </div>
    );
  }

  return (
    <div style={{ marginBottom: '24px' }}>
      {alerts.map((alert, index) => (
        <div key={index} className="badge badge-danger" style={{ 
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
          padding: '15px 20px', marginBottom: '10px', borderRadius: '10px',
          animation: 'pulse 2s infinite'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <Bell className="animate-bounce" />
            <div>
              <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{alert.type}</div>
              <div>{alert.message} - {alert.location}</div>
            </div>
          </div>
          <button 
            onClick={() => setAlerts(alerts.filter((_, i) => i !== index))}
            style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        </div>
      ))}
      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.02); background-color: #c53030; }
          100% { transform: scale(1); }
        }
        .animate-bounce {
          animation: bounce 1s infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
      `}</style>
    </div>
  );
};

export default EmergencyAlert;
