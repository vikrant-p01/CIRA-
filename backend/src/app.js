import express from "express"
import cors from "cors"
import authRoutes from "./routes/auth.js"
import ticketRoutes from "./routes/tickets.js"
import userRoutes from "./routes/users.js"
import { errorHandler } from "./middleware/errorHandler.js"

const app = express()

app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:3000" }))
app.use(express.json({ limit: "50mb" }))
app.use(express.urlencoded({ limit: "50mb", extended: true }))

app.use("/api/auth", authRoutes)
app.use("/api/tickets", ticketRoutes)
app.use("/api/users", userRoutes)

app.use(errorHandler)

export default app
