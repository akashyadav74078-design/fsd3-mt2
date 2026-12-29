import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ItemForm from '../components/ItemForm';
import { createItem } from '../services/item.service';

function ReportItem() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleCreate = async (payload) => {
    setSubmitting(true);
    setSuccessMessage('');
    try {
      const created = await createItem(payload);
      setSuccessMessage('Item report submitted successfully! Redirecting to details...');
      setTimeout(() => {
        navigate(`/items/${created._id}`);
      }, 700);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page page-narrow">
      <div className="page-header">
        <div>
          <h1>Report a Lost or Found Item</h1>
          <p className="subtitle">
            Submit complete item details and your campus contact information so the owner can be reached.
          </p>
        </div>
      </div>

      {successMessage && <div className="alert alert-success">{successMessage}</div>}

      <ItemForm onSubmit={handleCreate} submitting={submitting} />
    </section>
  );
}

export default ReportItem;
