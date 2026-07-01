import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Alert from '../components/Alert';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ id: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const user = await login(form.id.trim(), form.password);
      const redirectTo = location.state?.from || (user.isAdmin ? '/admin/requests' : '/');
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <div className="card auth-card">
        <h2>התחברות</h2>
        <Alert type="error">{error}</Alert>
        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="id">תעודת זהות</label>
            <input
              id="id"
              name="id"
              value={form.id}
              onChange={handleChange}
              required
              autoComplete="username"
            />
          </div>
          <div className="form-field">
            <label htmlFor="password">סיסמה</label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={submitting} style={{ width: '100%' }}>
            {submitting ? 'מתחבר/ת...' : 'התחברות'}
          </button>
        </form>
        <p className="auth-switch">
          אין לך חשבון? <Link to="/register">צור אותו עכשיו...</Link>
        </p>
      </div>
    </div>
  );
}
