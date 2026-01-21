// Database utilities and schemas for CIRA
export interface Complaint {
  id: string
  userId: string
  userEmail: string
  userName: string
  category: string
  description: string
  address: string
  latitude?: number
  longitude?: number
  photoUrl?: string
  photoBase64?: string
  status: "open" | "assigned" | "in_progress" | "resolved"
  department?: string
  createdAt: string
  updatedAt: string
}

export interface User {
  id: string
  email: string
  name: string
  password: string
  location: string
  role: "citizen" | "admin"
  createdAt: string
}

// Simulated database storage (localStorage-based)
const COMPLAINTS_KEY = "cira_complaints"
const USERS_KEY = "cira_users"

export function getAllComplaints(): Complaint[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(COMPLAINTS_KEY)
  return data ? JSON.parse(data) : []
}

export function getComplaintById(id: string): Complaint | null {
  const complaints = getAllComplaints()
  return complaints.find((c) => c.id === id) || null
}

export function getUserComplaints(userEmail: string): Complaint[] {
  const complaints = getAllComplaints()
  return complaints.filter((c) => c.userEmail === userEmail)
}

export function createComplaint(complaint: Omit<Complaint, "id" | "createdAt" | "updatedAt">): Complaint {
  const newComplaint: Complaint = {
    ...complaint,
    id: `complaint_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  const complaints = getAllComplaints()
  complaints.push(newComplaint)
  localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(complaints))
  return newComplaint
}

export function updateComplaint(id: string, updates: Partial<Complaint>): Complaint | null {
  const complaints = getAllComplaints()
  const index = complaints.findIndex((c) => c.id === id)

  if (index === -1) return null

  complaints[index] = {
    ...complaints[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }

  localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(complaints))
  return complaints[index]
}

export function deleteComplaint(id: string): boolean {
  const complaints = getAllComplaints()
  const filtered = complaints.filter((c) => c.id !== id)

  if (filtered.length === complaints.length) return false

  localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(filtered))
  return true
}

export function getAllUsers(): User[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(USERS_KEY)
  return data ? JSON.parse(data) : []
}

export function getUserByEmail(email: string): User | null {
  const users = getAllUsers()
  return users.find((u) => u.email === email) || null
}

export function createUser(user: Omit<User, "id" | "createdAt">): User {
  const newUser: User = {
    ...user,
    id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
  }

  const users = getAllUsers()
  users.push(newUser)
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
  return newUser
}

export function authenticateUser(email: string, password: string): User | null {
  const user = getUserByEmail(email)
  if (user && user.password === password) {
    return user
  }
  return null
}
