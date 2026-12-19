export default function TicketList({ tickets, onEdit, onDelete, onStatusChange }) {
  if (tickets.length === 0) {
    return <p className="empty">No tickets found. Create one to get started.</p>;
  }

  return (
    <div className="list">
      {tickets.map((t) => (
        <div className="card ticket" key={t._id}>
          <div className="ticket-head">
            <h3>{t.title}</h3>
            <span className={`badge ${t.priority.toLowerCase()}`}>{t.priority}</span>
          </div>
          {t.description && <p>{t.description}</p>}
          <small>Created {new Date(t.createdAt).toLocaleString()}</small>
          <div className="row">
            <select value={t.status} onChange={(e) => onStatusChange(t._id, e.target.value)}>
              <option>Open</option>
              <option>In Progress</option>
              <option>Resolved</option>
            </select>
            <button className="secondary" onClick={() => onEdit(t)}>Edit</button>
            <button className="danger" onClick={() => onDelete(t._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
