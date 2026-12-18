export default function IncidentCard({ incident, onStatusChange, onDelete }) {
  return (
    <div className={`incident-card severity-${incident.severity.toLowerCase()}`}>
      <div className="card-header">
        <div>
          <h4>{incident.serviceName}</h4>
          <span className="badge env">{incident.environment}</span>
          <span className={`badge sev-${incident.severity.toLowerCase()}`}>
            {incident.severity}
          </span>
        </div>
        <select
          className={`status-select status-${incident.status.toLowerCase()}`}
          value={incident.status}
          onChange={(e) => onStatusChange(incident._id, e.target.value)}
        >
          <option value="Open">Open</option>
          <option value="Investigating">Investigating</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>
      <p className="description">{incident.description}</p>
      <div className="card-footer">
        <small>{new Date(incident.createdAt).toLocaleString()}</small>
        <button className="delete-btn" onClick={() => onDelete(incident._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}