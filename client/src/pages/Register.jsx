import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Alert from '../components/Alert';

const initialForm = { id: '', firstName: '', lastName: '', email: '', password: '', confirmPassword: '' };

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) {
      setError('הסיסמאות אינן תואמות');
      return;
    }

    setSubmitting(true);
    try {
      await register({
        id: form.id.trim(),
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim() || undefined,
        password: form.password
      });
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <div className="card auth-card">
        <h2>הרשמה למערכת</h2>
        <Alert type="error">{error}</Alert>
        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="id">
              תעודת זהות<span className="required-mark">*</span>
            </label>
            <input id="id" name="id" value={form.id} onChange={handleChange} required />
          </div>
          <div className="form-field">
            <label htmlFor="firstName">
              שם פרטי<span className="required-mark">*</span>
            </label>
            <input id="firstName" name="firstName" value={form.firstName} onChange={handleChange} required />
          </div>
          <div className="form-field">
            <label htmlFor="lastName">
              שם משפחה<span className="required-mark">*</span>
            </label>
            <input id="lastName" name="lastName" value={form.lastName} onChange={handleChange} required />
          </div>
          <div className="form-field">
            <label htmlFor="email">אימייל (לא חובה)</label>
            <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
          </div>
          <div className="form-field">
            <label htmlFor="password">
              סיסמה<span className="required-mark">*</span>
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
              minLength={6}
              autoComplete="new-password"
            />
          </div>
          <div className="form-field">
            <label htmlFor="confirmPassword">
              אימות סיסמה<span className="required-mark">*</span>
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
              autoComplete="new-password"
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={submitting} style={{ width: '100%' }}>
            {submitting ? 'נרשם/ת...' : 'הרשמה'}
          </button>
        </form>
        <p className="auth-switch">
          יש לך כבר חשבון? <Link to="/login">התחבר/י</Link>
        </p>
      </div>
    </div>
  );
}
