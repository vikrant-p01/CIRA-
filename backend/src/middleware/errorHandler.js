export const errorHandler = (err, req, res, next) => {
  console.error("Error:", err)

  if (err.status === 400) {
    return res.status(400).json({ error: err.message })
  }

  if (err.status === 404) {
    return res.status(404).json({ error: "Not found" })
  }

  return res.status(500).json({ error: "Internal server error" })
}

export default errorHandler
