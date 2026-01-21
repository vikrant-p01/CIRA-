import User from "../models/User.js"

export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
    if (!user) {
      return res.status(404).json({ error: "User not found" })
    }
    const { password, ...userWithoutPassword } = user
    res.json(userWithoutPassword)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: "Failed to fetch profile" })
  }
}

export const updateUserProfile = async (req, res) => {
  try {
    const { name, location } = req.body
    await User.update(req.user.id, { name, location })
    res.json({ message: "Profile updated successfully" })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: "Failed to update profile" })
  }
}
