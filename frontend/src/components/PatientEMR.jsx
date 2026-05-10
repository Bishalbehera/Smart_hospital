import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Activity, Plus, FileText, User } from 'lucide-react';

const PatientEMR = ({ userId, token, isDoctor }) => {
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecord();
  }, [userId]);

  const fetchRecord = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const { data } = await axios.get(`/api/patients/${userId}`, config);
      setRecord(data);
    } catch (error) {
      if (error.response && error.response.status === 404) {
        setRecord({ medicalHistory: [], allergies: [], surgeries: [], currentMedications: [], vitals: [] });
      } else {
        console.error('Error fetching EMR', error);
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading Medical Records...</div>;

  return (
    <div className="card" style={{ marginTop: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '15px' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FileText color="var(--primary-color)" /> Electronic Medical Record
        </h3>
        {isDoctor && (
          <button className="btn btn-outline btn-sm">
            <Plus size={16} style={{ marginRight: '5px', verticalAlign: 'middle' }}/> Update Record
          </button>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
        
        {/* Vitals */}
        <div style={{ background: 'rgba(255,255,255,0.5)', padding: '15px', borderRadius: 'var(--radius-md)' }}>
          <h4 style={{ marginBottom: '10px', color: 'var(--secondary-color)', display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Activity size={18}/> Latest Vitals
          </h4>
          {record.vitals && record.vitals.length > 0 ? (
            <ul style={{ listStyleType: 'none', padding: 0 }}>
              <li><strong>BP:</strong> {record.vitals[record.vitals.length - 1].bloodPressure} mmHg</li>
              <li><strong>HR:</strong> {record.vitals[record.vitals.length - 1].heartRate} bpm</li>
              <li><strong>Temp:</strong> {record.vitals[record.vitals.length - 1].temperature} °F</li>
            </ul>
          ) : (
            <p className="text-light">No vitals recorded.</p>
          )}
        </div>

        {/* Medical History */}
        <div style={{ background: 'rgba(255,255,255,0.5)', padding: '15px', borderRadius: 'var(--radius-md)' }}>
          <h4 style={{ marginBottom: '10px', color: 'var(--primary-dark)' }}>Medical History</h4>
          {record.medicalHistory && record.medicalHistory.length > 0 ? (
            <ul style={{ paddingLeft: '20px' }}>
              {record.medicalHistory.map((item, index) => (
                <li key={index}>{item.condition} <span className="badge badge-warning" style={{ fontSize: '0.7rem' }}>{item.status}</span></li>
              ))}
            </ul>
          ) : (
            <p className="text-light">No medical history recorded.</p>
          )}
        </div>

        {/* Allergies */}
        <div style={{ background: 'rgba(255,255,255,0.5)', padding: '15px', borderRadius: 'var(--radius-md)' }}>
          <h4 style={{ marginBottom: '10px', color: 'var(--danger)' }}>Allergies</h4>
          {record.allergies && record.allergies.length > 0 ? (
            <ul style={{ paddingLeft: '20px' }}>
              {record.allergies.map((item, index) => (
                <li key={index}>{item.allergen} ({item.severity})</li>
              ))}
            </ul>
          ) : (
            <p className="text-light">No known allergies.</p>
          )}
        </div>
        
      </div>
    </div>
  );
};

export default PatientEMR;
