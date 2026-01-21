import express from "express"
import { authMiddleware, adminMiddleware } from "../middleware/auth.js"
import {
  createTicket,
  getTickets,
  getTicketById,
  updateTicketStatus,
  addComment,
  getTicketComments,
} from "../controllers/ticketController.js"

const router = express.Router()

router.post("/", authMiddleware, createTicket)
router.get("/", getTickets)
router.get("/:id", getTicketById)
router.patch("/:id/status", authMiddleware, adminMiddleware, updateTicketStatus)
router.post("/:id/comments", authMiddleware, addComment)
router.get("/:id/comments", getTicketComments)

export default router
