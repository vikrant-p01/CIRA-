import express from "express"
import { authMiddleware } from "../middleware/auth.js"
import { getUserProfile, updateUserProfile } from "../controllers/userController.js"

const router = express.Router()

router.get("/profile", authMiddleware, getUserProfile)
router.patch("/profile", authMiddleware, updateUserProfile)

export default router
