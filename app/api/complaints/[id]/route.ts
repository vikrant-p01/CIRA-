import { getComplaintById, updateComplaint, deleteComplaint } from "@/lib/db"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const complaint = getComplaintById(params.id)
    if (!complaint) {
      return Response.json({ success: false, error: "Complaint not found" }, { status: 404 })
    }
    return Response.json({ success: true, data: complaint })
  } catch (error) {
    return Response.json({ success: false, error: "Failed to fetch complaint" }, { status: 500 })
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const updates = await request.json()
    const complaint = updateComplaint(params.id, updates)
    if (!complaint) {
      return Response.json({ success: false, error: "Complaint not found" }, { status: 404 })
    }
    return Response.json({ success: true, data: complaint })
  } catch (error) {
    return Response.json({ success: false, error: "Failed to update complaint" }, { status: 400 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const success = deleteComplaint(params.id)
    if (!success) {
      return Response.json({ success: false, error: "Complaint not found" }, { status: 404 })
    }
    return Response.json({ success: true, message: "Complaint deleted" })
  } catch (error) {
    return Response.json({ success: false, error: "Failed to delete complaint" }, { status: 500 })
  }
}
