import { BANKS } from '../../constants/options';

export default function BankForm({ value, onChange, disabled }) {
  const update = (field, val) => onChange({ ...value, [field]: val });

  const handleBankChange = (code) => {
    const bank = BANKS.find((b) => b.code === code);
    onChange({ ...value, bankNumber: code, bankName: bank?.name || '' });
  };

  return (
    <div className="form-grid">
      <div className="form-field">
        <label htmlFor="accountOwnerId">
          תעודת זהות של בעל/ת החשבון<span className="required-mark">*</span>
        </label>
        <input
          id="accountOwnerId"
          required
          disabled={disabled}
          value={value.accountOwnerId || ''}
          onChange={(e) => update('accountOwnerId', e.target.value)}
        />
        <span className="field-hint">לרוב זהה לתעודת הזהות של הסטודנט/ית, אלא אם החשבון על שם הורה</span>
      </div>
      <div className="form-field">
        <label htmlFor="bankNumber">
          בנק<span className="required-mark">*</span>
        </label>
        <select id="bankNumber" required disabled={disabled} value={value.bankNumber || ''} onChange={(e) => handleBankChange(e.target.value)}>
          <option value="" disabled>
            בחר/י בנק...
          </option>
          {BANKS.map((b) => (
            <option key={b.code} value={b.code}>
              {b.name} ({b.code})
            </option>
          ))}
        </select>
      </div>
      <div className="form-field">
        <label htmlFor="branchNumber">
          מספר סניף<span className="required-mark">*</span>
        </label>
        <input
          id="branchNumber"
          required
          disabled={disabled}
          value={value.branchNumber || ''}
          onChange={(e) => update('branchNumber', e.target.value)}
        />
      </div>
      <div className="form-field">
        <label htmlFor="accountNumber">
          מספר חשבון<span className="required-mark">*</span>
        </label>
        <input
          id="accountNumber"
          required
          disabled={disabled}
          value={value.accountNumber || ''}
          onChange={(e) => update('accountNumber', e.target.value)}
        />
      </div>
    </div>
  );
}
