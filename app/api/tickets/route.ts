import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const status = searchParams.get("status")
    const categoryId = searchParams.get("category_id")
    const wardId = searchParams.get("ward_id")

    // This will be connected to database later
    const tickets = JSON.parse(localStorage?.getItem("tickets") || "[]")

    let filtered = tickets

    if (status) filtered = filtered.filter((t: any) => t.status === status)
    if (categoryId) filtered = filtered.filter((t: any) => t.categoryId === categoryId)
    if (wardId) filtered = filtered.filter((t: any) => t.wardId === wardId)

    return NextResponse.json(filtered)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch tickets" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const tickets = JSON.parse(localStorage?.getItem("tickets") || "[]")

    const newTicket = {
      id: Date.now().toString(),
      ...data,
      createdAt: new Date().toISOString(),
      status: "submitted",
      upvotes: [],
      comments: [],
      verifications: [],
    }

    tickets.push(newTicket)
    localStorage?.setItem("tickets", JSON.stringify(tickets))

    return NextResponse.json(newTicket, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create ticket" }, { status: 500 })
  }
}
