import { useCallback, useEffect, useState } from 'react';
import ItemList from '../components/ItemList';
import { deleteItem, getItems } from '../services/item.service';

const CATEGORIES = [
  'All',
  'Electronics',
  'ID Card',
  'Books',
  'Bags',
  'Accessories',
  'Other',
];

function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [reportType, setReportType] = useState('All');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getItems({ search, reportType, category });
      setItems(data);
    } catch (err) {
      setError(err.message || 'Failed to load items.');
    } finally {
      setLoading(false);
    }
  }, [search, reportType, category]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchItems();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchItems]);

  const handleDelete = async (id, itemName) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the report for "${itemName}"?`
    );
    if (!confirmed) return;

    setDeletingId(id);
    setError('');
    try {
      await deleteItem(id);
      setItems((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete item report.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleResetFilters = () => {
    setSearch('');
    setReportType('All');
    setCategory('All');
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Browse Reported Items</h1>
          <p className="subtitle">
            Search by item name and filter by report type or category.
          </p>
        </div>
        <span className="results-count">
          {items.length} {items.length === 1 ? 'report' : 'reports'}
        </span>
      </div>

      <div className="card filters-bar">
        <div className="filter-group filter-search">
          <label htmlFor="search-input">Search by Name</label>
          <input
            id="search-input"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search wallets, calculators, ID cards..."
          />
        </div>

        <div className="filter-group">
          <label htmlFor="type-filter">Report Type</label>
          <select
            id="type-filter"
            value={reportType}
            onChange={(event) => setReportType(event.target.value)}
          >
            <option value="All">All Types</option>
            <option value="Lost">Lost</option>
            <option value="Found">Found</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="category-filter">Category</label>
          <select
            id="category-filter"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          className="btn btn-secondary filter-reset"
          onClick={handleResetFilters}
        >
          Reset
        </button>
      </div>

      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
          <button type="button" className="btn-link" onClick={fetchItems}>
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="card loading-box">Loading item reports...</div>
      ) : (
        <ItemList items={items} onDelete={handleDelete} deletingId={deletingId} />
      )}
    </section>
  );
}

export default BrowseItems;
