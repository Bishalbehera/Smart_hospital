import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Calendar, Users, CheckCircle, Pill } from 'lucide-react';
import PrescriptionCard from '../components/PrescriptionCard';
import EmergencyAlert from '../components/EmergencyAlert';

const DoctorDashboard = () => {
  const { user } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get('/api/appointments', config);
      setAppointments(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch appointments');
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.put(`/api/appointments/${id}/status`, { status: newStatus }, config);
      fetchAppointments(); // Refresh list
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const scheduledAppointments = appointments.filter(a => a.status === 'Scheduled');

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div className="dashboard-header">
        <div>
          <h2>Dr. {user?.name}</h2>
          <p className="text-light">Manage your patients and schedule</p>
        </div>
      </div>

      <EmergencyAlert userRole={user?.role} />

      <div className="dashboard-grid">
        {/* Quick Stats */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ background: 'var(--primary-light)', padding: '15px', borderRadius: '50%' }}>
            <Calendar color="var(--primary-color)" size={32} />
          </div>
          <div>
            <h3>{scheduledAppointments.length}</h3>
            <p className="text-light">Upcoming Appointments</p>
          </div>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ background: '#d4edda', padding: '15px', borderRadius: '50%' }}>
            <Users color="#28a745" size={32} />
          </div>
          <div>
            <h3>24</h3>
            <p className="text-light">Total Patients Treated</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '20px' }}>My Schedule</h3>
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Patient Name</th>
                <th>Details</th>
                <th>Date & Time</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((apt) => (
                <tr key={apt._id}>
                  <td style={{ fontWeight: '500' }}>{apt.patient.name}</td>
                  <td>{apt.patient.age} Y, {apt.patient.gender}</td>
                  <td>{new Date(apt.date).toLocaleDateString()} at {apt.timeSlot}</td>
                  <td>{apt.reason}</td>
                  <td>
                    <span className={`badge ${apt.status === 'Scheduled' ? 'badge-primary' : apt.status === 'Completed' ? 'badge-success' : 'badge-warning'}`}>
                      {apt.status}
                    </span>
                  </td>
                  <td>
                    {apt.status === 'Scheduled' && (
                      <button 
                        className="btn btn-outline btn-sm" 
                        onClick={() => handleStatusChange(apt._id, 'Completed')}
                        style={{ padding: '4px 8px', fontSize: '0.8rem', marginRight: '5px' }}
                      >
                        <CheckCircle size={14} style={{ marginRight: '4px', verticalAlign: 'middle' }}/> Mark Complete
                      </button>
                    )}
                    <button 
                      className="btn btn-primary btn-sm" 
                      onClick={() => setSelectedAppointment(apt)}
                      style={{ padding: '4px 8px', fontSize: '0.8rem' }}
                    >
                      <Pill size={14} style={{ marginRight: '4px', verticalAlign: 'middle' }}/> Prescribe
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedAppointment && (
        <div style={{ marginTop: '30px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h3>Prescribing for: {selectedAppointment.patient.name}</h3>
            <button className="btn btn-outline btn-sm" onClick={() => setSelectedAppointment(null)}>Cancel</button>
          </div>
          <PrescriptionCard 
            patientId={selectedAppointment.patient._id || 'mock-id'} 
            appointmentId={selectedAppointment._id} 
            token={user?.token} 
            onPrescriptionIssued={() => setSelectedAppointment(null)} 
          />
        </div>
      )}
    </div>
  );
};

export default DoctorDashboard;
