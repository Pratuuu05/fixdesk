import Ticket from "../models/Ticket.js";

const FIELDS = ["title", "description", "category", "priority", "status"];

const pickFields = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

const notFound = (res) => res.status(404).json({ message: "Ticket not found" });

export async function getTickets(req, res) {
  const { status, priority, search } = req.query;
  const filter = {};
  if (typeof status === "string" && status) filter.status = status;
  if (typeof priority === "string" && priority) filter.priority = priority;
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
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) return notFound(res);
  ticket.set(pickFields(req.body));
  await ticket.save();
  res.json(ticket);
}

export async function deleteTicket(req, res) {
  const ticket = await Ticket.findByIdAndDelete(req.params.id);
  if (!ticket) return notFound(res);
  res.json({ message: "Ticket deleted" });
}