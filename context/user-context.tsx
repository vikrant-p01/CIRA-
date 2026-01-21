"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export interface Complaint {
  id: string
  category: string
  description: string
  status: string
  reporter: string
  email: string
  date: string
  address: string
  latitude?: number
  longitude?: number
  assigned_to?: string
}

export interface User {
  id: string
  name: string
  email: string
  location: {
    address: string
    latitude?: number
    longitude?: number
  }
  accessLevel: "citizen" | "admin"
  reportsCount: number
  joinedDate: string
}

interface UserContextType {
  user: User | null
  setUser: (user: User | null) => void
  updateUser: (updates: Partial<User>) => void
  isAuthenticated: boolean
  isCitizen: boolean
  isAdmin: boolean
  login: (email: string, password: string) => boolean
  logout: () => void
  addComplaint: (complaint: Complaint) => void
  getUserComplaints: (email: string) => Complaint[]
  getAllComplaints: () => Complaint[]
  updateComplaintStatus: (complaintId: string, status: string, assignedTo: string) => void
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser")
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch {
        localStorage.removeItem("currentUser")
      }
    }
  }, [])

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates }
      setUser(updatedUser)
      localStorage.setItem("currentUser", JSON.stringify(updatedUser))
    }
  }

  const addComplaint = (complaint: Complaint) => {
    const complaints = getAllComplaints()
    complaints.push(complaint)
    localStorage.setItem("complaints", JSON.stringify(complaints))

    // Update report count for user
    if (user) {
      updateUser({ reportsCount: user.reportsCount + 1 })
    }
  }

  const getUserComplaints = (email: string): Complaint[] => {
    const complaints = getAllComplaints()
    return complaints.filter((c) => c.email === email)
  }

  const getAllComplaints = (): Complaint[] => {
    const complaints = localStorage.getItem("complaints")
    return complaints ? JSON.parse(complaints) : []
  }

  const login = (email: string, password: string): boolean => {
    const users: Record<string, { password: string; userData: User }> = {
      "citizen@example.com": {
        password: "123456",
        userData: {
          id: "user_1",
          name: "Rajesh Kumar",
          email: "citizen@example.com",
          location: {
            address: "JM Road, Pune, India",
            latitude: 18.5204,
            longitude: 73.8567,
          },
          accessLevel: "citizen",
          reportsCount: 5,
          joinedDate: "2024-01-15",
        },
      },
    }

    const storedUser = localStorage.getItem(`user_${email}`)
    if (storedUser) {
      const userData = JSON.parse(storedUser)
      if (userData.password === password) {
        setUser(userData.userData)
        localStorage.setItem("currentUser", JSON.stringify(userData.userData))
        return true
      }
    }

    const userObj = users[email]
    if (userObj && userObj.password === password) {
      setUser(userObj.userData)
      localStorage.setItem("currentUser", JSON.stringify(userObj.userData))
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("currentUser")
  }

  const updateComplaintStatus = (complaintId: string, status: string, assignedTo = "") => {
    const complaints = getAllComplaints()
    const updatedComplaints = complaints.map((c) =>
      c.id === complaintId ? { ...c, status, assigned_to: assignedTo } : c,
    )
    localStorage.setItem("complaints", JSON.stringify(updatedComplaints))
  }

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        updateUser,
        isAuthenticated: user !== null,
        isCitizen: user?.accessLevel === "citizen",
        isAdmin: user?.accessLevel === "admin",
        login,
        logout,
        addComplaint,
        getUserComplaints,
        getAllComplaints,
        updateComplaintStatus, // Export new function
      }}
    >
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider")
  }
  return context
}
