import pool from "../config/database.js"

export class Ticket {
  static async create(ticketData) {
    const { userId, title, description, category, address, latitude, longitude, status = "open", mediaUrl } = ticketData
    const connection = await pool.getConnection()
    try {
      const [result] = await connection.query(
        "INSERT INTO tickets (user_id, title, description, category, address, latitude, longitude, status, media_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [userId, title, description, category, address, latitude, longitude, status, mediaUrl],
      )
      return result.insertId
    } finally {
      connection.release()
    }
  }

  static async findById(id) {
    const connection = await pool.getConnection()
    try {
      const [rows] = await connection.query("SELECT * FROM tickets WHERE id = ?", [id])
      return rows[0]
    } finally {
      connection.release()
    }
  }

  static async findAll(filters = {}) {
    const connection = await pool.getConnection()
    try {
      let query = "SELECT * FROM tickets WHERE 1=1"
      const params = []

      if (filters.category) {
        query += " AND category = ?"
        params.push(filters.category)
      }

      if (filters.status) {
        query += " AND status = ?"
        params.push(filters.status)
      }

      if (filters.userId) {
        query += " AND user_id = ?"
        params.push(filters.userId)
      }

      query += " ORDER BY created_at DESC LIMIT ? OFFSET ?"
      params.push(filters.limit || 20, filters.offset || 0)

      const [rows] = await connection.query(query, params)
      return rows
    } finally {
      connection.release()
    }
  }

  static async update(id, ticketData) {
    const connection = await pool.getConnection()
    try {
      const [result] = await connection.query("UPDATE tickets SET ? WHERE id = ?", [ticketData, id])
      return result.affectedRows
    } finally {
      connection.release()
    }
  }
}

export default Ticket
