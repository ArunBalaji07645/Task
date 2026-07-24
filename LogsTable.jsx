const COLUMNS = [
  { key: 'timestamp', label: 'Timestamp' },
  { key: 'actor', label: 'Actor' },
  { key: 'role', label: 'Role' },
  { key: 'action', label: 'Action' },
  { key: 'resource', label: 'Resource' },
  { key: 'resourceType', label: 'Type' },
  { key: 'ipAddress', label: 'IP Address' },
  { key: 'region', label: 'Region' },
  { key: 'severity', label: 'Severity' },
  { key: 'status', label: 'Status' },
];

export default function LogsTable({ logs, sortBy, sortOrder, onSort }) {
  const handleHeaderClick = (key) => {
    onSort(key, sortBy === key && sortOrder === 'asc' ? 'desc' : 'asc');
  };

  return (
    <table className="logs-table">
      <thead>
        <tr>
          {COLUMNS.map((col) => (
            <th key={col.key} onClick={() => handleHeaderClick(col.key)}>
              {col.label}
              {sortBy === col.key ? (sortOrder === 'asc' ? ' ▲' : ' ▼') : ''}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {logs.map((log) => (
          <tr key={log._id} className={`severity-${log.severity?.toLowerCase()}`}>
            <td>{new Date(log.timestamp).toLocaleString()}</td>
            <td>{log.actor}</td>
            <td>{log.role}</td>
            <td>{log.action}</td>
            <td>{log.resource}</td>
            <td>{log.resourceType}</td>
            <td>{log.ipAddress}</td>
            <td>{log.region}</td>
            <td>{log.severity}</td>
            <td>{log.status}</td>
          </tr>
        ))}
        {logs.length === 0 && (
          <tr><td colSpan={COLUMNS.length} className="empty-row">No logs found</td></tr>
        )}
      </tbody>
    </table>
  );
}
