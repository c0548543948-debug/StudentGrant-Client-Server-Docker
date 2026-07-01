import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, fileUrl } from '../api/apiClient';
import { MAJORS, DOCUMENT_FIELDS } from '../constants/options';
import StatusBadge from '../components/StatusBadge';
import Spinner from '../components/Spinner';
import Alert from '../components/Alert';

const STATUS_MESSAGES = {
  pending: 'הבקשה שלך התקבלה ונמצאת בבדיקה. נעדכן אותך כשהסטטוס ישתנה.',
  approved: 'מזל טוב! הבקשה שלך אושרה.',
  rejected: 'לצערנו הבקשה שלך נדחתה. ניתן לפנות למשרד המענקים לפרטים נוספים.'
};

export default function ViewStatus() {
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getMyStatus()
      .then(setRequest)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>סטטוס הבקשה שלי</h1>
        <p>הסטטוס העדכני של הבקשה האחרונה שהגשת למענק</p>
      </div>

      <Alert type="error">{error}</Alert>

      {!request && !error && (
        <div className="card">
          <div className="empty-state">
            <p>עדיין לא הגשת בקשה למענק.</p>
            <Link to="/request/new" className="btn btn-primary">
              הגשת בקשה חדשה
            </Link>
          </div>
        </div>
      )}

      {request && (
        <div className="card">
          <div className="section-title">בקשה מספר {request._id?.slice(-6).toUpperCase()}</div>
          <div className="detail-row">
            <span>סטטוס</span>
            <span>
              <StatusBadge status={request.status} />
            </span>
          </div>
          <div className="detail-row">
            <span>מגמת לימודים</span>
            <span>{MAJORS.find((m) => m.value === request.studyInfo?.major)?.label || '—'}</span>
          </div>
          <div className="detail-row">
            <span>מוסד לימודים</span>
            <span>{request.studyInfo?.institutionName || '—'}</span>
          </div>
          <div className="detail-row">
            <span>תאריך הגשה</span>
            <span>
              {request.submittedAt
                ? new Date(request.submittedAt).toLocaleDateString('he-IL')
                : new Date(request.createdAt).toLocaleDateString('he-IL')}
            </span>
          </div>

          <div className="section-title" style={{ marginTop: 20 }}>מסמכים מצורפים</div>
          <div className="document-list" style={{ marginBottom: 16 }}>
            {DOCUMENT_FIELDS.map((d) => (
              <div className="document-row" key={d.key}>
                <span>{d.label}</span>
                {request.documents?.[d.key] ? (
                  <a href={fileUrl(request.documents[d.key])} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                    צפייה בקובץ
                  </a>
                ) : (
                  <span className="doc-status-missing">לא הועלה</span>
                )}
              </div>
            ))}
          </div>

          <div style={{ marginTop: 20 }}>
            <Alert type={request.status === 'rejected' ? 'error' : 'info'}>
              {STATUS_MESSAGES[request.status]}
            </Alert>
          </div>
        </div>
      )}
    </div>
  );
}
