import { useEffect, useState } from 'react';
import { fetchIncidents, createIncident, updateIncident, deleteIncident } from './api/incidentApi';
import StatsBar from './components/StatsBar';
import IncidentForm from './components/IncidentForm';
import IncidentCard from './components/IncidentCard';
import './index.css';

export default function App() {
  const [incidents, setIncidents] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadIncidents = async () => {
    setLoading(true);
    try {
      const res = await fetchIncidents({ status: statusFilter });
      setIncidents(res.data.data);
      setError('');
    } catch (err) {
      setError('Unable to connect to the backend API. Make sure the server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadIncidents();
  }, [statusFilter]);

  const handleCreate = async (data) => {
    await createIncident(data);
    loadIncidents();
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateIncident(id, { status });
      loadIncidents();
    } catch (err) {
      setError('Failed to update incident status.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteIncident(id);
      loadIncidents();
    } catch (err) {
      setError('Failed to delete incident.');
    }
  };

  return (
    <div className="container">
      <header>
        <h1>CloudPulse</h1>
        <p>DevOps Service Incident & Health Tracker</p>
      </header>

      <StatsBar incidents={incidents} />
      <IncidentForm onCreate={handleCreate} />

      <div className="filter-bar">
        <h3>Recent Incidents</h3>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Statuses</option>
          <option value="Open">Open</option>
          <option value="Investigating">Investigating</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      {error && <div className="error-banner">{error}</div>}
      {loading ? (
        <p className="muted">Loading incidents...</p>
      ) : incidents.length === 0 ? (
        <p className="muted">No incidents found. All systems operational!</p>
      ) : (
        <div className="incident-list">
          {incidents.map((inc) => (
            <IncidentCard
              key={inc._id}
              incident={inc}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}