export default function StatsBar({ incidents }) {
  const openCount = incidents.filter((i) => i.status === 'Open').length;
  const investigatingCount = incidents.filter((i) => i.status === 'Investigating').length;
  const resolvedCount = incidents.filter((i) => i.status === 'Resolved').length;

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <span>Total Incidents</span>
        <strong>{incidents.length}</strong>
      </div>
      <div className="stat-card open">
        <span>Open</span>
        <strong>{openCount}</strong>
      </div>
      <div className="stat-card investigating">
        <span>Investigating</span>
        <strong>{investigatingCount}</strong>
      </div>
      <div className="stat-card resolved">
        <span>Resolved</span>
        <strong>{resolvedCount}</strong>
      </div>
    </div>
  );
}