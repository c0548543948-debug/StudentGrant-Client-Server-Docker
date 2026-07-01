import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Nav() {
  const { user, isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="navbar-brand-icon" aria-hidden="true">🎓</span>
          StudeGrant
        </Link>

        <div className="navbar-links">
          {isLoggedIn ? (
            <>
              {!user?.isAdmin && <Link to="/request/new">הגשת בקשה</Link>}
              {!user?.isAdmin && <Link to="/status">סטטוס הבקשה שלי</Link>}
              {user?.isAdmin && <Link to="/admin/requests">ניהול בקשות</Link>}
              <span className="navbar-user">שלום, {user?.firstName}</span>
              <button onClick={handleLogout}>התנתקות</button>
            </>
          ) : (
            <>
              <Link to="/request/new">צפייה בטופס הבקשה</Link>
              <Link to="/login">התחברות</Link>
              <Link to="/register" className="navbar-cta">
                הרשמה
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
