import { getAllUsers, createUser, authenticateUser } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const email = searchParams.get("email")

    if (email) {
      const password = searchParams.get("password")
      if (!password) {
        return Response.json({ success: false, error: "Password required" }, { status: 400 })
      }
      const user = authenticateUser(email, password)
      if (!user) {
        return Response.json({ success: false, error: "Invalid credentials" }, { status: 401 })
      }
      const { password: _, ...userWithoutPassword } = user
      return Response.json({ success: true, data: userWithoutPassword })
    }

    const users = getAllUsers()
    const usersWithoutPasswords = users.map(({ password: _, ...user }) => user)
    return Response.json({ success: true, data: usersWithoutPasswords })
  } catch (error) {
    return Response.json({ success: false, error: "Failed to fetch users" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const userData = await request.json()
    const newUser = createUser(userData)
    const { password: _, ...userWithoutPassword } = newUser
    return Response.json({ success: true, data: userWithoutPassword }, { status: 201 })
  } catch (error) {
    return Response.json({ success: false, error: "Failed to create user" }, { status: 400 })
  }
}
