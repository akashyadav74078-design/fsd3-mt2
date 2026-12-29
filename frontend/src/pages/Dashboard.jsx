import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../services/dashboard.service';
import { getItems } from '../services/item.service';
import StatusBadge from '../components/StatusBadge';

function Dashboard() {
  const [stats, setStats] = useState({
    totalReports: 0,
    lostItems: 0,
    foundItems: 0,
    openReports: 0,
    claimedItems: 0,
    returnedItems: 0,
  });
  const [recentItems, setRecentItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = async () => {
    setLoading(true);
    setError('');
    try {
      const [dashboardData, itemsData] = await Promise.all([
        getDashboardStats(),
        getItems(),
      ]);
      setStats(dashboardData);
      setRecentItems(itemsData.slice(0, 5));
    } catch (err) {
      setError(err.message || 'Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const statCards = [
    { label: 'Total Reports', value: stats.totalReports, tone: 'stat-total' },
    { label: 'Lost Items', value: stats.lostItems, tone: 'stat-lost' },
    { label: 'Found Items', value: stats.foundItems, tone: 'stat-found' },
    { label: 'Open Reports', value: stats.openReports, tone: 'stat-open' },
    { label: 'Returned Items', value: stats.returnedItems, tone: 'stat-returned' },
  ];

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Campus Lost &amp; Found Dashboard</h1>
          <p className="subtitle">
            Track reported campus items, browse active listings, and update item statuses.
          </p>
        </div>
        <div className="header-actions">
          <Link to="/report" className="btn btn-primary">
            + Report Item
          </Link>
          <Link to="/browse" className="btn btn-secondary">
            Browse All
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
          <button type="button" className="btn-link" onClick={loadDashboard}>
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="card loading-box">Loading dashboard statistics...</div>
      ) : (
        <>
          <div className="stats-grid">
            {statCards.map((card) => (
              <div key={card.label} className={`stat-card card ${card.tone}`}>
                <span className="stat-label">{card.label}</span>
                <strong className="stat-value">{card.value}</strong>
              </div>
            ))}
          </div>

          <div className="card recent-section">
            <div className="section-header">
              <h2>Recent Reports</h2>
              <Link to="/browse" className="text-link">
                View all items &rarr;
              </Link>
            </div>

            {recentItems.length === 0 ? (
              <p className="muted-text">
                No reports submitted yet. Start by reporting a lost or found item.
              </p>
            ) : (
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Item Name</th>
                      <th>Type</th>
                      <th>Category</th>
                      <th>Location</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentItems.map((item) => (
                      <tr key={item._id}>
                        <td className="font-medium">{item.itemName}</td>
                        <td>
                          <StatusBadge reportType={item.reportType} />
                        </td>
                        <td>{item.category}</td>
                        <td>{item.location}</td>
                        <td>
                          <StatusBadge status={item.status} />
                        </td>
                        <td>
                          <Link to={`/items/${item._id}`} className="text-link">
                            Details
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}

export default Dashboard;
