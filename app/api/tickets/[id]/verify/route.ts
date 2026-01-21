import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const data = await request.json()
    const tickets = JSON.parse(localStorage?.getItem("tickets") || "[]")

    const ticketIndex = tickets.findIndex((t: any) => t.id === params.id)
    if (ticketIndex === -1) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    const verification = {
      id: Date.now().toString(),
      ticketId: params.id,
      ...data,
      createdAt: new Date().toISOString(),
    }

    tickets[ticketIndex].verifications.push(verification)
    localStorage?.setItem("tickets", JSON.stringify(tickets))

    return NextResponse.json(verification, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to verify ticket" }, { status: 500 })
  }
}
