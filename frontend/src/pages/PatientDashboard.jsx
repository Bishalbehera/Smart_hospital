import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Search, Calendar, Activity, FileText, Star, Video, TrendingUp, CreditCard } from 'lucide-react';
import PatientQRCard from '../components/PatientQRCard';
import TelemedicineCall from '../components/TelemedicineCall';
import PatientEMR from '../components/PatientEMR';
import LiveTracking from '../components/LiveTracking';

const PatientDashboard = () => {
  const { user } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [symptoms, setSymptoms] = useState('');
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [availableDoctors, setAvailableDoctors] = useState([]);
  const [bookingData, setBookingData] = useState({ doctorId: '', date: '', timeSlot: '', reason: '' });
  const [feedback, setFeedback] = useState({ doctorId: '', rating: 5, comment: '' });
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [inCall, setInCall] = useState(false);
  const [callRoomId, setCallRoomId] = useState('');
  const [selectedSpecialist, setSelectedSpecialist] = useState('');
  
  // Disease Prediction State
  const [predictionData, setPredictionData] = useState({ history: '', vitals: { bp: '', sugar: '' } });
  const [predictionResult, setPredictionResult] = useState(null);
  const [loadingPredict, setLoadingPredict] = useState(false);

  const [bills, setBills] = useState([]);
  const [loadingBills, setLoadingBills] = useState(false);

  useEffect(() => {
    fetchAppointments();
    fetchDoctors();
    fetchBills();
  }, []);

  const fetchBills = async () => {
    try {
      setLoadingBills(true);
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get('/api/bills', config);
      setBills(data);
    } catch (error) {
      console.error('Error fetching bills', error);
    } finally {
      setLoadingBills(false);
    }
  };

  const fetchDoctors = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get('/api/users/doctors', config);
      setAvailableDoctors(data);
    } catch (error) {
      console.error('Error fetching doctors', error);
    }
  };

  const fetchAppointments = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get('/api/appointments', config);
      setAppointments(data);
    } catch (error) {
      console.error('Error fetching appointments', error);
    }
  };

  const handleSymptomCheck = async (e) => {
    e.preventDefault();
    setLoadingAI(true);
    setAiAnalysis(null);

    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.post('/api/ai/check', { symptoms }, config);
      setAiAnalysis(data);
      setLoadingAI(false);
    } catch (error) {
      console.error('Error checking symptoms', error);
      setLoadingAI(false);
    }
  };

  const handleFindSpecialist = (specialist) => {
    setSelectedSpecialist(specialist);
    setShowBookingForm(true);
    // Scroll to booking form
    window.scrollTo({ top: 400, behavior: 'smooth' });
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoadingPredict(true);
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.post('/api/ai/predict', predictionData, config);
      setPredictionResult(data);
    } catch (error) {
      alert('Prediction failed');
    } finally {
      setLoadingPredict(false);
    }
  };

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.post('/api/appointments', bookingData, config);
      fetchAppointments();
      setShowBookingForm(false);
      setBookingData({ doctorId: '', date: '', timeSlot: '', reason: '' });
      alert('Appointment booked successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Error booking appointment');
    }
  };

  const handlePayment = async (billId) => {
    const confirm = window.confirm('Proceed to pay this bill?');
    if (confirm) {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        await axios.put(`/api/bills/${billId}/pay`, {}, config);
        alert('Payment successful!');
        fetchBills();
      } catch (error) {
        alert('Payment failed');
      }
    }
  };

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    setFeedbackSubmitted(true);
    setTimeout(() => {
      setFeedbackSubmitted(false);
      setFeedback({ doctorId: '', rating: 5, comment: '' });
    }, 3000);
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
        <div style={{ flex: '1', minWidth: '250px' }}>
          <h2>Welcome, {user?.name}</h2>
          <p className="text-light">Manage your health and appointments</p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
            <button className="btn btn-primary" onClick={() => setShowBookingForm(!showBookingForm)}>
              <Calendar size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }}/> 
              {showBookingForm ? 'Cancel Booking' : 'Book New Appointment'}
            </button>
            <button className={`btn ${inCall ? 'btn-danger' : 'btn-secondary'}`} onClick={() => {
              if(!inCall) setCallRoomId('room-' + user._id);
              setInCall(!inCall);
            }}>
              <Video size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }}/> 
              {inCall ? 'End Teleconsultation' : 'Start Teleconsultation'}
            </button>
          </div>
        </div>
        <div style={{ flex: '0 0 auto' }}>
          {user && <PatientQRCard patientData={user} />}
        </div>
      </div>

      {inCall && (
        <div style={{ marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '15px' }}>Teleconsultation Room: {callRoomId}</h3>
          <TelemedicineCall roomId={callRoomId} userId={user._id} onEndCall={() => setInCall(false)} />
        </div>
      )}

      {/* Live Ambulance Tracking */}
      <LiveTracking />

      {/* Electronic Medical Record */}
      <PatientEMR userId={user._id} token={user.token} isDoctor={false} />

      {showBookingForm && (
        <div className="card" style={{ marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '20px' }}>Book an Appointment</h3>
          <form onSubmit={handleBookAppointment} style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <div className="form-group" style={{ flex: '1', minWidth: '200px' }}>
              <label>Select Doctor</label>
              <select value={bookingData.doctorId} onChange={(e) => setBookingData({...bookingData, doctorId: e.target.value})} required>
                <option value="">Choose a Doctor</option>
                {availableDoctors
                  .filter(doc => !selectedSpecialist || (doc.specialization && doc.specialization.toLowerCase().includes(selectedSpecialist.toLowerCase())))
                  .map(doc => (
                    <option key={doc._id} value={doc._id}>{doc.name} - {doc.specialization || 'General'}</option>
                  ))
                }
              </select>
              {selectedSpecialist && (
                <button 
                  className="btn-link" 
                  style={{ fontSize: '0.8rem', padding: '5px 0' }}
                  onClick={() => setSelectedSpecialist('')}
                >
                  Show All Doctors
                </button>
              )}
            </div>
            <div className="form-group" style={{ flex: '1', minWidth: '150px' }}>
              <label>Date</label>
              <input type="date" value={bookingData.date} onChange={(e) => setBookingData({...bookingData, date: e.target.value})} required />
            </div>
            <div className="form-group" style={{ flex: '1', minWidth: '200px' }}>
              <label>Time Slot</label>
              <select value={bookingData.timeSlot} onChange={(e) => setBookingData({...bookingData, timeSlot: e.target.value})} required>
                <option value="">Select Time</option>
                <option value="09:00 AM">09:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="02:00 PM">02:00 PM</option>
                <option value="04:00 PM">04:00 PM</option>
              </select>
            </div>
            <div className="form-group" style={{ flex: '2', minWidth: '100%' }}>
              <label>Reason for Visit</label>
              <input type="text" value={bookingData.reason} onChange={(e) => setBookingData({...bookingData, reason: e.target.value})} required placeholder="E.g., General Checkup" />
            </div>
            <button type="submit" className="btn btn-secondary" style={{ height: 'fit-content', marginTop: 'auto', marginBottom: '20px' }}>Confirm Booking</button>
          </form>
        </div>
      )}

      <div className="dashboard-grid">
        {/* Appointments Section */}
        <div className="card col-span-2">
          <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Calendar size={20} color="var(--primary-color)"/> My Appointments
          </h3>
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Doctor</th>
                  <th>Specialization</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((apt) => (
                  <tr key={apt._id}>
                    <td>{apt.doctor.name}</td>
                    <td>{apt.doctor.specialization}</td>
                    <td>{new Date(apt.date).toLocaleDateString()}</td>
                    <td>{apt.timeSlot}</td>
                    <td>
                      <span className={`badge ${apt.status === 'Scheduled' ? 'badge-primary' : apt.status === 'Completed' ? 'badge-success' : 'badge-warning'}`}>
                        {apt.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {appointments.length === 0 && (
                  <tr><td colSpan="5" className="text-center">No appointments found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Symptom Checker */}
        <div className="card">
          <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Activity size={20} color="var(--secondary-color)"/> AI Symptom Checker
          </h3>
          <form onSubmit={handleSymptomCheck}>
            <div className="form-group">
              <textarea 
                rows="3" 
                placeholder="Describe your symptoms..."
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-secondary" style={{ width: '100%' }} disabled={loadingAI}>
              {loadingAI ? 'Analyzing...' : 'Analyze Symptoms'}
            </button>
          </form>

          {aiAnalysis && (
            <div style={{ marginTop: '15px', padding: '12px', borderRadius: '8px', background: '#f0fdf4', border: '1px solid #bbf7d0' }}>
              <p><strong>Result:</strong> {aiAnalysis.analysis}</p>
              <p><strong>Specialist:</strong> {aiAnalysis.recommendedSpecialist}</p>
              <button 
                className="btn btn-secondary btn-sm" 
                style={{ marginTop: '10px', width: '100%' }}
                onClick={() => handleFindSpecialist(aiAnalysis.recommendedSpecialist)}
              >
                Find {aiAnalysis.recommendedSpecialist} Doctors
              </button>
            </div>
          )}
        </div>

        {/* Disease Prediction Module */}
        <div className="card">
          <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <TrendingUp size={20} color="var(--primary-color)"/> Disease Prediction
          </h3>
          <form onSubmit={handlePredict}>
            <div className="form-group">
              <label>Medical History</label>
              <input type="text" placeholder="e.g. History of Diabetes" value={predictionData.history} onChange={(e) => setPredictionData({...predictionData, history: e.target.value})} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label>Blood Pressure</label>
                <input type="text" placeholder="120/80" onChange={(e) => setPredictionData({...predictionData, vitals: {...predictionData.vitals, bp: e.target.value}})} />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label>Sugar Level</label>
                <input type="text" placeholder="90 mg/dL" onChange={(e) => setPredictionData({...predictionData, vitals: {...predictionData.vitals, sugar: e.target.value}})} />
              </div>
            </div>
            <button type="submit" className="btn btn-outline" style={{ width: '100%' }} disabled={loadingPredict}>
              {loadingPredict ? 'Predicting...' : 'Predict Disease Risk'}
            </button>
          </form>
          {predictionResult && (
            <div style={{ marginTop: '15px', padding: '12px', borderRadius: '8px', background: '#fffbeb', border: '1px solid #fef3c7' }}>
              <p><strong>Risk Level:</strong> {predictionResult.riskLevel}</p>
              <p style={{ fontSize: '0.85rem' }}>{predictionResult.prediction}</p>
            </div>
          )}
        </div>

        {/* Billing & Online Payment */}
        <div className="card">
          <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FileText size={20} color="var(--primary-color)"/> Billing & Payments
          </h3>
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {bills.map((bill) => (
                  <tr key={bill._id}>
                    <td>${bill.amount}</td>
                    <td><span className={`badge ${bill.status === 'Paid' ? 'badge-success' : 'badge-warning'}`}>{bill.status}</span></td>
                    <td>
                      {bill.status === 'Pending' && (
                        <button className="btn btn-primary btn-sm" onClick={() => handlePayment(bill._id)}>
                          <CreditCard size={14} style={{ marginRight: '4px' }}/> Pay
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Feedback System */}
        <div className="card">
          <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Star size={20} color="var(--secondary-color)"/> Rate Your Visit
          </h3>
          {feedbackSubmitted ? (
            <div className="badge badge-success" style={{ padding: '15px', display: 'block', textAlign: 'center' }}>
              Thank you for your feedback!
            </div>
          ) : (
            <form onSubmit={handleFeedbackSubmit}>
              <div className="form-group">
                <select value={feedback.doctorId} onChange={(e) => setFeedback({...feedback, doctorId: e.target.value})} required>
                  <option value="">Select Doctor</option>
                  <option value="Dr. Sarah">Dr. Sarah</option>
                  <option value="Dr. John">Dr. John</option>
                </select>
              </div>
              <button type="submit" className="btn btn-outline" style={{ width: '100%' }}>Submit Feedback</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
