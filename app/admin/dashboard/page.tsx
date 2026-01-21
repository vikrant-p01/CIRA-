"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Loader, Edit2, Check } from "lucide-react"
import { useUser } from "@/context/user-context"

interface Complaint {
  id: string
  category: string
  status: string
  assigned_to?: string
  description: string
  reporter: string
  date: string
  email: string
  address: string
}

const STATUSES = ["open", "assigned", "in_progress", "resolved"]
const DEPARTMENTS = ["Public Works", "Sanitation", "Utilities", "Parks", "Infrastructure"]

export default function AdminDashboardPage() {
  const router = useRouter()
  const { isAdmin, user, getAllComplaints, updateComplaintStatus } = useUser()
  const [complaints, setComplaints] = useState<Complaint[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editData, setEditData] = useState({ status: "", assigned_to: "" })
  const [selectedFilter, setSelectedFilter] = useState("All")

  useEffect(() => {
    const adminToken = localStorage.getItem("adminToken")
    if (!adminToken) {
      router.push("/admin/login")
      return
    }

    const loadedComplaints = getAllComplaints()
    setComplaints(loadedComplaints)
    setLoading(false)
  }, [router, getAllComplaints])

  const handleEdit = (complaint: Complaint) => {
    setEditingId(complaint.id)
    setEditData({ status: complaint.status, assigned_to: complaint.assigned_to || "" })
  }

  const handleSave = (id: string) => {
    updateComplaintStatus(id, editData.status, editData.assigned_to)
    setComplaints((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: editData.status, assigned_to: editData.assigned_to } : c)),
    )
    setEditingId(null)
  }

  const filteredComplaints =
    selectedFilter === "All" ? complaints : complaints.filter((c) => c.status === selectedFilter)

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage and respond to city complaints</p>
          </div>

          {/* Status Filter */}
          <div className="mb-6 flex flex-wrap gap-2">
            {["All", ...STATUSES].map((status) => (
              <button
                key={status}
                onClick={() => setSelectedFilter(status)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  selectedFilter === status
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border text-foreground hover:border-primary/50"
                }`}
              >
                {status.replace("_", " ").toUpperCase()}
              </button>
            ))}
          </div>

          {/* Complaints Table */}
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <Loader size={32} className="text-primary animate-spin" />
            </div>
          ) : filteredComplaints.length === 0 ? (
            <div className="bg-card border border-border rounded-lg p-8 text-center">
              <p className="text-muted-foreground">No complaints found.</p>
            </div>
          ) : (
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/30">
                      <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">ID</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Category</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Description</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Status</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Assigned To</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Reporter</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Address</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredComplaints.map((complaint) => (
                      <tr key={complaint.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-4 text-sm text-foreground font-mono">{complaint.id}</td>
                        <td className="px-6 py-4 text-sm text-foreground">{complaint.category}</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground max-w-xs truncate">
                          {complaint.description}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          {editingId === complaint.id ? (
                            <select
                              value={editData.status}
                              onChange={(e) => setEditData((prev) => ({ ...prev, status: e.target.value }))}
                              className="px-2 py-1 border border-border rounded bg-background text-foreground text-xs"
                            >
                              {STATUSES.map((s) => (
                                <option key={s} value={s}>
                                  {s.replace("_", " ")}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <span
                              className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(complaint.status)}`}
                            >
                              {complaint.status.replace("_", " ")}
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          {editingId === complaint.id ? (
                            <select
                              value={editData.assigned_to}
                              onChange={(e) => setEditData((prev) => ({ ...prev, assigned_to: e.target.value }))}
                              className="px-2 py-1 border border-border rounded bg-background text-foreground text-xs"
                            >
                              <option value="">Unassigned</option>
                              {DEPARTMENTS.map((d) => (
                                <option key={d} value={d}>
                                  {d}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <span className="text-foreground text-sm">{complaint.assigned_to || "—"}</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{complaint.reporter}</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground max-w-xs truncate">
                          {complaint.address}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          {editingId === complaint.id ? (
                            <button
                              onClick={() => handleSave(complaint.id)}
                              className="flex items-center gap-1 text-primary hover:text-primary/80 transition-colors"
                            >
                              <Check size={18} />
                            </button>
                          ) : (
                            <button
                              onClick={() => handleEdit(complaint)}
                              className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
                            >
                              <Edit2 size={18} />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}

function getStatusColor(status: string): string {
  switch (status) {
    case "open":
      return "bg-red-100 text-red-700"
    case "assigned":
      return "bg-yellow-100 text-yellow-700"
    case "in_progress":
      return "bg-blue-100 text-blue-700"
    case "resolved":
      return "bg-green-100 text-green-700"
    default:
      return "bg-gray-100 text-gray-700"
  }
}
