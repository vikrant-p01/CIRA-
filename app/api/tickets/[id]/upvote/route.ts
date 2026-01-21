import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { userId } = await request.json()
    const tickets = JSON.parse(localStorage?.getItem("tickets") || "[]")

    const ticketIndex = tickets.findIndex((t: any) => t.id === params.id)
    if (ticketIndex === -1) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    const ticket = tickets[ticketIndex]
    if (!ticket.upvotes.includes(userId)) {
      ticket.upvotes.push(userId)
    }

    localStorage?.setItem("tickets", JSON.stringify(tickets))
    return NextResponse.json({ upvotes: ticket.upvotes.length })
  } catch (error) {
    return NextResponse.json({ error: "Failed to upvote" }, { status: 500 })
  }
}
