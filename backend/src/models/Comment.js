import pool from "../config/database.js"

export class Comment {
  static async create(commentData) {
    const { ticketId, userId, text } = commentData
    const connection = await pool.getConnection()
    try {
      const [result] = await connection.query("INSERT INTO comments (ticket_id, user_id, text) VALUES (?, ?, ?)", [
        ticketId,
        userId,
        text,
      ])
      return result.insertId
    } finally {
      connection.release()
    }
  }

  static async findByTicketId(ticketId) {
    const connection = await pool.getConnection()
    try {
      const [rows] = await connection.query(
        "SELECT c.*, u.name, u.email FROM comments c JOIN users u ON c.user_id = u.id WHERE c.ticket_id = ? ORDER BY c.created_at ASC",
        [ticketId],
      )
      return rows
    } finally {
      connection.release()
    }
  }
}

export default Comment
