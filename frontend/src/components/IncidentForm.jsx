import { useState } from 'react';

export default function IncidentForm({ onCreate }) {
  const [formData, setFormData] = useState({
    serviceName: '',
    environment: 'Production',
    severity: 'High',
    description: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.serviceName.trim() || !formData.description.trim()) {
      return setError('Service name and description are required.');
    }

    setError('');
    setSubmitting(true);
    try {
      await onCreate(formData);
      setFormData({ serviceName: '', environment: 'Production', severity: 'High', description: '' });
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to log incident.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="incident-form" onSubmit={handleSubmit}>
      <h3>Log New Incident</h3>
      {error && <p className="error-text">{error}</p>}
      <div className="form-row">
        <input
          type="text"
          placeholder="Service Name (e.g., Auth API, Payment DB)"
          value={formData.serviceName}
          onChange={(e) => setFormData({ ...formData, serviceName: e.target.value })}
        />
        <select
          value={formData.environment}
          onChange={(e) => setFormData({ ...formData, environment: e.target.value })}
        >
          <option value="Production">Production</option>
          <option value="Staging">Staging</option>
          <option value="Development">Development</option>
        </select>
        <select
          value={formData.severity}
          onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>
      </div>
      <textarea
        placeholder="Describe the incident or error symptoms..."
        value={formData.description}
        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        rows="2"
      />
      <button type="submit" disabled={submitting}>
        {submitting ? 'Logging...' : '+ Log Incident'}
      </button>
    </form>
  );
}