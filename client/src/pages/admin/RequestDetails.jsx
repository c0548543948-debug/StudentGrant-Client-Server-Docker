import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api, fileUrl } from '../../api/apiClient';
import { MAJORS, BANKS, DOCUMENT_FIELDS } from '../../constants/options';
import StatusBadge from '../../components/StatusBadge';
import Spinner from '../../components/Spinner';
import Alert from '../../components/Alert';

export default function RequestDetails() {
  const { requestId } = useParams();
  const navigate = useNavigate();

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState(false);

  const loadRequest = () => {
    setLoading(true);
    api
      .getRequestDetails(requestId)
      .then(setRequest)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadRequest();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestId]);

  const handleDecision = async (status) => {
    const confirmText = status === 'approved' ? 'לאשר את הבקשה?' : 'לדחות את הבקשה?';
    if (!window.confirm(confirmText)) return;

    setUpdating(true);
    setError('');
    try {
      await api.updateRequestStatus(requestId, status);
      loadRequest();
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <Spinner />;
  if (error && !request) {
    return (
      <div className="page-container">
        <Alert type="error">{error}</Alert>
        <Link to="/admin/requests">חזרה לרשימת הבקשות</Link>
      </div>
    );
  }
  if (!request) return null;

  const { personalInfo, familyInfo, studyInfo, bankDetails, documents, student } = request;
  const major = MAJORS.find((m) => m.value === studyInfo?.major)?.label || studyInfo?.major || '—';
  const bank = BANKS.find((b) => b.code === bankDetails?.bankNumber)?.name || bankDetails?.bankName || '—';

  return (
    <div className="page-container">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1>
            בקשת מענק - {student?.firstName} {student?.lastName}
          </h1>
          <p>מ.ז {student?.id}</p>
        </div>
        <StatusBadge status={request.status} />
      </div>

      <Alert type="error">{error}</Alert>

      <div className="card">
        <div className="section-title">פרטים אישיים</div>
        <div className="detail-grid" style={{ marginBottom: 20 }}>
          <Row label="עיר מגורים" value={personalInfo?.city} />
          <Row label="כתובת" value={personalInfo?.address} />
          <Row label="מיקוד" value={personalInfo?.zipCode} />
          <Row label="טלפון נייד" value={personalInfo?.mobilePhone} />
          <Row label="טלפון נייח" value={personalInfo?.homePhone} />
          <Row label="תאריך לידה" value={personalInfo?.dateOfBirth?.slice(0, 10)} />
        </div>

        <div className="section-title">פרטי משפחה</div>
        <div className="detail-grid" style={{ marginBottom: 20 }}>
          <Row label="אב" value={joinName(familyInfo?.father)} />
          <Row label="ת.ז האב" value={familyInfo?.father?.id} />
          <Row label="אם" value={joinName(familyInfo?.mother)} />
          <Row label="ת.ז האם" value={familyInfo?.mother?.id} />
          <Row label="אחים מתחת לגיל 18" value={familyInfo?.siblingsUnder18} />
          <Row label="אחים מעל גיל 21 עם ילדים" value={familyInfo?.siblingsOver21WithChildren} />
        </div>

        <div className="section-title">פרטי לימודים</div>
        <div className="detail-grid" style={{ marginBottom: 20 }}>
          <Row label="מגמה" value={major} />
          <Row label="מוסד לימודים" value={studyInfo?.institutionName} />
          <Row label="שנות לימוד" value={studyInfo?.yearsOfStudy} />
          <Row label="שכר לימוד שנתי" value={studyInfo?.annualTuition ? `₪${studyInfo.annualTuition}` : '—'} />
        </div>

        <div className="section-title">פרטי בנק</div>
        <div className="detail-grid" style={{ marginBottom: 20 }}>
          <Row label="ת.ז בעל החשבון" value={bankDetails?.accountOwnerId} />
          <Row label="בנק" value={bank} />
          <Row label="מספר סניף" value={bankDetails?.branchNumber} />
          <Row label="מספר חשבון" value={bankDetails?.accountNumber} />
        </div>

        <div className="section-title">מסמכים מצורפים</div>
        <div className="document-list" style={{ marginBottom: 24 }}>
          {DOCUMENT_FIELDS.map((d) => (
            <div className="document-row" key={d.key}>
              <span>{d.label}</span>
              {documents?.[d.key] ? (
                <a href={fileUrl(documents[d.key])} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                  צפייה בקובץ
                </a>
              ) : (
                <span className="doc-status-missing">לא הועלה</span>
              )}
            </div>
          ))}
        </div>

        {request.status === 'pending' && (
          <div className="btn-row">
            <button className="btn btn-accent" disabled={updating} onClick={() => handleDecision('approved')}>
              אישור הבקשה
            </button>
            <button className="btn btn-danger" disabled={updating} onClick={() => handleDecision('rejected')}>
              דחיית הבקשה
            </button>
          </div>
        )}
      </div>

      <div style={{ marginTop: 16 }}>
        <button className="btn btn-outline" onClick={() => navigate('/admin/requests')}>
          חזרה לרשימת הבקשות
        </button>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="detail-row">
      <span>{label}</span>
      <span>{value || '—'}</span>
    </div>
  );
}

function joinName(person) {
  if (!person) return '—';
  return `${person.firstName || ''} ${person.lastName || ''}`.trim() || '—';
}
