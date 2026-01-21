import type { GeoJSON } from "geojson"

export interface Ticket {
  id: string
  citizenId: string
  categoryId: string
  deptId?: string
  wardId?: string
  status: "submitted" | "acknowledged" | "assigned" | "in_progress" | "resolved" | "closed" | "reopened"
  description: string
  lat: number
  lng: number
  accuracy_m?: number
  address: string
  createdAt: string
  acknowledgedAt?: string
  assignedTo?: string
  resolvedAt?: string
  closedAt?: string
  duplicateOf?: string
  media: Media[]
  comments: Comment[]
  upvotes: string[]
  verifications: Verification[]
}

export interface Media {
  id: string
  ticketId: string
  url: string
  type: "photo" | "video"
  capturedAt: string
}

export interface Comment {
  id: string
  ticketId: string
  userId: string
  userName: string
  body: string
  createdAt: string
  isInternal: boolean
}

export interface Verification {
  id: string
  ticketId: string
  userId: string
  verdict: "resolved" | "not_resolved"
  note: string
  createdAt: string
}

export interface WorkOrder {
  id: string
  ticketId: string
  assigneeId: string
  checklist: ChecklistItem[]
  eta?: string
  startedAt?: string
  completedAt?: string
}

export interface ChecklistItem {
  id: string
  title: string
  completed: boolean
}

export interface SLAConfig {
  categoryId: string
  slaAckHours: number
  slaResolveHours: number
}

export interface Department {
  id: string
  name: string
  email: string
  phone: string
}

export interface Ward {
  id: string
  name: string
  geometry?: GeoJSON.Geometry
}

export interface Category {
  id: string
  name: string
  slaAckHours: number
  slaResolveHours: number
  emoji: string
}
