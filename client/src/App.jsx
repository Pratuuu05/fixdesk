import { useEffect, useState } from "react";
import TicketForm from "./components/TicketForm";
import TicketList from "./components/TicketList";
import * as api from "./services/api";

const STATUSES = ["Open", "In Progress", "Resolved"];

export default function App() {
  const [tickets, setTickets] = useState([]);
  const [all, setAll] = useState([]);
  const [filters, setFilters] = useState({ search: "", status: "", priority: "" });
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0);

  const showError = (e) => setError(e.response?.data?.message ?? "Cannot reach server");

  useEffect(() => {
    let ignore = false;
    Promise.all([api.getTickets(filters), api.getTickets()])
      .then(([filtered, everything]) => {
        if (ignore) return;
        setTickets(filtered);
        setAll(everything);
      })
      .catch((e) => !ignore && showError(e));
    return () => { ignore = true; };
  }, [filters, version]);

  async function run(action) {
    try {
      setError("");
      await action();
      setVersion((v) => v + 1);
      return true;
    } catch (e) {
      showError(e);
      return false;
    }
  }

  const save = (data) =>
    run(async () => {
      if (editing) await api.updateTicket(editing._id, data);
      else await api.createTicket(data);
      setEditing(null);
    });

  const remove = (id) => {
    if (window.confirm("Delete this ticket?")) run(() => api.deleteTicket(id));
  };

  const change = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  return (
    <main>
      <h1>FixDesk</h1>
      <p>
        Total: {all.length}
        {STATUSES.map((s) => ` | ${s}: ${all.filter((t) => t.status === s).length}`)}
      </p>
      {error && <p role="alert">{error}</p>}

      <TicketForm key={editing?._id ?? "new"} ticket={editing} onSave={save} onCancel={() => setEditing(null)} />

      <input name="search" placeholder="Search title" value={filters.search} onChange={change} />
      <select name="status" value={filters.status} onChange={change}>
        <option value="">All status</option>
        {STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>
      <select name="priority" value={filters.priority} onChange={change}>
        <option value="">All priority</option>
        {["Low", "Medium", "High"].map((p) => <option key={p}>{p}</option>)}
      </select>

      <TicketList tickets={tickets} onEdit={setEditing} onStatus={(id, status) => run(() => api.updateTicket(id, { status }))} onDelete={remove} />
    </main>
  );
}