import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../api/apiClient';
import Spinner from '../components/Spinner';

export default function Home() {
  const { user, isLoggedIn, loading: authLoading } = useAuth();
  const [hasDraft, setHasDraft] = useState(false);
  const [checkingDraft, setCheckingDraft] = useState(false);

  useEffect(() => {
    if (!isLoggedIn) return;
    setCheckingDraft(true);
    api
      .getMyDraft()
      .then((draft) => setHasDraft(!!draft))
      .catch(() => setHasDraft(false))
      .finally(() => setCheckingDraft(false));
  }, [isLoggedIn]);

  if (authLoading) return <Spinner />;

  return (
    <div className="page-container">
      <div className="hero">
        <h1>מערכת מענקים לסטודנטים</h1>
        <p>
          {isLoggedIn
            ? `שלום ${user?.firstName}, כאן אפשר להגיש בקשה למענק, לעקוב אחרי הסטטוס שלה, ולנהל את כל הפרטים במקום אחד.`
            : 'הגישו בקשה למענק כספי לסטודנטים בקלות, ועקבו אחרי הסטטוס שלה בכל שלב. יש להירשם או להתחבר כדי להגיש בקשה.'}
        </p>
      </div>

      <div className="action-grid">
        {isLoggedIn ? (
          <>
            {!user?.isAdmin && (
              <Link to="/request/new" className="action-card">
                <h3>{checkingDraft ? 'בדיקת טיוטה...' : hasDraft ? '📝 המשך טיוטה קיימת' : '📝 הגשת בקשה חדשה'}</h3>
                <p>
                  {hasDraft
                    ? 'יש לך טיוטה שנשמרה. אפשר להמשיך מהנקודה בה הפסקת.'
                    : 'מלא/י טופס רב-שלבי ושלח/י בקשה למענק.'}
                </p>
              </Link>
            )}
            {!user?.isAdmin && (
              <Link to="/status" className="action-card">
                <h3>📊 סטטוס הבקשה שלי</h3>
                <p>בדוק/בדקי את הסטטוס העדכני של הבקשה האחרונה שהגשת.</p>
              </Link>
            )}
            {user?.isAdmin && (
              <Link to="/admin/requests" className="action-card">
                <h3>🗂️ ניהול בקשות</h3>
                <p>צפייה בכל הבקשות שהוגשו, סינון, מיון, אישור ודחייה.</p>
              </Link>
            )}
          </>
        ) : (
          <>
            <Link to="/register" className="action-card">
              <h3>✍️ הרשמה</h3>
              <p>אין לך חשבון? צור אותו עכשיו ותתחיל/י להגיש בקשה למענק.</p>
            </Link>
            <Link to="/login" className="action-card">
              <h3>🔑 התחברות</h3>
              <p>יש לך כבר חשבון? התחבר/י כדי להגיש בקשה ולעקוב אחרי הסטטוס.</p>
            </Link>
            <Link to="/request/new" className="action-card">
              <h3>👁️ צפייה בטופס הבקשה</h3>
              <p>אפשר לצפות בטופס מראש, אך הגשה בפועל מחייבת התחברות.</p>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
