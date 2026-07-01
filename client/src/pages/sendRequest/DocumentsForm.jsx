import { useState } from 'react';
import { DOCUMENT_FIELDS } from '../../constants/options';
import { api, fileUrl } from '../../api/apiClient';

export default function DocumentsForm({ documents, draftId, onUploaded, disabled }) {
  const [pendingFiles, setPendingFiles] = useState({});
  const [uploadingKey, setUploadingKey] = useState(null);
  const [error, setError] = useState('');

  const handleFileSelect = (key, file) => {
    setPendingFiles((prev) => ({ ...prev, [key]: file }));
  };

  const handleUpload = async (key) => {
    const file = pendingFiles[key];
    if (!file || !draftId) return;

    setError('');
    setUploadingKey(key);
    try {
      const result = await api.uploadDocument(key, file, draftId);
      onUploaded(key, result.filename);
      setPendingFiles((prev) => ({ ...prev, [key]: null }));
    } catch (err) {
      setError(err.message);
    } finally {
      setUploadingKey(null);
    }
  };

  if (!draftId) {
    return (
      <p className="field-hint">יש להשלים את השלבים הקודמים לפני העלאת מסמכים (כדי שתיווצר טיוטה לשמירת הקבצים).</p>
    );
  }

  return (
    <div>
      {error && <div className="alert alert-error">{error}</div>}
      <p className="field-hint" style={{ marginBottom: 16 }}>
        ניתן להעלות קבצי תמונה (JPG/PNG) או PDF, בגודל של עד 10MB לקובץ.
      </p>
      <div className="document-list">
        {DOCUMENT_FIELDS.map(({ key, label }) => {
          const uploadedFilename = documents?.[key];
          return (
            <div className="document-row" key={key}>
              <div>
                <div>{label}</div>
                {uploadedFilename ? (
                  <a href={fileUrl(uploadedFilename)} target="_blank" rel="noreferrer" className="field-hint">
                    הקובץ הועלה - לצפייה לחץ/י כאן
                  </a>
                ) : (
                  <span className="doc-status-missing">טרם הועלה קובץ</span>
                )}
              </div>
              {!disabled && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,application/pdf"
                    onChange={(e) => handleFileSelect(key, e.target.files?.[0])}
                    style={{ maxWidth: 180 }}
                  />
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    disabled={!pendingFiles[key] || uploadingKey === key}
                    onClick={() => handleUpload(key)}
                  >
                    {uploadingKey === key ? 'מעלה...' : 'העלאה'}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
