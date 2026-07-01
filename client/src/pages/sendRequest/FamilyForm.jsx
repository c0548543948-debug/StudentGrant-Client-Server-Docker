export default function FamilyForm({ value, onChange, disabled }) {
  const updateParent = (parentKey, field, val) => {
    onChange({ ...value, [parentKey]: { ...value[parentKey], [field]: val } });
  };
  const updateNumber = (field, val) => onChange({ ...value, [field]: Number(val) });

  return (
    <div>
      <h4 style={{ marginBottom: 12 }}>פרטי האב</h4>
      <div className="form-grid" style={{ marginBottom: 24 }}>
        <div className="form-field">
          <label htmlFor="fatherId">תעודת זהות</label>
          <input
            id="fatherId"
            disabled={disabled}
            value={value.father?.id || ''}
            onChange={(e) => updateParent('father', 'id', e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="fatherFirstName">שם פרטי</label>
          <input
            id="fatherFirstName"
            disabled={disabled}
            value={value.father?.firstName || ''}
            onChange={(e) => updateParent('father', 'firstName', e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="fatherLastName">שם משפחה</label>
          <input
            id="fatherLastName"
            disabled={disabled}
            value={value.father?.lastName || ''}
            onChange={(e) => updateParent('father', 'lastName', e.target.value)}
          />
        </div>
      </div>

      <h4 style={{ marginBottom: 12 }}>פרטי האם</h4>
      <div className="form-grid" style={{ marginBottom: 24 }}>
        <div className="form-field">
          <label htmlFor="motherId">תעודת זהות</label>
          <input
            id="motherId"
            disabled={disabled}
            value={value.mother?.id || ''}
            onChange={(e) => updateParent('mother', 'id', e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="motherFirstName">שם פרטי</label>
          <input
            id="motherFirstName"
            disabled={disabled}
            value={value.mother?.firstName || ''}
            onChange={(e) => updateParent('mother', 'firstName', e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="motherLastName">שם משפחה</label>
          <input
            id="motherLastName"
            disabled={disabled}
            value={value.mother?.lastName || ''}
            onChange={(e) => updateParent('mother', 'lastName', e.target.value)}
          />
        </div>
      </div>

      <h4 style={{ marginBottom: 12 }}>אחים ואחיות</h4>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="siblingsUnder18">מספר אחים מתחת לגיל 18</label>
          <input
            id="siblingsUnder18"
            type="number"
            min="0"
            disabled={disabled}
            value={value.siblingsUnder18 ?? 0}
            onChange={(e) => updateNumber('siblingsUnder18', e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="siblingsOver21WithChildren">מספר אחים מעל גיל 21 עם יותר מילד אחד</label>
          <input
            id="siblingsOver21WithChildren"
            type="number"
            min="0"
            disabled={disabled}
            value={value.siblingsOver21WithChildren ?? 0}
            onChange={(e) => updateNumber('siblingsOver21WithChildren', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
