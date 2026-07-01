export default function PersonalForm({ value, onChange, profile, disabled }) {
  const update = (field, val) => onChange({ ...value, [field]: val });

  return (
    <div>
      <p className="field-hint" style={{ marginBottom: 16 }}>
        הפרטים הבאים נשמרים בחשבונך ולא ניתנים לשינוי בטופס זה.
      </p>
      <div className="form-grid" style={{ marginBottom: 24 }}>
        <div className="form-field">
          <label>תעודת זהות</label>
          <div className="readonly-field">{profile?.id || '—'}</div>
        </div>
        <div className="form-field">
          <label>שם פרטי</label>
          <div className="readonly-field">{profile?.firstName || '—'}</div>
        </div>
        <div className="form-field">
          <label>שם משפחה</label>
          <div className="readonly-field">{profile?.lastName || '—'}</div>
        </div>
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="dateOfBirth">
            תאריך לידה<span className="required-mark">*</span>
          </label>
          <input
            id="dateOfBirth"
            type="date"
            required
            disabled={disabled}
            value={value.dateOfBirth?.slice(0, 10) || ''}
            onChange={(e) => update('dateOfBirth', e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="city">
            עיר מגורים<span className="required-mark">*</span>
          </label>
          <input
            id="city"
            required
            disabled={disabled}
            value={value.city || ''}
            onChange={(e) => update('city', e.target.value)}
          />
        </div>
        <div className="form-field form-field--full">
          <label htmlFor="address">
            כתובת<span className="required-mark">*</span>
          </label>
          <input
            id="address"
            required
            disabled={disabled}
            value={value.address || ''}
            onChange={(e) => update('address', e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="zipCode">מיקוד</label>
          <input id="zipCode" disabled={disabled} value={value.zipCode || ''} onChange={(e) => update('zipCode', e.target.value)} />
          <a href="https://www.israelpost.co.il/zipcode.nsf/findzip" target="_blank" rel="noreferrer" className="field-hint">
            לא יודע/ת את המיקוד? חיפוש באתר דואר ישראל
          </a>
        </div>
        <div className="form-field">
          <label htmlFor="mobilePhone">
            טלפון נייד<span className="required-mark">*</span>
          </label>
          <input
            id="mobilePhone"
            type="tel"
            required
            disabled={disabled}
            value={value.mobilePhone || ''}
            onChange={(e) => update('mobilePhone', e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="homePhone">טלפון נייח (אופציונאלי)</label>
          <input
            id="homePhone"
            type="tel"
            disabled={disabled}
            value={value.homePhone || ''}
            onChange={(e) => update('homePhone', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
