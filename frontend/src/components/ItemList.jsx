import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

const formatDate = (value) => {
  if (!value) return 'N/A';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'N/A';
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

function ItemList({ items, onDelete, deletingId }) {
  if (!items || items.length === 0) {
    return (
      <div className="empty-state card">
        <h3>No item reports found</h3>
        <p>Try adjusting your search or filters, or submit a new lost/found report.</p>
        <Link to="/report" className="btn btn-primary">
          Report an Item
        </Link>
      </div>
    );
  }

  return (
    <div className="items-grid">
      {items.map((item) => (
        <article key={item._id} className="item-card card">
          <div className="item-card-top">
            <StatusBadge reportType={item.reportType} />
            <StatusBadge status={item.status} />
          </div>

          <h3 className="item-card-title">{item.itemName}</h3>
          <p className="item-card-desc">
            {item.description.length > 110
              ? `${item.description.slice(0, 110)}...`
              : item.description}
          </p>

          <dl className="item-meta">
            <div>
              <dt>Category</dt>
              <dd>{item.category}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{item.location}</dd>
            </div>
            <div>
              <dt>Date</dt>
              <dd>{formatDate(item.reportDate)}</dd>
            </div>
            <div>
              <dt>Reported By</dt>
              <dd>{item.studentName}</dd>
            </div>
          </dl>

          <div className="item-card-actions">
            <Link to={`/items/${item._id}`} className="btn btn-secondary">
              View Details
            </Link>
            {onDelete && (
              <button
                type="button"
                className="btn btn-danger-outline"
                disabled={deletingId === item._id}
                onClick={() => onDelete(item._id, item.itemName)}
              >
                {deletingId === item._id ? 'Deleting...' : 'Delete'}
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

export default ItemList;
