import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { FlaskConical, CheckCircle, AlertTriangle, FileText } from 'lucide-react';

const LabTechDashboard = () => {
  const { user } = useContext(AuthContext);
  const [tests, setTests] = useState([]);
  const [selectedTest, setSelectedTest] = useState(null);
  const [resultData, setResultData] = useState({ result: '', abnormalValue: false, notes: '' });

  useEffect(() => {
    fetchTests();
  }, []);

  const fetchTests = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get('/api/lab', config);
      setTests(data);
    } catch (error) {
      console.error('Error fetching tests', error);
    }
  };

  const handleUpdateResult = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.put(`/api/lab/${selectedTest._id}/result`, resultData, config);
      setSelectedTest(null);
      setResultData({ result: '', abnormalValue: false, notes: '' });
      fetchTests();
      alert('Result updated successfully!');
    } catch (error) {
      alert('Error updating result');
    }
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div className="dashboard-header">
        <div>
          <h2>Lab Technician Portal</h2>
          <p className="text-light">Diagnostic Test Management</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="card col-span-2">
          <h3 style={{ marginBottom: '20px' }}>Pending & Recent Tests</h3>
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Test Name</th>
                  <th>Status</th>
                  <th>Requested By</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {tests.map(test => (
                  <tr key={test._id}>
                    <td>{test.patient?.name}</td>
                    <td>{test.testName}</td>
                    <td>
                      <span className={`badge ${test.status === 'Completed' ? 'badge-success' : 'badge-warning'}`}>
                        {test.status}
                      </span>
                    </td>
                    <td>Dr. {test.doctor?.name}</td>
                    <td>{new Date(test.createdAt).toLocaleDateString()}</td>
                    <td>
                      {test.status !== 'Completed' && (
                        <button className="btn btn-outline btn-sm" onClick={() => setSelectedTest(test)}>
                          Process
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {selectedTest && (
          <div className="card">
            <h3 style={{ marginBottom: '20px' }}>Process Result: {selectedTest.testName}</h3>
            <p><strong>Patient:</strong> {selectedTest.patient?.name}</p>
            <form onSubmit={handleUpdateResult} style={{ marginTop: '20px' }}>
              <div className="form-group">
                <label>Result Summary</label>
                <textarea 
                  value={resultData.result} 
                  onChange={(e) => setResultData({...resultData, result: e.target.value})} 
                  required 
                  placeholder="Enter test result summary..."
                ></textarea>
              </div>
              <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input 
                  type="checkbox" 
                  checked={resultData.abnormalValue} 
                  onChange={(e) => setResultData({...resultData, abnormalValue: e.target.checked})} 
                />
                <label style={{ margin: 0 }}>Mark as Abnormal Value</label>
              </div>
              <div className="form-group">
                <label>Internal Notes</label>
                <textarea 
                  value={resultData.notes} 
                  onChange={(e) => setResultData({...resultData, notes: e.target.value})} 
                  placeholder="Additional observations..."
                ></textarea>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn btn-primary">Submit Result</button>
                <button type="button" className="btn btn-secondary" onClick={() => setSelectedTest(null)}>Cancel</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default LabTechDashboard;
