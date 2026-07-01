import { MAJORS } from '../../constants/options';

export default function CourseForm({ value, onChange, disabled }) {
  const update = (field, val) => onChange({ ...value, [field]: val });

  return (
    <div className="form-grid">
      <div className="form-field">
        <label htmlFor="major">
          מגמה<span className="required-mark">*</span>
        </label>
        <select id="major" required disabled={disabled} value={value.major || ''} onChange={(e) => update('major', e.target.value)}>
          <option value="" disabled>
            בחר/י מגמה...
          </option>
          {MAJORS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </div>
      <div className="form-field">
        <label htmlFor="institutionName">
          שם מוסד הלימודים<span className="required-mark">*</span>
        </label>
        <input
          id="institutionName"
          required
          disabled={disabled}
          value={value.institutionName || ''}
          onChange={(e) => update('institutionName', e.target.value)}
        />
      </div>
      <div className="form-field">
        <label htmlFor="yearsOfStudy">
          מספר שנות לימוד<span className="required-mark">*</span>
        </label>
        <input
          id="yearsOfStudy"
          type="number"
          min="1"
          required
          disabled={disabled}
          value={value.yearsOfStudy || ''}
          onChange={(e) => update('yearsOfStudy', Number(e.target.value))}
        />
      </div>
      <div className="form-field">
        <label htmlFor="annualTuition">
          שכר לימוד שנתי (₪)<span className="required-mark">*</span>
        </label>
        <input
          id="annualTuition"
          type="number"
          min="0"
          required
          disabled={disabled}
          value={value.annualTuition || ''}
          onChange={(e) => update('annualTuition', Number(e.target.value))}
        />
      </div>
    </div>
  );
}
