export default function TicketList({ tickets, onEdit, onStatus, onDelete }) {
  if (!tickets.length) return <p>No tickets found.</p>;

  return (
    <ul>
      {tickets.map((t) => (
        <li key={t._id}>
          <h3>{t.title}</h3>
          <p>{t.description}</p>
          <small>{t.category} | {t.priority}</small>
          <select value={t.status} onChange={(e) => onStatus(t._id, e.target.value)}>
            {["Open", "In Progress", "Resolved"].map((s) => <option key={s}>{s}</option>)}
          </select>
          <button onClick={() => onEdit(t)}>Edit</button>
          <button onClick={() => onDelete(t._id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}