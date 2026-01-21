import { getAllComplaints, createComplaint, getUserComplaints } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userEmail = searchParams.get("userEmail")

    if (userEmail) {
      const complaints = getUserComplaints(userEmail)
      return Response.json({ success: true, data: complaints })
    }

    const complaints = getAllComplaints()
    return Response.json({ success: true, data: complaints })
  } catch (error) {
    return Response.json({ success: false, error: "Failed to fetch complaints" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const complaint = await request.json()
    const newComplaint = createComplaint(complaint)
    return Response.json({ success: true, data: newComplaint }, { status: 201 })
  } catch (error) {
    return Response.json({ success: false, error: "Failed to create complaint" }, { status: 400 })
  }
}
