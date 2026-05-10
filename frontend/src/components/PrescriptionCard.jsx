import React, { useState } from 'react';
import axios from 'axios';
import { Pill, Plus, Check } from 'lucide-react';

const PrescriptionCard = ({ patientId, appointmentId, token, onPrescriptionIssued }) => {
  const [medications, setMedications] = useState([{ name: '', dosage: '', frequency: '', duration: '', instructions: '' }]);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleMedicationChange = (index, field, value) => {
    const newMeds = [...medications];
    newMeds[index][field] = value;
    setMedications(newMeds);
  };

  const addMedicationRow = () => {
    setMedications([...medications, { name: '', dosage: '', frequency: '', duration: '', instructions: '' }]);
  };

  const removeMedicationRow = (index) => {
    const newMeds = [...medications];
    newMeds.splice(index, 1);
    setMedications(newMeds);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.post('/api/prescriptions', {
        patientId,
        appointmentId,
        medications,
        notes
      }, config);
      
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setMedications([{ name: '', dosage: '', frequency: '', duration: '', instructions: '' }]);
        setNotes('');
        if (onPrescriptionIssued) onPrescriptionIssued();
      }, 2000);
    } catch (err) {
      console.error(err);
      alert('Error issuing prescription');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
        <Check size={48} color="var(--success)" style={{ marginBottom: '15px' }} />
        <h3 style={{ color: 'var(--success)' }}>Prescription Issued Successfully</h3>
      </div>
    );
  }

  return (
    <div className="card" style={{ borderTop: '4px solid var(--primary-color)' }}>
      <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
        <Pill color="var(--primary-color)" /> Issue Digital Prescription
      </h3>
      
      <form onSubmit={handleSubmit}>
        <div className="table-responsive">
          <table style={{ minWidth: '600px' }}>
            <thead>
              <tr>
                <th>Medication Name</th>
                <th>Dosage</th>
                <th>Frequency</th>
                <th>Duration</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {medications.map((med, idx) => (
                <tr key={idx}>
                  <td><input type="text" value={med.name} onChange={(e) => handleMedicationChange(idx, 'name', e.target.value)} required placeholder="e.g. Amoxicillin" className="form-group" style={{marginBottom: 0}} /></td>
                  <td><input type="text" value={med.dosage} onChange={(e) => handleMedicationChange(idx, 'dosage', e.target.value)} required placeholder="e.g. 500mg" className="form-group" style={{marginBottom: 0}}/></td>
                  <td><input type="text" value={med.frequency} onChange={(e) => handleMedicationChange(idx, 'frequency', e.target.value)} required placeholder="e.g. Twice a day" className="form-group" style={{marginBottom: 0}}/></td>
                  <td><input type="text" value={med.duration} onChange={(e) => handleMedicationChange(idx, 'duration', e.target.value)} required placeholder="e.g. 5 days" className="form-group" style={{marginBottom: 0}}/></td>
                  <td>
                    {medications.length > 1 && (
                      <button type="button" onClick={() => removeMedicationRow(idx)} className="btn btn-danger" style={{ padding: '5px 10px' }}>X</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <button type="button" className="btn btn-outline btn-sm" onClick={addMedicationRow} style={{ marginTop: '10px', marginBottom: '20px' }}>
          <Plus size={16} style={{ verticalAlign: 'middle', marginRight: '5px' }}/> Add Another Medication
        </button>

        <div className="form-group">
          <label>Additional Notes / Advice</label>
          <textarea rows="3" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="E.g., Take after meals. Drink plenty of water."></textarea>
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%' }}>
          {loading ? 'Processing...' : 'Submit Prescription'}
        </button>
      </form>
    </div>
  );
};

export default PrescriptionCard;
