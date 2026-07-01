export const MAJORS = [
  { value: 'ComputerScience', label: 'מדעי המחשב' },
  { value: 'Engineering', label: 'הנדסה' },
  { value: 'Medicine', label: 'רפואה' },
  { value: 'Other', label: 'אחר' }
];

export const BANKS = [
  { code: '10', name: 'בנק לאומי' },
  { code: '12', name: 'בנק הפועלים' },
  { code: '11', name: 'בנק דיסקונט' },
  { code: '20', name: 'בנק מזרחי טפחות' },
  { code: '31', name: 'הבנק הבינלאומי' },
  { code: '4', name: 'בנק יהב' },
  { code: '14', name: 'בנק אוצר החייל' },
  { code: '17', name: 'בנק מרכנתיל דיסקונט' },
  { code: '46', name: 'בנק מסד' }
];

export const STATUS_LABELS = {
  draft: 'טיוטה',
  pending: 'בהמתנה',
  approved: 'אושרה',
  rejected: 'נדחתה'
};

export const STATUS_COLORS = {
  draft: 'status-draft',
  pending: 'status-pending',
  approved: 'status-approved',
  rejected: 'status-rejected'
};

export const DOCUMENT_FIELDS = [
  { key: 'studentIdCopy', label: 'צילום ת.ז + ספח של הסטודנט/ית' },
  { key: 'fatherIdCopy', label: 'צילום ת.ז + ספח של האב' },
  { key: 'motherIdCopy', label: 'צילום ת.ז + ספח של האם' },
  { key: 'studyCertificate', label: 'אישור לימודים' },
  { key: 'bankAccountCertificate', label: 'אישור ניהול חשבון בנק' }
];
