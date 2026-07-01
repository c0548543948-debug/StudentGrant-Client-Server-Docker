const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const SERVER_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:5000';

const getToken = () => localStorage.getItem('token');

/**
 * קריאת API רגילה (JSON). זורקת שגיאה עם ההודעה שהשרת החזיר, אם יש כשל.
 */
async function request(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' };

  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    // תגובה ללא גוף JSON (נדיר, בעיקר בשגיאות רשת)
  }

  if (!response.ok) {
    const message = data?.message || data?.error || 'אירעה שגיאה, נסה/י שוב';
    const error = new Error(message);
    error.data = data;
    throw error;
  }

  return data;
}

/**
 * העלאת קובץ - multipart/form-data, ללא Content-Type ידני (הדפדפן קובע boundary בעצמו).
 */
async function uploadFile(path, file, extraFields = {}) {
  const token = getToken();
  const formData = new FormData();
  formData.append('file', file);
  Object.entries(extraFields).forEach(([key, value]) => formData.append(key, value));

  const response = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    body: formData
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.error || data?.message || 'העלאת הקובץ נכשלה');
  }

  return data;
}

export const api = {
  // אימות
  register: (payload) => request('/users/register', { method: 'POST', body: payload, auth: false }),
  login: (payload) => request('/users/login', { method: 'POST', body: payload, auth: false }),
  logout: () => request('/users/logout', { method: 'POST', auth: false }),
  getMe: () => request('/users/me'),

  // בקשות - סטודנט
  getMyDraft: () => request('/requests/draft/me'),
  saveDraft: (payload) => request('/requests/draft', { method: 'POST', body: payload }),
  submitRequest: (payload) => request('/requests/submit', { method: 'POST', body: payload }),
  getMyStatus: () => request('/requests/status/me'),
  getHistory: (userId) => request(`/requests/history/${userId}`),
  uploadDocument: (fieldName, file, requestId) =>
    uploadFile(`/requests/upload/${fieldName}`, file, { requestId }),

  // פרטי בקשה (סטודנט בעל הבקשה / מנהל)
  getRequestDetails: (requestId) => request(`/requests/details/${requestId}`),

  // מנהל
  getAdminRequests: (queryString) => request(`/requests/admin/requests${queryString}`),
  updateRequestStatus: (requestId, status) =>
    request('/requests/admin/status', { method: 'PATCH', body: { requestId, status } })
};

export const fileUrl = (filename) => (filename ? `${SERVER_URL}/uploads/${filename}` : null);
