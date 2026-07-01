import { STATUS_LABELS, STATUS_COLORS } from '../constants/options';

export default function StatusBadge({ status }) {
  if (!status) return null;
  return <span className={`status-badge ${STATUS_COLORS[status] || ''}`}>{STATUS_LABELS[status] || status}</span>;
}
