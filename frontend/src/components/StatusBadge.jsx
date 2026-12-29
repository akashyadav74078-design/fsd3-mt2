function StatusBadge({ status, reportType }) {
  if (reportType) {
    const typeClass =
      reportType === 'Lost' ? 'badge badge-lost' : 'badge badge-found';
    return <span className={typeClass}>{reportType}</span>;
  }

  const normalized = (status || 'Open').toLowerCase();
  const statusClass =
    normalized === 'returned'
      ? 'badge badge-returned'
      : normalized === 'claimed'
      ? 'badge badge-claimed'
      : 'badge badge-open';

  return <span className={statusClass}>{status || 'Open'}</span>;
}

export default StatusBadge;
