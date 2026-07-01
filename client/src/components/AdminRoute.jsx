import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Spinner from './Spinner';

export default function AdminRoute({ children }) {
  const { user, loading, isLoggedIn } = useAuth();

  if (loading) return <Spinner />;

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  if (!user?.isAdmin) {
    return (
      <div className="page-container">
        <div className="alert alert-error">העמוד הזה מיועד למנהלי מערכת בלבד.</div>
      </div>
    );
  }

  return children;
}
