import { useState } from 'react';
import { MAJORS, BANKS, DOCUMENT_FIELDS } from '../../constants/options';

export default function ReviewForm({ formData, profile, onSubmit, onCancel, submitting, missingFields }) {
  const [confirmed, setConfirmed] = useState(false);
  const { personalInfo, familyInfo, studyInfo, bankDetails, documents } = formData;
  const major = MAJORS.find((m) => m.value === studyInfo.major)?.label || studyInfo.major || '—';
  const bank = BANKS.find((b) => b.code === bankDetails.bankNumber)?.name || bankDetails.bankName || '—';

  return (
    <div>
      {missingFields?.length > 0 && (
        <div className="alert alert-error">
          לפני שליחה יש להשלים את השדות הבאים: {missingFields.join(', ')}
        </div>
      )}

      <div className="section-title">פרטים אישיים</div>
      <div className="detail-grid" style={{ marginBottom: 20 }}>
        <Row label="תעודת זהות" value={profile?.id} />
        <Row label="שם מלא" value={`${profile?.firstName || ''} ${profile?.lastName || ''}`} />
        <Row label="עיר מגורים" value={personalInfo.city} />
        <Row label="כתובת" value={personalInfo.address} />
        <Row label="טלפון נייד" value={personalInfo.mobilePhone} />
        <Row label="תאריך לידה" value={personalInfo.dateOfBirth?.slice(0, 10)} />
      </div>

      <div className="section-title">פרטי משפחה</div>
      <div className="detail-grid" style={{ marginBottom: 20 }}>
        <Row label="אב" value={`${familyInfo.father?.firstName || ''} ${familyInfo.father?.lastName || ''}`} />
        <Row label="אם" value={`${familyInfo.mother?.firstName || ''} ${familyInfo.mother?.lastName || ''}`} />
        <Row label="אחים מתחת לגיל 18" value={familyInfo.siblingsUnder18} />
        <Row label="אחים מעל גיל 21 עם ילדים" value={familyInfo.siblingsOver21WithChildren} />
      </div>

      <div className="section-title">פרטי לימודים</div>
      <div className="detail-grid" style={{ marginBottom: 20 }}>
        <Row label="מגמה" value={major} />
        <Row label="מוסד לימודים" value={studyInfo.institutionName} />
        <Row label="שנות לימוד" value={studyInfo.yearsOfStudy} />
        <Row label="שכר לימוד שנתי" value={studyInfo.annualTuition ? `₪${studyInfo.annualTuition}` : '—'} />
      </div>

      <div className="section-title">פרטי בנק</div>
      <div className="detail-grid" style={{ marginBottom: 20 }}>
        <Row label="בנק" value={bank} />
        <Row label="מספר סניף" value={bankDetails.branchNumber} />
        <Row label="מספר חשבון" value={bankDetails.accountNumber} />
      </div>

      <div className="section-title">מסמכים</div>
      <div className="detail-grid" style={{ marginBottom: 20 }}>
        {DOCUMENT_FIELDS.map((d) => (
          <Row key={d.key} label={d.label} value={documents?.[d.key] ? '✓ הועלה' : 'לא הועלה'} />
        ))}
      </div>

      <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 24 }}>
        <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} />
        מאשר/ת כי הפרטים שמסרתי נכונים ומדויקים
      </label>

      <div className="btn-row btn-row--split">
        <button type="button" className="btn btn-outline" onClick={onCancel} disabled={submitting}>
          ביטול
        </button>
        <button type="button" className="btn btn-accent" disabled={!confirmed || submitting} onClick={onSubmit}>
          {submitting ? 'שולח/ת בקשה...' : 'שליחת הבקשה'}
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
