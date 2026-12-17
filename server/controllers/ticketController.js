import Ticket from "../models/Ticket.js";

const FIELDS = ["title", "description", "category", "priority", "status"];

const pickFields = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

const notFound = (res) => res.status(404).json({ message: "Ticket not found" });

export async function getTickets(req, res) {
  const { search } = req.query;
  const filter = {};

  for (const key of ["status", "priority"]) {
    const value = req.query[key];
    if (!value) continue;
    if (!Ticket.schema.path(key).enumValues.includes(value)) {
      return res.status(400).json({ message: `Invalid ${key}` });
    }
    filter[key] = value;
  }

  if (typeof search === "string" && search) {
    const safe = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.title = { $regex: safe, $options: "i" };
  }

  res.json(await Ticket.find(filter).sort({ createdAt: -1 }));
}

export async function createTicket(req, res) {
  const ticket = await Ticket.create(pickFields(req.body));
  res.status(201).json(ticket);
}

export async function updateTicket(req, res) {
  const updates = pickFields(req.body);
  if (!Object.keys(updates).length) {
    return res.status(400).json({ message: "Nothing to update" });
  }

  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) return notFound(res);

  ticket.set(updates);
  await ticket.save();
  res.json(ticket);
}

export async function deleteTicket(req, res) {
  const ticket = await Ticket.findByIdAndDelete(req.params.id);
  if (!ticket) return notFound(res);
  res.json({ message: "Ticket deleted" });
}