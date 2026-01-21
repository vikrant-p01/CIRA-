import pool from "../config/database.js"

export class User {
  static async create(userData) {
    const { name, email, password, location, role = "citizen" } = userData
    const connection = await pool.getConnection()
    try {
      const [result] = await connection.query(
        "INSERT INTO users (name, email, password, location, role) VALUES (?, ?, ?, ?, ?)",
        [name, email, password, location, role],
      )
      return result.insertId
    } finally {
      connection.release()
    }
  }

  static async findByEmail(email) {
    const connection = await pool.getConnection()
    try {
      const [rows] = await connection.query("SELECT * FROM users WHERE email = ?", [email])
      return rows[0]
    } finally {
      connection.release()
    }
  }

  static async findById(id) {
    const connection = await pool.getConnection()
    try {
      const [rows] = await connection.query("SELECT * FROM users WHERE id = ?", [id])
      return rows[0]
    } finally {
      connection.release()
    }
  }

  static async update(id, userData) {
    const connection = await pool.getConnection()
    try {
      const [result] = await connection.query("UPDATE users SET ? WHERE id = ?", [userData, id])
      return result.affectedRows
    } finally {
      connection.release()
    }
  }
}

export default User
