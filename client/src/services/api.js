import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:5000/api/tickets" });

export const getTickets = (params) => api.get("/", { params }).then((r) => r.data);
export const createTicket = (data) => api.post("/", data).then((r) => r.data);
export const updateTicket = (id, data) => api.put(`/${id}`, data).then((r) => r.data);
export const deleteTicket = (id) => api.delete(`/${id}`);