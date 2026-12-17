import { useState } from "react";

const EMPTY = { title: "", description: "", category: "Other", priority: "Medium" };

export default function TicketForm({ ticket, onSave, onCancel }) {
  const [form, setForm] = useState(ticket ?? EMPTY);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    const saved = await onSave(form);
    if (saved) setForm(EMPTY);
  }

  return (
    <form onSubmit={submit}>
      <input name="title" placeholder="Title" value={form.title} onChange={change} maxLength={100} required />
      <textarea name="description" placeholder="Description" value={form.description} onChange={change} required />
      <select name="category" value={form.category} onChange={change}>
        {["Electrical", "Plumbing", "Internet", "Cleaning", "Other"].map((c) => <option key={c}>{c}</option>)}
      </select>
      <select name="priority" value={form.priority} onChange={change}>
        {["Low", "Medium", "High"].map((p) => <option key={p}>{p}</option>)}
      </select>
      <button type="submit">{ticket ? "Update" : "Add ticket"}</button>
      {ticket && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}