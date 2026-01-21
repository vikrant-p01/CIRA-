import { type NextRequest, NextResponse } from "next/server"
import { Analytics } from "@/lib/analytics"

export async function GET(request: NextRequest) {
  try {
    const tickets = JSON.parse(localStorage?.getItem("tickets") || "[]")

    // Mock SLA configs - in production this would come from database
    const slaConfigs = new Map([
      ["pothole", { categoryId: "pothole", slaAckHours: 8, slaResolveHours: 48 }],
      ["garbage", { categoryId: "garbage", slaAckHours: 24, slaResolveHours: 72 }],
      ["streetlight", { categoryId: "streetlight", slaAckHours: 8, slaResolveHours: 96 }],
      ["water", { categoryId: "water", slaAckHours: 4, slaResolveHours: 24 }],
    ])

    const analytics = Analytics.calculate(tickets, slaConfigs)
    return NextResponse.json(analytics)
  } catch (error) {
    return NextResponse.json({ error: "Failed to calculate analytics" }, { status: 500 })
  }
}
