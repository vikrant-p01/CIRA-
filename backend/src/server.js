import app from "./app.js"
import redisClient from "./config/redis.js"

const PORT = process.env.PORT || 5000

redisClient.connect().catch(console.error)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
