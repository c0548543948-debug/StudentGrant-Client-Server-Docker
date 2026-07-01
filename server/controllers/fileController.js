const GrantRequest = require('../models/grantRequestModel');

// שדות מסמכים מותרים - חוסם עדכון שדה שרירותי בתוך documents
const ALLOWED_DOCUMENT_FIELDS = [
    'studentIdCopy',
    'fatherIdCopy',
    'motherIdCopy',
    'studyCertificate',
    'bankAccountCertificate'
];

const uploadDocument = async (req, res) => {
    const file = req.file;
    const { requestId } = req.body;
    const fieldName = req.params.fieldName;

    console.log('[uploadDocument] fieldName:', fieldName, '| requestId:', requestId, '| file:', file?.filename);

    if (!file) {
        return res.status(400).json({ error: 'לא הועלה קובץ' });
    }

    if (!ALLOWED_DOCUMENT_FIELDS.includes(fieldName)) {
        return res.status(400).json({ error: 'שם שדה מסמך לא חוקי' });
    }

    if (!requestId) {
        return res.status(400).json({ error: 'חסר מזהה הבקשה (requestId)' });
    }

    try {
        const update = { [`documents.${fieldName}`]: file.filename };

        const updated = await GrantRequest.findOneAndUpdate(
            { _id: requestId, student: req.userId },
            { $set: update },
            { new: true }
        );

        if (!updated) {
            console.error('[uploadDocument] לא נמצאה בקשה עם id:', requestId, 'עבור userId:', req.userId);
            return res.status(404).json({ error: 'הבקשה לא נמצאה או שאין לך הרשאה לעדכנה' });
        }

        res.status(200).json({ message: 'הקובץ הועלה בהצלחה', filename: file.filename, request: updated });
    } catch (error) {
        console.error('[uploadDocument] שגיאה:', error.message);
        res.status(500).json({ error: error.message || 'שגיאה בשמירת נתיב הקובץ' });
    }
};

module.exports = { uploadDocument };
