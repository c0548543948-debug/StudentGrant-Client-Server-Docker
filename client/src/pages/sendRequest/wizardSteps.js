export const STEPS = [
  { key: 'personalInfo', label: 'פרטים אישיים' },
  { key: 'familyInfo', label: 'פרטי משפחה' },
  { key: 'studyInfo', label: 'פרטי לימודים' },
  { key: 'bankDetails', label: 'פרטי בנק' },
  { key: 'documents', label: 'מסמכים' },
  { key: 'review', label: 'אישור ושליחה' }
];

export const EMPTY_FORM_DATA = {
  personalInfo: { dateOfBirth: '', city: '', address: '', zipCode: '', mobilePhone: '', homePhone: '' },
  familyInfo: {
    father: { id: '', firstName: '', lastName: '' },
    mother: { id: '', firstName: '', lastName: '' },
    siblingsUnder18: 0,
    siblingsOver21WithChildren: 0
  },
  studyInfo: { major: '', institutionName: '', yearsOfStudy: '', annualTuition: '' },
  bankDetails: { accountOwnerId: '', bankName: '', bankNumber: '', branchNumber: '', accountNumber: '' },
  documents: {}
};

/**
 * ממזג טיוטה שהתקבלה מהשרת עם השלד הריק, כדי שלכל שדה יהיה ערך מוגדר
 * (ולא undefined, שגורם לאזהרות "controlled input" בריאקט).
 */
export function buildFormDataFromDraft(draft) {
  if (!draft) return EMPTY_FORM_DATA;

  return {
    personalInfo: { ...EMPTY_FORM_DATA.personalInfo, ...draft.personalInfo },
    familyInfo: {
      ...EMPTY_FORM_DATA.familyInfo,
      ...draft.familyInfo,
      father: { ...EMPTY_FORM_DATA.familyInfo.father, ...draft.familyInfo?.father },
      mother: { ...EMPTY_FORM_DATA.familyInfo.mother, ...draft.familyInfo?.mother }
    },
    studyInfo: { ...EMPTY_FORM_DATA.studyInfo, ...draft.studyInfo },
    bankDetails: { ...EMPTY_FORM_DATA.bankDetails, ...draft.bankDetails },
    documents: { ...draft.documents }
  };
}
