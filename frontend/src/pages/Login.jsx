import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Eye, EyeOff, ShieldCheck } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [requires2FA, setRequires2FA] = useState(false);
  const [userId, setUserId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [devOtp, setDevOtp] = useState(''); // Only for development/demo
  
  const { login, verifyOTP } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    const result = await login(email, password);
    if (result.success) {
      if (result.requires2FA) {
        setRequires2FA(true);
        setUserId(result.userId);
        if (result.devOtp) setDevOtp(result.devOtp);
      } else {
        redirectUser();
      }
    } else {
      setError(result.message);
    }
    setLoading(false);
  };

  const handleOTPSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await verifyOTP(userId, otp);
    if (result.success) {
      redirectUser();
    } else {
      setError(result.message);
    }
    setLoading(false);
  };

  const redirectUser = () => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    const role = userInfo.role;
    
    if (role === 'super_admin' || role === 'hospital_admin') navigate('/admin-dashboard');
    else if (role === 'doctor') navigate('/doctor-dashboard');
    else if (role === 'lab_tech') navigate('/lab-dashboard');
    else if (role === 'pharmacist') navigate('/pharmacy-dashboard');
    else if (role === 'patient') navigate('/patient-dashboard');
    else navigate('/'); // Fallback
  };

  return (
    <div className="auth-container">
      <div className="card auth-card">
        {!requires2FA ? (
          <>
            <h2 className="auth-title">Welcome Back</h2>
            {error && <div className="badge badge-danger" style={{ display: 'block', marginBottom: '15px', padding: '10px' }}>{error}</div>}
            
            <form onSubmit={handleLoginSubmit}>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type={showPassword ? "text" : "password"} 
                    id="password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required 
                    style={{ paddingRight: '40px' }}
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-light)', display: 'flex', alignItems: 'center' }}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>
            
            <p className="auth-link">
              Don't have an account? <Link to="/register">Register here</Link>
            </p>
          </>
        ) : (
          <>
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <ShieldCheck size={48} color="var(--primary-color)" style={{ marginBottom: '10px' }} />
              <h2 className="auth-title">Two-Factor Authentication</h2>
              <p className="text-light">Please enter the 6-digit code sent to your email.</p>
              {devOtp && (
                <div className="badge badge-success" style={{ marginTop: '10px', display: 'inline-block' }}>
                  Demo OTP: {devOtp}
                </div>
              )}
            </div>

            {error && <div className="badge badge-danger" style={{ display: 'block', marginBottom: '15px', padding: '10px' }}>{error}</div>}

            <form onSubmit={handleOTPSubmit}>
              <div className="form-group">
                <label htmlFor="otp">Verification Code</label>
                <input 
                  type="text" 
                  id="otp" 
                  value={otp} 
                  onChange={(e) => setOtp(e.target.value)} 
                  placeholder="Enter 6-digit code"
                  maxLength="6"
                  required 
                  style={{ textAlign: 'center', fontSize: '1.5rem', letterSpacing: '5px' }}
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                {loading ? 'Verifying...' : 'Verify & Login'}
              </button>
              <button 
                type="button" 
                className="btn btn-outline" 
                style={{ width: '100%', marginTop: '10px' }} 
                onClick={() => setRequires2FA(false)}
              >
                Back to Login
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Login;
