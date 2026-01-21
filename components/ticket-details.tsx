"use client"

import { useState } from "react"
import type { Ticket } from "@/lib/types"
import { MessageCircle, ThumbsUp, CheckCircle } from "lucide-react"

interface TicketDetailsProps {
  ticket: Ticket
  onAddComment?: (comment: string, isInternal: boolean) => void
  onVerify?: (verdict: "resolved" | "not_resolved", note: string) => void
  onUpvote?: () => void
  isAuthority?: boolean
}

export default function TicketDetails({
  ticket,
  onAddComment,
  onVerify,
  onUpvote,
  isAuthority = false,
}: TicketDetailsProps) {
  const [newComment, setNewComment] = useState("")
  const [isInternal, setIsInternal] = useState(false)
  const [verifyNote, setVerifyNote] = useState("")

  const handleAddComment = () => {
    if (newComment.trim()) {
      onAddComment?.(newComment, isInternal)
      setNewComment("")
    }
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      submitted: "bg-yellow-100 text-yellow-800",
      acknowledged: "bg-blue-100 text-blue-800",
      assigned: "bg-purple-100 text-purple-800",
      in_progress: "bg-cyan-100 text-cyan-800",
      resolved: "bg-green-100 text-green-800",
      closed: "bg-gray-100 text-gray-800",
    }
    return colors[status] || "bg-gray-100 text-gray-800"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">{ticket.description}</h2>
          <p className="text-muted-foreground">{ticket.address}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(ticket.status)}`}>
          {ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
        </span>
      </div>

      {/* Media */}
      {ticket.media && ticket.media.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-4">
          <h3 className="font-semibold mb-3 text-foreground">Media</h3>
          <div className="grid grid-cols-2 gap-4">
            {ticket.media.map((m) => (
              <img
                key={m.id}
                src={m.url || "/placeholder.svg"}
                alt="Issue"
                className="rounded object-cover w-full h-48"
              />
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={onUpvote}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
        >
          <ThumbsUp size={18} />
          Upvote ({ticket.upvotes.length})
        </button>
        {ticket.status === "resolved" && (
          <button
            onClick={() => onVerify?.("resolved", verifyNote)}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            <CheckCircle size={18} />
            Verify Fixed
          </button>
        )}
      </div>

      {/* Comments */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="font-semibold mb-4 text-foreground flex items-center gap-2">
          <MessageCircle size={20} />
          Comments ({ticket.comments.length})
        </h3>

        <div className="space-y-3 mb-4">
          {ticket.comments.map((comment) => (
            <div key={comment.id} className="bg-background rounded p-3 border border-border">
              <div className="flex justify-between items-start mb-2">
                <p className="font-semibold text-foreground">{comment.userName}</p>
                {comment.isInternal && (
                  <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Internal</span>
                )}
              </div>
              <p className="text-muted-foreground text-sm">{comment.body}</p>
              <p className="text-xs text-muted-foreground mt-2">{new Date(comment.createdAt).toLocaleDateString()}</p>
            </div>
          ))}
        </div>

        {/* Add Comment */}
        <div className="space-y-2">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add a comment..."
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground resize-none"
            rows={3}
          />
          {isAuthority && (
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={isInternal}
                onChange={(e) => setIsInternal(e.target.checked)}
                className="rounded"
              />
              Internal Comment
            </label>
          )}
          <button
            onClick={handleAddComment}
            className="px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90"
          >
            Add Comment
          </button>
        </div>
      </div>

      {/* Verifications */}
      {ticket.verifications && ticket.verifications.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-4">
          <h3 className="font-semibold mb-4 text-foreground">Community Verifications</h3>
          <div className="space-y-3">
            {ticket.verifications.map((v) => (
              <div key={v.id} className="bg-background rounded p-3 border border-border">
                <div className="flex justify-between items-start mb-2">
                  <span
                    className={`text-sm font-semibold ${v.verdict === "resolved" ? "text-green-600" : "text-red-600"}`}
                  >
                    {v.verdict === "resolved" ? "Verified Fixed" : "Issue Still Present"}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{v.note}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
