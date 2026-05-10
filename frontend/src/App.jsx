import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import AdminDashboard from './pages/AdminDashboard';
import LabTechDashboard from './pages/LabTechDashboard';
import PharmacistDashboard from './pages/PharmacistDashboard';
import AIChatbot from './components/AIChatbot';
import { AuthContext } from './context/AuthContext';

const PrivateRoute = ({ children, allowedRoles }) => {
  const { user, loading } = React.useContext(AuthContext);

  if (loading) return <div>Loading...</div>;

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" />;
  }

  return children;
};

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            <Route path="/patient-dashboard" element={
              <PrivateRoute allowedRoles={['patient', 'super_admin', 'hospital_admin']}>
                <PatientDashboard />
              </PrivateRoute>
            } />
            
            <Route path="/doctor-dashboard" element={
              <PrivateRoute allowedRoles={['doctor', 'super_admin', 'hospital_admin']}>
                <DoctorDashboard />
              </PrivateRoute>
            } />
            
            <Route path="/admin-dashboard" element={
              <PrivateRoute allowedRoles={['super_admin', 'hospital_admin']}>
                <AdminDashboard />
              </PrivateRoute>
            } />

            <Route path="/lab-dashboard" element={
              <PrivateRoute allowedRoles={['lab_tech', 'super_admin', 'hospital_admin']}>
                <LabTechDashboard />
              </PrivateRoute>
            } />

            <Route path="/pharmacy-dashboard" element={
              <PrivateRoute allowedRoles={['pharmacist', 'super_admin', 'hospital_admin']}>
                <PharmacistDashboard />
              </PrivateRoute>
            } />
          </Routes>
        </main>
        <AIChatbot />
        <Footer />
      </div>
    </Router>
  );
}

export default App;
