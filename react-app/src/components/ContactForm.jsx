import React, { useState } from 'react';

function ContactForm({ onSubmitItem }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'General',
    message: '',
  });
  const [submittedList, setSubmittedList] = useState([]);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Name and Email are required.');
      return;
    }

    const newEntry = { id: Date.now(), ...formData };
    setSubmittedList((prev) => [newEntry, ...prev]);
    if (onSubmitItem) onSubmitItem(newEntry);

    setFormData({ name: '', email: '', category: 'General', message: '' });
  };

  return (
    <div className="two-col">
      <form className="card form" onSubmit={handleSubmit}>
        <h3 className="card-title">Submit Details</h3>
        {error && <div className="alert alert-error">{error}</div>}

        <div className="form-group">
          <label>Name</label>
          <input
            className="input"
            type="text"
            name="name"
            placeholder="Enter full name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            className="input"
            type="email"
            name="email"
            placeholder="student@college.edu"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select
            className="input"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="General">General</option>
            <option value="Feedback">Feedback</option>
            <option value="Support">Support</option>
          </select>
        </div>

        <div className="form-group">
          <label>Message</label>
          <textarea
            className="input"
            name="message"
            rows="3"
            placeholder="Write a short message..."
            value={formData.message}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Submit Form
        </button>
      </form>

      <div className="card">
        <h3 className="card-title">Submitted Entries ({submittedList.length})</h3>
        {submittedList.length === 0 ? (
          <p className="card-desc">No submissions yet. Fill out the form to test state updates.</p>
        ) : (
          <ul className="entry-list">
            {submittedList.map((entry) => (
              <li key={entry.id} className="entry-item">
                <div>
                  <strong>{entry.name}</strong> ({entry.email})
                  <span className="badge" style={{ marginLeft: '8px' }}>{entry.category}</span>
                  {entry.message && <p className="card-desc">{entry.message}</p>}
                </div>
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() =>
                    setSubmittedList((prev) => prev.filter((item) => item.id !== entry.id))
                  }
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default ContactForm;
