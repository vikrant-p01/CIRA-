"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { useUser } from "@/context/user-context"
import type { AnalyticsData } from "@/lib/analytics"
import { TrendingUp, AlertCircle, CheckCircle, Clock, Target } from "lucide-react"

export default function DashboardPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useUser()
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
      return
    }

    if (user?.role !== "admin" && user?.role !== "supervisor") {
      router.push("/")
      return
    }
  }, [isAuthenticated, user, router])

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await fetch("/api/analytics")
        const data = await response.json()
        setAnalytics(data)
      } catch (error) {
        console.error("Failed to fetch analytics:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchAnalytics()
  }, [])

  if (loading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-foreground">Analytics & KPIs</h1>

          {analytics && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {/* Total Tickets */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-muted-foreground font-semibold">Total Tickets</h3>
                  <AlertCircle className="text-primary" size={24} />
                </div>
                <p className="text-3xl font-bold text-foreground">{analytics.totalTickets}</p>
              </div>

              {/* Resolved Tickets */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-muted-foreground font-semibold">Resolved</h3>
                  <CheckCircle className="text-accent" size={24} />
                </div>
                <p className="text-3xl font-bold text-foreground">{analytics.resolvedTickets}</p>
              </div>

              {/* SLA Compliance */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-muted-foreground font-semibold">SLA Compliance</h3>
                  <Target className="text-secondary" size={24} />
                </div>
                <p className="text-3xl font-bold text-foreground">{analytics.slaCompliance}%</p>
              </div>

              {/* Avg TTA */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-muted-foreground font-semibold">Avg Time to Acknowledge</h3>
                  <Clock className="text-primary" size={24} />
                </div>
                <p className="text-3xl font-bold text-foreground">{analytics.avgTTA}m</p>
              </div>

              {/* Avg TTR */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-muted-foreground font-semibold">Avg Time to Resolve</h3>
                  <TrendingUp className="text-accent" size={24} />
                </div>
                <p className="text-3xl font-bold text-foreground">{analytics.avgTTR}m</p>
              </div>

              {/* Duplicate Rate */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-muted-foreground font-semibold">Duplicate Rate</h3>
                  <AlertCircle className="text-destructive" size={24} />
                </div>
                <p className="text-3xl font-bold text-foreground">{analytics.duplicateRate}%</p>
              </div>
            </div>
          )}

          {/* Status Distribution */}
          {analytics && (
            <div className="bg-card border border-border rounded-lg p-6 mb-8">
              <h2 className="text-2xl font-bold mb-6 text-foreground">Tickets by Status</h2>
              <div className="grid md:grid-cols-4 gap-4">
                {Object.entries(analytics.ticketsByStatus).map(([status, count]) => (
                  <div key={status} className="bg-background rounded p-4 text-center">
                    <p className="text-muted-foreground text-sm capitalize mb-2">{status}</p>
                    <p className="text-2xl font-bold text-primary">{count}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
