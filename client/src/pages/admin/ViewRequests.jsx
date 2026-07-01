import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../api/apiClient';
import { MAJORS } from '../../constants/options';
import StatusBadge from '../../components/StatusBadge';
import Spinner from '../../components/Spinner';
import Alert from '../../components/Alert';

const EMPTY_FILTERS = {
  studentId: '',
  city: '',
  minSalary: '',
  maxSalary: '',
  siblingsMin: '',
  siblingsMax: '',
  fromDate: '',
  toDate: '',
  sortBy: 'submittedAt',
  sortOrder: 'desc'
};

export default function ViewRequests() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchRequests = async (activeFilters) => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      Object.entries(activeFilters).forEach(([key, value]) => {
        if (value !== '' && value !== null && value !== undefined) params.append(key, value);
      });
      const data = await api.getAdminRequests(`?${params.toString()}`);
      setRequests(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests(EMPTY_FILTERS);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFilterChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchRequests(filters);
  };

  const handleReset = () => {
    setFilters(EMPTY_FILTERS);
    fetchRequests(EMPTY_FILTERS);
  };

  return (
    <div className="page-container page-container--wide">
      <div className="page-header">
        <h1>ניהול בקשות מענק</h1>
        <p>כל הבקשות שהוגשו (לא כולל טיוטות). אפשר לסנן, למיין, וללחוץ על שורה לצפייה בפרטים.</p>
      </div>

      <form className="card" onSubmit={handleSearch} style={{ marginBottom: 20 }}>
        <div className="filters-bar">
          <div className="form-field">
            <label htmlFor="studentId">מ.ז</label>
            <input id="studentId" name="studentId" value={filters.studentId} onChange={handleFilterChange} />
          </div>
          <div className="form-field">
            <label htmlFor="city">עיר מגורים</label>
            <input id="city" name="city" value={filters.city} onChange={handleFilterChange} />
          </div>
          <div className="form-field">
            <label htmlFor="minSalary">שכר שנתי - מ-</label>
            <input id="minSalary" name="minSalary" type="number" value={filters.minSalary} onChange={handleFilterChange} />
          </div>
          <div className="form-field">
            <label htmlFor="maxSalary">שכר שנתי - עד</label>
            <input id="maxSalary" name="maxSalary" type="number" value={filters.maxSalary} onChange={handleFilterChange} />
          </div>
          <div className="form-field">
            <label htmlFor="siblingsMin">אחים (מתחת ל-18) - מ-</label>
            <input id="siblingsMin" name="siblingsMin" type="number" value={filters.siblingsMin} onChange={handleFilterChange} />
          </div>
          <div className="form-field">
            <label htmlFor="siblingsMax">אחים (מתחת ל-18) - עד</label>
            <input id="siblingsMax" name="siblingsMax" type="number" value={filters.siblingsMax} onChange={handleFilterChange} />
          </div>
          <div className="form-field">
            <label htmlFor="fromDate">מתאריך הגשה</label>
            <input id="fromDate" name="fromDate" type="date" value={filters.fromDate} onChange={handleFilterChange} />
          </div>
          <div className="form-field">
            <label htmlFor="toDate">עד תאריך הגשה</label>
            <input id="toDate" name="toDate" type="date" value={filters.toDate} onChange={handleFilterChange} />
          </div>
          <div className="form-field">
            <label htmlFor="sortBy">מיון לפי</label>
            <select id="sortBy" name="sortBy" value={filters.sortBy} onChange={handleFilterChange}>
              <option value="submittedAt">תאריך הגשה</option>
              <option value="siblingsUnder18">מספר אחים</option>
              <option value="annualTuition">שכר שנתי</option>
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="sortOrder">כיוון מיון</label>
            <select id="sortOrder" name="sortOrder" value={filters.sortOrder} onChange={handleFilterChange}>
              <option value="desc">מהגבוה לנמוך / מהחדש לישן</option>
              <option value="asc">מהנמוך לגבוה / מהישן לחדש</option>
            </select>
          </div>
        </div>
        <div className="btn-row">
          <button type="submit" className="btn btn-primary">
            סינון
          </button>
          <button type="button" className="btn btn-outline" onClick={handleReset}>
            איפוס
          </button>
        </div>
      </form>

      <Alert type="error">{error}</Alert>

      {loading ? (
        <Spinner />
      ) : requests.length === 0 ? (
        <div className="card">
          <div className="empty-state">לא נמצאו בקשות התואמות את הסינון.</div>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>מ.ז</th>
                <th>שם משפחה</th>
                <th>שם פרטי</th>
                <th>מגמה</th>
                <th>עיר</th>
                <th>תאריך הגשה</th>
                <th>סטטוס</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr key={req._id} onClick={() => navigate(`/admin/requests/${req._id}`)}>
                  <td>{req.student?.id}</td>
                  <td>{req.student?.lastName}</td>
                  <td>{req.student?.firstName}</td>
                  <td>{MAJORS.find((m) => m.value === req.studyInfo?.major)?.label || req.studyInfo?.major || '—'}</td>
                  <td>{req.personalInfo?.city || '—'}</td>
                  <td>{req.submittedAt ? new Date(req.submittedAt).toLocaleDateString('he-IL') : '—'}</td>
                  <td>
                    <StatusBadge status={req.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
