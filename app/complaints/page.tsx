"use client"

import { useState, useEffect } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import IssueMap from "@/components/issue-map"
import { Search, Loader, Map } from "lucide-react"
import { useUser } from "@/context/user-context"
import { useLanguage } from "@/context/language-context"

const STATUS_COLORS: Record<string, string> = {
  open: "bg-yellow-100 text-yellow-800",
  assigned: "bg-blue-100 text-blue-800",
  in_progress: "bg-orange-100 text-orange-800",
  resolved: "bg-green-100 text-green-800",
  closed: "bg-gray-100 text-gray-800",
}

interface Complaint {
  id: string
  category: string
  description: string
  status: string
  reporter: string
  email: string
  date: string
  image_url?: string
  latitude?: number
  longitude?: number
  address?: string
}

export default function ComplaintsPage() {
  const { user, isAuthenticated, getAllComplaints, getUserComplaints } = useUser()
  const { t } = useLanguage()
  const [complaints, setComplaints] = useState<Complaint[]>([])
  const [filteredComplaints, setFilteredComplaints] = useState<Complaint[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedStatus, setSelectedStatus] = useState("All")
  const [showMap, setShowMap] = useState(true)
  const [viewMode, setViewMode] = useState<"all" | "my">("all")

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        if (viewMode === "my" && user) {
          setComplaints(getUserComplaints(user.email))
        } else {
          const userComplaints = getAllComplaints()
          const mockComplaints = generateMockComplaints()
          const allComplaints = [...userComplaints, ...mockComplaints].filter(
            (complaint, index, self) => index === self.findIndex((c) => c.id === complaint.id),
          )
          setComplaints(allComplaints)
        }
      } catch {
        setComplaints(generateMockComplaints())
      }
      setLoading(false)
    }

    fetchComplaints()
  }, [viewMode, user, getAllComplaints, getUserComplaints])

  useEffect(() => {
    let filtered = complaints

    if (selectedCategory !== "All") {
      filtered = filtered.filter((c) => c.category === selectedCategory)
    }
    if (selectedStatus !== "All") {
      filtered = filtered.filter((c) => c.status === selectedStatus)
    }
    if (searchTerm) {
      filtered = filtered.filter(
        (c) =>
          c.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.reporter.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    setFilteredComplaints(filtered)
  }, [complaints, selectedCategory, selectedStatus, searchTerm])

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">{t("complaints")}</h1>
            <p className="text-muted-foreground">{t("trackReportedIssues")}</p>
          </div>

          {isAuthenticated && (
            <div className="mb-8 flex gap-2 border-b border-border">
              <button
                onClick={() => setViewMode("all")}
                className={`px-4 py-3 font-semibold border-b-2 transition-colors ${
                  viewMode === "all"
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {t("allComplaints")}
              </button>
              <button
                onClick={() => setViewMode("my")}
                className={`px-4 py-3 font-semibold border-b-2 transition-colors ${
                  viewMode === "my"
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {t("myComplaints")}
              </button>
            </div>
          )}

          {showMap && !loading && complaints.length > 0 && (
            <div className="mb-8">
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <div className="p-4 border-b border-border bg-muted/30 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Map size={20} className="text-primary" />
                    <h2 className="font-semibold text-foreground">
                      {t("issueLocations")} {viewMode === "my" && `(${t("yourReports")})`}
                    </h2>
                  </div>
                  <button
                    onClick={() => setShowMap(false)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {t("hideMap")}
                  </button>
                </div>
                <IssueMap
                  issues={filteredComplaints.map((c) => ({
                    id: c.id,
                    category: c.category,
                    description: c.description,
                    status: c.status,
                    latitude: c.latitude || 18.5204,
                    longitude: c.longitude || 73.8567,
                    address: c.address,
                  }))}
                  selectedCategory={selectedCategory}
                  selectedStatus={selectedStatus}
                  height="450px"
                />
              </div>
            </div>
          )}

          <div className="bg-card border border-border rounded-lg p-6 mb-8">
            <div className="grid md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder={t("searchComplaints")}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option>{t("allCategories")}</option>
                  <option>{t("pothole")}</option>
                  <option>{t("garbage")}</option>
                  <option>{t("streetlight")}</option>
                  <option>{t("waterLeak")}</option>
                  <option>{t("other")}</option>
                </select>
              </div>

              <div>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option>{t("allStatus")}</option>
                  <option value="open">{t("open")}</option>
                  <option value="assigned">{t("assigned")}</option>
                  <option value="in_progress">{t("inProgress")}</option>
                  <option value="resolved">{t("resolved")}</option>
                  <option value="closed">{t("closed")}</option>
                </select>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-12">
              <Loader size={32} className="text-primary animate-spin" />
            </div>
          ) : filteredComplaints.length === 0 ? (
            <div className="bg-card border border-border rounded-lg p-12 text-center">
              <p className="text-muted-foreground text-lg">
                {viewMode === "my" ? t("noUserComplaints") : t("noComplaints")}
              </p>
            </div>
          ) : (
            <div className="grid gap-6">
              {filteredComplaints.map((complaint) => (
                <div
                  key={complaint.id}
                  className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{complaint.category}</h3>
                      <p className="text-sm text-muted-foreground">ID: {complaint.id}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${STATUS_COLORS[complaint.status] || "bg-gray-100"}`}
                    >
                      {complaint.status.replace("_", " ").toUpperCase()}
                    </span>
                  </div>
                  <p className="text-foreground mb-4">{complaint.description}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div>
                      <span className="font-semibold">{t("reporter")}:</span> {complaint.reporter}
                    </div>
                    <div>
                      <span className="font-semibold">{t("date")}:</span>{" "}
                      {new Date(complaint.date).toLocaleDateString()}
                    </div>
                    {complaint.address && (
                      <div>
                        <span className="font-semibold">{t("address")}:</span> {complaint.address}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}

function generateMockComplaints(): Complaint[] {
  const puneLocations = [
    { lat: 18.5204, lng: 73.8567 },
    { lat: 18.5344, lng: 73.8488 },
    { lat: 18.5204, lng: 73.9 },
    { lat: 18.4386, lng: 73.9122 },
    { lat: 18.5597, lng: 73.8152 },
  ]

  return [
    {
      id: "TK001",
      category: "Pothole",
      description: "Large pothole on JM Road near intersection with Lane 5",
      status: "in_progress",
      reporter: "Rajesh Kumar",
      email: "rajesh@example.com",
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      latitude: puneLocations[0].lat,
      longitude: puneLocations[0].lng,
      address: "JM Road, Pune",
    },
    {
      id: "TK002",
      category: "Garbage",
      description: "Overflowing garbage bins at Aga Khan Palace area",
      status: "assigned",
      reporter: "Priya Sharma",
      email: "priya@example.com",
      date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      latitude: puneLocations[1].lat,
      longitude: puneLocations[1].lng,
      address: "Aga Khan Palace, Pune",
    },
    {
      id: "TK003",
      category: "Streetlight",
      description: "Broken streetlight on Koregaon Avenue - dark at night",
      status: "resolved",
      reporter: "Amit Desai",
      email: "amit@example.com",
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      latitude: puneLocations[2].lat,
      longitude: puneLocations[2].lng,
      address: "Koregaon Avenue, Pune",
    },
    {
      id: "TK004",
      category: "Water Leak",
      description: "Water leak from pipe under sidewalk on Hadapsar Road",
      status: "open",
      reporter: "Anjali Patel",
      email: "anjali@example.com",
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      latitude: puneLocations[3].lat,
      longitude: puneLocations[3].lng,
      address: "Hadapsar Road, Pune",
    },
    {
      id: "TK005",
      category: "Other",
      description: "Graffiti on wall near Kothrud Market",
      status: "assigned",
      reporter: "Vikram Singh",
      email: "vikram@example.com",
      date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      latitude: puneLocations[4].lat,
      longitude: puneLocations[4].lng,
      address: "Kothrud Market, Pune",
    },
  ]
}
