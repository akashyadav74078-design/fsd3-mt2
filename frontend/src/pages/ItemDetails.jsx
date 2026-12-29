import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import { deleteItem, getItemById, updateItem } from '../services/item.service';

const formatDateTime = (value) => {
  if (!value) return 'N/A';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'N/A';
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const formatDate = (value) => {
  if (!value) return 'N/A';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'N/A';
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
};

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const loadItem = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getItemById(id);
      setItem(data);
    } catch (err) {
      setError(err.message || 'Could not load item details.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadItem();
  }, [loadItem]);

  const handleStatusChange = async (newStatus) => {
    if (!item || item.status === newStatus) return;
    setUpdating(true);
    setError('');
    setMessage('');
    try {
      const updated = await updateItem(item._id, { status: newStatus });
      setItem(updated);
      setMessage(`Status updated to ${updated.status}.`);
    } catch (err) {
      setError(err.message || 'Failed to update status.');
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!item) return;
    const confirmed = window.confirm(
      `Delete the report for "${item.itemName}" permanently?`
    );
    if (!confirmed) return;

    setDeleting(true);
    setError('');
    try {
      await deleteItem(item._id);
      navigate('/browse');
    } catch (err) {
      setError(err.message || 'Failed to delete item report.');
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <section className="page page-narrow">
        <div className="card loading-box">Loading item details...</div>
      </section>
    );
  }

  if (!item) {
    return (
      <section className="page page-narrow">
        <div className="alert alert-error">{error || 'Item report not found.'}</div>
        <Link to="/browse" className="btn btn-secondary">
          &larr; Back to Browse Items
        </Link>
      </section>
    );
  }

  return (
    <section className="page page-narrow">
      <div className="breadcrumb">
        <Link to="/browse" className="text-link">
          &larr; Back to Browse Items
        </Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      <article className="card details-card">
        <div className="details-header">
          <div>
            <div className="badge-row">
              <StatusBadge reportType={item.reportType} />
              <StatusBadge status={item.status} />
            </div>
            <h1>{item.itemName}</h1>
          </div>
          <span className="category-pill">{item.category}</span>
        </div>

        <div className="details-block">
          <h2>Description</h2>
          <p>{item.description}</p>
        </div>

        <dl className="details-grid">
          <div>
            <dt>Location</dt>
            <dd>{item.location}</dd>
          </div>
          <div>
            <dt>Report Date</dt>
            <dd>{formatDate(item.reportDate)}</dd>
          </div>
          <div>
            <dt>Student Name</dt>
            <dd>{item.studentName}</dd>
          </div>
          <div>
            <dt>Roll Number</dt>
            <dd>{item.rollNumber}</dd>
          </div>
          <div>
            <dt>Contact Email</dt>
            <dd>
              <a href={`mailto:${item.contactEmail}`} className="text-link">
                {item.contactEmail}
              </a>
            </dd>
          </div>
          <div>
            <dt>Current Status</dt>
            <dd>{item.status}</dd>
          </div>
          <div>
            <dt>Created At</dt>
            <dd>{formatDateTime(item.createdAt)}</dd>
          </div>
          <div>
            <dt>Last Updated</dt>
            <dd>{formatDateTime(item.updatedAt)}</dd>
          </div>
        </dl>

        <div className="details-actions">
          <div>
            <h3>Update Item Status</h3>
            <div className="status-buttons">
              {['Open', 'Claimed', 'Returned'].map((statusOption) => (
                <button
                  key={statusOption}
                  type="button"
                  className={
                    item.status === statusOption
                      ? 'btn btn-primary'
                      : 'btn btn-secondary'
                  }
                  disabled={updating || item.status === statusOption}
                  onClick={() => handleStatusChange(statusOption)}
                >
                  Mark as {statusOption}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="btn btn-danger"
            disabled={deleting}
            onClick={handleDelete}
          >
            {deleting ? 'Deleting...' : 'Delete Report'}
          </button>
        </div>
      </article>
    </section>
  );
}

export default ItemDetails;
