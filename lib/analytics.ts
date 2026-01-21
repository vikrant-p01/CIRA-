import type { Ticket, SLAConfig } from "./types"
import { SLAEngine } from "./sla-engine"

export interface AnalyticsData {
  totalTickets: number
  resolvedTickets: number
  avgTTA: number
  avgTTR: number
  slaCompliance: number
  duplicateRate: number
  ticketsByStatus: Record<string, number>
  ticketsByCategory: Record<string, number>
}

export class Analytics {
  static calculate(tickets: Ticket[], slaConfigs: Map<string, SLAConfig>): AnalyticsData {
    const resolved = tickets.filter((t) => t.status === "resolved" || t.status === "closed")
    const duplicates = tickets.filter((t) => t.duplicateOf).length

    const ttas = tickets
      .filter((t) => t.acknowledgedAt)
      .map((t) => SLAEngine.getTimeToAcknowledge(t))
      .filter((t) => t > 0)

    const ttrs = resolved.map((t) => SLAEngine.getTimeToResolve(t)).filter((t) => t > 0)

    let slaCompliantCount = 0
    tickets.forEach((ticket) => {
      const config = slaConfigs.get(ticket.categoryId)
      if (config) {
        const breach = SLAEngine.checkSLABreach(ticket, config)
        if (!breach.ackBreach && !breach.resolveBreach) {
          slaCompliantCount++
        }
      }
    })

    const ticketsByStatus: Record<string, number> = {}
    const ticketsByCategory: Record<string, number> = {}

    tickets.forEach((ticket) => {
      ticketsByStatus[ticket.status] = (ticketsByStatus[ticket.status] || 0) + 1
      ticketsByCategory[ticket.categoryId] = (ticketsByCategory[ticket.categoryId] || 0) + 1
    })

    return {
      totalTickets: tickets.length,
      resolvedTickets: resolved.length,
      avgTTA: ttas.length > 0 ? Math.round(ttas.reduce((a, b) => a + b, 0) / ttas.length) : 0,
      avgTTR: ttrs.length > 0 ? Math.round(ttrs.reduce((a, b) => a + b, 0) / ttrs.length) : 0,
      slaCompliance: tickets.length > 0 ? Math.round((slaCompliantCount / tickets.length) * 100) : 0,
      duplicateRate: tickets.length > 0 ? Math.round((duplicates / tickets.length) * 100) : 0,
      ticketsByStatus,
      ticketsByCategory,
    }
  }
}
