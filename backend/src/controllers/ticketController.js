import Ticket from "../models/Ticket.js"
import Comment from "../models/Comment.js"

export const createTicket = async (req, res) => {
  try {
    const { title, description, category, address, latitude, longitude, mediaUrl } = req.body

    const ticketId = await Ticket.create({
      userId: req.user.id,
      title,
      description,
      category,
      address,
      latitude,
      longitude,
      mediaUrl,
    })

    res.status(201).json({ message: "Ticket created", ticketId })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: "Failed to create ticket" })
  }
}

export const getTickets = async (req, res) => {
  try {
    const { category, status, limit = 20, offset = 0 } = req.query
    const tickets = await Ticket.findAll({
      category,
      status,
      limit: Number.parseInt(limit),
      offset: Number.parseInt(offset),
    })
    res.json(tickets)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: "Failed to fetch tickets" })
  }
}

export const getTicketById = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id)
    if (!ticket) {
      return res.status(404).json({ error: "Ticket not found" })
    }
    res.json(ticket)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: "Failed to fetch ticket" })
  }
}

export const updateTicketStatus = async (req, res) => {
  try {
    const { status } = req.body
    await Ticket.update(req.params.id, { status })
    res.json({ message: "Ticket status updated" })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: "Failed to update ticket" })
  }
}

export const addComment = async (req, res) => {
  try {
    const { text } = req.body
    const commentId = await Comment.create({
      ticketId: req.params.id,
      userId: req.user.id,
      text,
    })
    res.status(201).json({ message: "Comment added", commentId })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: "Failed to add comment" })
  }
}

export const getTicketComments = async (req, res) => {
  try {
    const comments = await Comment.findByTicketId(req.params.id)
    res.json(comments)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: "Failed to fetch comments" })
  }
}
