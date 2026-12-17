import { Router } from "express";
import {
  getTickets,
  createTicket,
  updateTicket,
  deleteTicket,
} from "../controllers/ticketController.js";

const router = Router();

router.route("/").get(getTickets).post(createTicket);
router.route("/:id").put(updateTicket).delete(deleteTicket);

export default router;