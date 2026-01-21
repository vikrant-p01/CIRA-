import { getAllComplaints } from "@/lib/db"

export async function GET() {
  try {
    const complaints = getAllComplaints()

    const stats = {
      totalComplaints: complaints.length,
      openComplaints: complaints.filter((c) => c.status === "open").length,
      assignedComplaints: complaints.filter((c) => c.status === "assigned").length,
      inProgressComplaints: complaints.filter((c) => c.status === "in_progress").length,
      resolvedComplaints: complaints.filter((c) => c.status === "resolved").length,
      byCategory: complaints.reduce(
        (acc, c) => {
          acc[c.category] = (acc[c.category] || 0) + 1
          return acc
        },
        {} as Record<string, number>,
      ),
    }

    return Response.json({ success: true, data: stats })
  } catch (error) {
    return Response.json({ success: false, error: "Failed to fetch stats" }, { status: 500 })
  }
}
