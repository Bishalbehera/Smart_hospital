import React from 'react';
import { QRCodeSVG } from 'qrcode.react';

const PatientQRCard = ({ patientData }) => {
  // We'll encode the patient's ID or important details into the QR code
  const qrData = JSON.stringify({
    id: patientData._id,
    name: patientData.name,
    type: 'patient_profile_link'
  });

  return (
    <div className="card qr-card" style={{ textAlign: 'center', maxWidth: '300px', margin: '0 auto' }}>
      <h3 style={{ marginBottom: '15px', color: 'var(--primary-dark)' }}>Your Digital ID</h3>
      <div style={{ background: 'white', padding: '15px', borderRadius: '10px', display: 'inline-block', boxShadow: 'var(--shadow-sm)' }}>
        <QRCodeSVG value={qrData} size={200} level="H" includeMargin={true} />
      </div>
      <p style={{ marginTop: '15px', color: 'var(--text-light)', fontSize: '0.9rem' }}>
        Scan this QR code at the reception for quick check-in.
      </p>
      <div style={{ marginTop: '10px', fontWeight: 'bold' }}>
        {patientData.name}
      </div>
    </div>
  );
};

export default PatientQRCard;
