import { useState } from 'react';

const CATEGORIES = [
  'Electronics',
  'ID Card',
  'Books',
  'Bags',
  'Accessories',
  'Other',
];

const getTodayDate = () => new Date().toISOString().split('T')[0];

const createInitialState = () => ({
  itemName: '',
  description: '',
  reportType: 'Lost',
  category: 'Electronics',
  location: '',
  reportDate: getTodayDate(),
  studentName: '',
  rollNumber: '',
  contactEmail: '',
});

function ItemForm({ onSubmit, submitting = false }) {
  const [formData, setFormData] = useState(createInitialState);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    const trimmed = {
      ...formData,
      itemName: formData.itemName.trim(),
      description: formData.description.trim(),
      location: formData.location.trim(),
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim(),
      contactEmail: formData.contactEmail.trim(),
    };

    if (
      !trimmed.itemName ||
      !trimmed.description ||
      !trimmed.location ||
      !trimmed.reportDate ||
      !trimmed.studentName ||
      !trimmed.rollNumber ||
      !trimmed.contactEmail
    ) {
      setError('Please fill in all required fields.');
      return;
    }

    try {
      await onSubmit(trimmed);
      setFormData(createInitialState());
    } catch (err) {
      setError(err.message || 'Could not submit the report. Please try again.');
    }
  };

  return (
    <form className="card form-grid" onSubmit={handleSubmit} noValidate>
      {error && <div className="alert alert-error">{error}</div>}

      <div className="form-group full-width">
        <label htmlFor="itemName">Item Name *</label>
        <input
          id="itemName"
          name="itemName"
          type="text"
          value={formData.itemName}
          onChange={handleChange}
          placeholder="e.g., Blue HP Laptop Charger"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="reportType">Report Type *</label>
        <select
          id="reportType"
          name="reportType"
          value={formData.reportType}
          onChange={handleChange}
          required
        >
          <option value="Lost">Lost</option>
          <option value="Found">Found</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="category">Category *</label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="location">Campus Location *</label>
        <input
          id="location"
          name="location"
          type="text"
          value={formData.location}
          onChange={handleChange}
          placeholder="e.g., Central Library, 2nd Floor"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="reportDate">Report Date *</label>
        <input
          id="reportDate"
          name="reportDate"
          type="date"
          value={formData.reportDate}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group full-width">
        <label htmlFor="description">Description *</label>
        <textarea
          id="description"
          name="description"
          rows="4"
          value={formData.description}
          onChange={handleChange}
          placeholder="Provide color, brand, identifying marks, or where it was last seen/found..."
          required
        />
      </div>

      <div className="form-divider full-width">
        <span>Student Contact Information</span>
      </div>

      <div className="form-group">
        <label htmlFor="studentName">Student Name *</label>
        <input
          id="studentName"
          name="studentName"
          type="text"
          value={formData.studentName}
          onChange={handleChange}
          placeholder="Enter full name"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="rollNumber">Roll Number *</label>
        <input
          id="rollNumber"
          name="rollNumber"
          type="text"
          value={formData.rollNumber}
          onChange={handleChange}
          placeholder="e.g., 2500320100127"
          required
        />
      </div>

      <div className="form-group full-width">
        <label htmlFor="contactEmail">Contact Email *</label>
        <input
          id="contactEmail"
          name="contactEmail"
          type="email"
          value={formData.contactEmail}
          onChange={handleChange}
          placeholder="student@campus.edu"
          required
        />
      </div>

      <div className="form-actions full-width">
        <p className="helper-text">New reports are created with status <strong>Open</strong>.</p>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit Report'}
        </button>
      </div>
    </form>
  );
}

export default ItemForm;
