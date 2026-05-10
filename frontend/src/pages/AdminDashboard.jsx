import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { BarChart, Users, Bed, CreditCard, CheckCircle, ShieldCheck, Clock } from 'lucide-react';
import AdminCharts from '../components/AdminCharts';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  
  // Mock Data
  const stats = {
    totalPatients: 142,
    totalDoctors: 24,
    bedsAvailable: 15,
    bedsOccupied: 85,
    revenue: '$45,200'
  };

  const [beds, setBeds] = useState([]);

  const [doctors, setDoctors] = useState([]);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetchDoctors();
    fetchBeds();
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get('/api/audit', config);
      setLogs(data);
    } catch (error) {
      console.error('Error fetching logs', error);
    }
  };

  const fetchBeds = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get('/api/beds', config);
      setBeds(data);
    } catch (error) {
      console.error('Error fetching beds', error);
    }
  };



  const fetchDoctors = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get('/api/users/doctors/all', config);
      setDoctors(data);
    } catch (error) {
      console.error('Error fetching doctors', error);
    }
  };

  const handleApprove = async (id) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.put(`/api/users/doctors/${id}/approve`, {}, config);
      fetchDoctors(); // Refresh the list
    } catch (error) {
      console.error('Error approving doctor', error);
    }
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div className="dashboard-header">
        <div>
          <h2>Admin Portal</h2>
          <p className="text-light">System overview and management</p>
        </div>
      </div>

      {/* Analytics Summary */}
      <div className="dashboard-grid">
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '20px', borderLeft: '4px solid var(--primary-color)' }}>
          <Users color="var(--primary-color)" size={32} />
          <div>
            <h3>{stats.totalPatients}</h3>
            <p className="text-light">Total Patients</p>
          </div>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '20px', borderLeft: '4px solid var(--secondary-color)' }}>
          <Bed color="var(--secondary-color)" size={32} />
          <div>
            <h3>{stats.bedsAvailable} / {stats.bedsAvailable + stats.bedsOccupied}</h3>
            <p className="text-light">Beds Available</p>
          </div>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '20px', borderLeft: '4px solid #28a745' }}>
          <CreditCard color="#28a745" size={32} />
          <div>
            <h3>{stats.revenue}</h3>
            <p className="text-light">Monthly Revenue</p>
          </div>
        </div>
      </div>

      {/* Render Charts */}
      <AdminCharts />

      <div className="dashboard-grid">
        {/* Bed Tracking */}
        <div className="card">
          <h3 style={{ marginBottom: '20px' }}>Bed Availability Tracking</h3>
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Bed No.</th>
                  <th>Type</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {beds.map(bed => (
                  <tr key={bed._id}>
                    <td>{bed.bedNumber}</td>
                    <td>{bed.type}</td>
                    <td>
                      <span className={`badge ${bed.status === 'Available' ? 'badge-success' : bed.status === 'Occupied' ? 'badge-danger' : 'badge-warning'}`}>
                        {bed.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Staff Overview */}
        <div className="card">
          <h3 style={{ marginBottom: '20px' }}>Staff Overview (Doctors)</h3>
          <p className="text-light" style={{ marginBottom: '15px' }}>Total Active Doctors: {doctors.filter(d => d.isApproved).length}</p>
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {doctors.map(doc => (
                  <tr key={doc._id}>
                    <td>{doc.name}</td>
                    <td>{doc.specialization || 'Not Specified'}</td>
                    <td>
                      <span className={`badge ${doc.isApproved ? 'badge-success' : 'badge-warning'}`}>
                        {doc.isApproved ? 'Approved' : 'Pending'}
                      </span>
                    </td>
                    <td>
                      {!doc.isApproved && (
                        <button 
                          className="btn btn-outline btn-sm" 
                          onClick={() => handleApprove(doc._id)}
                          style={{ padding: '4px 8px', fontSize: '0.8rem' }}
                        >
                          <CheckCircle size={14} style={{ marginRight: '4px', verticalAlign: 'middle' }}/> Approve
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {doctors.length === 0 && (
                  <tr><td colSpan="4" className="text-center">No doctors found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Audit Logs Section */}
      <div className="card" style={{ marginTop: '30px' }}>
        <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <ShieldCheck color="var(--primary-color)" /> System Audit Logs
        </h3>
        <div className="table-responsive" style={{ maxHeight: '400px', overflowY: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Action</th>
                <th>Model</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log, index) => (
                <tr key={index}>
                  <td>
                    <div style={{ fontWeight: '500' }}>{log.user?.name || 'System'}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{log.user?.role}</div>
                  </td>
                  <td><span className="badge badge-primary">{log.action}</span></td>
                  <td>{log.targetModel}</td>
                  <td style={{ fontSize: '0.85rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <Clock size={12} /> {new Date(log.timestamp).toLocaleString()}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
