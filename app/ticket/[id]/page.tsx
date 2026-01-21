"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import TicketDetails from "@/components/ticket-details"
import type { Ticket } from "@/lib/types"
import { useUser } from "@/context/user-context"

export default function TicketPage() {
  const params = useParams()
  const router = useRouter()
  const { user, isAuthenticated } = useUser()
  const [ticket, setTicket] = useState<Ticket | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const tickets = JSON.parse(localStorage?.getItem("tickets") || "[]")
        const found = tickets.find((t: any) => t.id === params.id)
        if (found) {
          setTicket(found)
        }
      } catch (error) {
        console.error("Failed to fetch ticket:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchTicket()
  }, [params.id])

  const handleAddComment = async (comment: string, isInternal: boolean) => {
    if (!isAuthenticated || !user) return

    try {
      const response = await fetch(`/api/tickets/${params.id}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.email,
          userName: user.name,
          body: comment,
          isInternal,
        }),
      })

      if (response.ok) {
        const tickets = JSON.parse(localStorage?.getItem("tickets") || "[]")
        const updated = tickets.find((t: any) => t.id === params.id)
        if (updated) {
          setTicket(updated)
        }
      }
    } catch (error) {
      console.error("Failed to add comment:", error)
    }
  }

  const handleUpvote = async () => {
    if (!isAuthenticated || !user) return

    try {
      const response = await fetch(`/api/tickets/${params.id}/upvote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.email }),
      })

      if (response.ok) {
        const tickets = JSON.parse(localStorage?.getItem("tickets") || "[]")
        const updated = tickets.find((t: any) => t.id === params.id)
        if (updated) {
          setTicket(updated)
        }
      }
    } catch (error) {
      console.error("Failed to upvote:", error)
    }
  }

  const handleVerify = async (verdict: "resolved" | "not_resolved", note: string) => {
    if (!isAuthenticated || !user) return

    try {
      const response = await fetch(`/api/tickets/${params.id}/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.email,
          verdict,
          note,
        }),
      })

      if (response.ok) {
        const tickets = JSON.parse(localStorage?.getItem("tickets") || "[]")
        const updated = tickets.find((t: any) => t.id === params.id)
        if (updated) {
          setTicket(updated)
        }
      }
    } catch (error) {
      console.error("Failed to verify:", error)
    }
  }

  if (loading) return <div>Loading...</div>
  if (!ticket) return <div>Ticket not found</div>

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <button onClick={() => router.back()} className="mb-6 text-primary hover:underline">
            ← Back
          </button>
          <TicketDetails
            ticket={ticket}
            onAddComment={handleAddComment}
            onUpvote={handleUpvote}
            onVerify={handleVerify}
            isAuthority={user?.role === "admin" || user?.role === "supervisor"}
          />
        </div>
      </main>
      <Footer />
    </>
  )
}
