import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../api/apiClient';
import { STEPS, EMPTY_FORM_DATA, buildFormDataFromDraft } from './wizardSteps';
import Stepper from './Stepper';
import PersonalForm from './PersonalForm';
import FamilyForm from './FamilyForm';
import CourseForm from './CourseForm';
import BankForm from './BankForm';
import DocumentsForm from './DocumentsForm';
import ReviewForm from './ReviewForm';
import Spinner from '../../components/Spinner';
import Alert from '../../components/Alert';

export default function SendRequest() {
  const { isLoggedIn, user } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM_DATA);
  const [draftId, setDraftId] = useState(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [maxReachedIndex, setMaxReachedIndex] = useState(0);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [infoMessage, setInfoMessage] = useState('');
  const [missingFields, setMissingFields] = useState([]);

  useEffect(() => {
    if (!isLoggedIn) {
      setLoading(false);
      return;
    }

    let isMounted = true;
    Promise.all([api.getMe(), api.getMyDraft()])
      .then(([me, draft]) => {
        if (!isMounted) return;
        setProfile(me);
        if (draft) {
          setFormData(buildFormDataFromDraft(draft));
          setDraftId(draft._id);
          setMaxReachedIndex(STEPS.length - 1); // יש טיוטה קיימת - אפשר לנווט בחופשיות
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => isMounted && setLoading(false));

    return () => {
      isMounted = false;
    };
  }, [isLoggedIn]);

  const currentStep = STEPS[currentStepIndex];
  const isReviewStep = currentStep.key === 'review';
  const isDocumentsStep = currentStep.key === 'documents';

  const updateSection = (sectionKey, sectionValue) => {
    setFormData((prev) => ({ ...prev, [sectionKey]: sectionValue }));
  };

  const goToStep = (index) => {
    setError('');
    setCurrentStepIndex(index);
  };

  const advanceStep = () => {
    const next = Math.min(currentStepIndex + 1, STEPS.length - 1);
    setCurrentStepIndex(next);
    setMaxReachedIndex((prev) => Math.max(prev, next));
  };

  const handleNextSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!isLoggedIn) {
      // מצב צפייה (אורח) - מנווטים בלי לשמור
      advanceStep();
      return;
    }

    if (isDocumentsStep) {
      advanceStep();
      return;
    }

    setSaving(true);
    try {
      const result = await api.saveDraft({ [currentStep.key]: formData[currentStep.key] });
      if (result.request?._id) setDraftId(result.request._id);
      advanceStep();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleBack = () => {
    setError('');
    setCurrentStepIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleExplicitSaveDraft = async () => {
    setError('');
    setSaving(true);
    try {
      const { documents, ...rest } = formData;
      const result = await api.saveDraft(rest);
      if (result.request?._id) setDraftId(result.request._id);
      setInfoMessage('הטיוטה נשמרה בהצלחה');
      setTimeout(() => setInfoMessage(''), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDocumentUploaded = (key, filename) => {
    setFormData((prev) => ({ ...prev, documents: { ...prev.documents, [key]: filename } }));
  };

  const handleSubmit = async () => {
    setError('');
    setMissingFields([]);
    setSubmitting(true);
    try {
      await api.submitRequest(formData);
      navigate('/status', { replace: true });
    } catch (err) {
      setError(err.message);
      if (err.data?.missingFields) setMissingFields(err.data.missingFields);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>הגשת בקשה למענק</h1>
        <p>מלא/י את הפרטים בכל השלבים. ניתן לשמור טיוטה ולחזור בכל שלב.</p>
      </div>

      {!isLoggedIn && (
        <Alert type="info">
          את/ה צופה בטופס הבקשה ללא התחברות. כדי לשמור טיוטה ולהגיש בקשה בפועל יש{' '}
          <a href="/login">להתחבר</a> או <a href="/register">להירשם</a>.
        </Alert>
      )}

      <Alert type="error">{error}</Alert>
      <Alert type="success">{infoMessage}</Alert>

      <Stepper steps={STEPS} currentIndex={currentStepIndex} maxReachedIndex={maxReachedIndex} onStepClick={goToStep} />

      <div className="card">
        {isReviewStep ? (
          <ReviewForm
            formData={formData}
            profile={profile || user}
            onSubmit={handleSubmit}
            onCancel={() => navigate('/')}
            submitting={submitting}
            missingFields={missingFields}
          />
        ) : (
          <form onSubmit={handleNextSubmit}>
            {currentStep.key === 'personalInfo' && (
              <PersonalForm
                value={formData.personalInfo}
                onChange={(v) => updateSection('personalInfo', v)}
                profile={profile || user}
                disabled={!isLoggedIn}
              />
            )}
            {currentStep.key === 'familyInfo' && (
              <FamilyForm value={formData.familyInfo} onChange={(v) => updateSection('familyInfo', v)} disabled={!isLoggedIn} />
            )}
            {currentStep.key === 'studyInfo' && (
              <CourseForm value={formData.studyInfo} onChange={(v) => updateSection('studyInfo', v)} disabled={!isLoggedIn} />
            )}
            {currentStep.key === 'bankDetails' && (
              <BankForm value={formData.bankDetails} onChange={(v) => updateSection('bankDetails', v)} disabled={!isLoggedIn} />
            )}
            {isDocumentsStep && (
              <DocumentsForm documents={formData.documents} draftId={draftId} onUploaded={handleDocumentUploaded} disabled={!isLoggedIn} />
            )}

            <div className="btn-row btn-row--split">
              <div style={{ display: 'flex', gap: 12 }}>
                <button type="button" className="btn btn-outline" onClick={handleBack} disabled={currentStepIndex === 0}>
                  הקודם
                </button>
                {isLoggedIn && (
                  <button type="button" className="btn btn-outline" onClick={handleExplicitSaveDraft} disabled={saving}>
                    שמירת טיוטה
                  </button>
                )}
              </div>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'שומר/ת...' : 'הבא'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
