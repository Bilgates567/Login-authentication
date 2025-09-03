import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import API from '../api';

export default function Login() {
  const [data, setData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data: res } = await API.post('/api/auth', data);
      // Your server sends: { message, token, user }
      localStorage.setItem('token', res.token);
      navigate('/');
    } catch (err) {
      const msg = err?.response?.data || err?.response?.data?.message || 'Login failed';
      setError(typeof msg === 'string' ? msg : 'Login failed');
    }
  };

  // ✅ Google success
  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential);
      console.log("Google User:", decoded);

      const res = await API.post('/api/auth/google', {
        token: credentialResponse.credential,
      });

      localStorage.setItem('token', res.data.token);
      navigate('/');
    } catch (err) {
      setError('Google login failed');
    }
  };
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-8 col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h3 className="mb-4 text-center">Login to your account</h3>

              {error && <div className="alert alert-danger">{error}</div>}

              {/* ✅ Existing Email/Password Login */}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="you@example.com"
                    value={data.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="••••••••"
                    value={data.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-success w-100">
                  Sign In
                </button>
              </form>
               {/* ✅ Google Login Button */}
              <div className="text-center mt-3">
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() => setError('Google login failed')}
                />
              </div>


              <div className="text-center mt-3">
                <span>New here? </span>
                <Link to="/signup">Create an account</Link>
              </div>
            </div>
          </div>
          <p className="text-muted text-center mt-3">fakebook</p>
        </div>
      </div>
    </div>
  );
}
