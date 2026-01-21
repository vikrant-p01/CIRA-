import type { Ticket, SLAConfig } from "./types"

export class SLAEngine {
  static calculateSLADeadlines(ticket: Ticket, slaConfig: SLAConfig) {
    const createdTime = new Date(ticket.createdAt).getTime()
    const ackDueAt = new Date(createdTime + slaConfig.slaAckHours * 60 * 60 * 1000)
    const resolveDueAt = new Date(createdTime + slaConfig.slaResolveHours * 60 * 60 * 1000)

    return { ackDueAt, resolveDueAt }
  }

  static checkSLABreach(ticket: Ticket, slaConfig: SLAConfig): { ackBreach: boolean; resolveBreach: boolean } {
    const { ackDueAt, resolveDueAt } = this.calculateSLADeadlines(ticket, slaConfig)
    const now = new Date()

    return {
      ackBreach: !ticket.acknowledgedAt && now > ackDueAt && ticket.status !== "acknowledged",
      resolveBreach: !ticket.resolvedAt && now > resolveDueAt && ticket.status !== "resolved",
    }
  }

  static getTimeToAcknowledge(ticket: Ticket): number {
    if (!ticket.acknowledgedAt) return -1
    const ackTime = new Date(ticket.acknowledgedAt).getTime()
    const createTime = new Date(ticket.createdAt).getTime()
    return Math.round((ackTime - createTime) / (1000 * 60)) // minutes
  }

  static getTimeToResolve(ticket: Ticket): number {
    if (!ticket.resolvedAt) return -1
    const resTime = new Date(ticket.resolvedAt).getTime()
    const createTime = new Date(ticket.createdAt).getTime()
    return Math.round((resTime - createTime) / (1000 * 60)) // minutes
  }
}
