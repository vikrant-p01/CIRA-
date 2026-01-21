"use client"

import { useEffect, useRef, useState } from "react"

const L = typeof window !== "undefined" ? require("leaflet") : null

interface Location {
  latitude: number
  longitude: number
  address?: string
}

interface MapIssue extends Location {
  id: string
  category: string
  description: string
  status: string
}

interface IssueMapProps {
  issues: MapIssue[]
  center?: Location
  zoom?: number
  height?: string
  selectedCategory?: string
  selectedStatus?: string
}

const CATEGORY_COLORS: Record<string, string> = {
  Pothole: "#EF4444",
  Garbage: "#F59E0B",
  Streetlight: "#3B82F6",
  "Water Leak": "#06B6D4",
  Other: "#8B5CF6",
}

const CATEGORY_ICONS: Record<string, string> = {
  Pothole: "🕳️",
  Garbage: "🗑️",
  Streetlight: "💡",
  "Water Leak": "💧",
  Other: "📍",
}

export default function IssueMap({
  issues,
  center = { latitude: 18.5204, longitude: 73.8567, address: "Pune, India" },
  zoom = 13,
  height = "400px",
  selectedCategory = "All",
  selectedStatus = "All",
}: IssueMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<any>(null)
  const markersRef = useRef<any[]>([])
  const [loading, setLoading] = useState(false)

  const geocodeAddress = async (address: string): Promise<{ lat: number; lng: number } | null> => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`,
      )
      const data = await response.json()
      if (data.length > 0) {
        return { lat: Number.parseFloat(data[0].lat), lng: Number.parseFloat(data[0].lon) }
      }
    } catch {
      console.error("Geocoding error:", address)
    }
    return null
  }

  const filteredIssues = issues.filter((issue) => {
    const categoryMatch = selectedCategory === "All" || issue.category === selectedCategory
    const statusMatch = selectedStatus === "All" || issue.status === selectedStatus
    return categoryMatch && statusMatch
  })

  useEffect(() => {
    if (!L || !mapContainer.current) return

    if (map.current) {
      map.current.remove()
      map.current = null
      markersRef.current = []
    }

    setLoading(true)

    const initializeMap = async () => {
      // Initialize map
      map.current = L.map(mapContainer.current).setView([center.latitude, center.longitude], zoom)

      // Add tile layer
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map.current)

      for (const issue of filteredIssues) {
        let lat = issue.latitude
        let lng = issue.longitude

        // If no coordinates, try to geocode the address
        if ((!lat || !lng) && issue.address) {
          const coords = await geocodeAddress(issue.address)
          if (coords) {
            lat = coords.lat
            lng = coords.lng
          }
        }

        // Skip markers without valid coordinates
        if (!lat || !lng) continue

        const color = CATEGORY_COLORS[issue.category] || "#6B7280"
        const icon = CATEGORY_ICONS[issue.category] || "📍"

        const markerHtml = `
          <div style="
            background-color: ${color};
            width: 44px;
            height: 44px;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            display: flex;
            align-items: center;
            justify-content: center;
            border: 3px solid white;
            box-shadow: 0 4px 16px rgba(0,0,0,0.25), inset 0 -2px 4px rgba(0,0,0,0.1);
            cursor: pointer;
            position: relative;
            transition: all 0.2s ease;
          " onmouseover="this.style.transform='rotate(-45deg) scale(1.15)'; this.style.boxShadow='0 6px 20px rgba(0,0,0,0.35), inset 0 -2px 4px rgba(0,0,0,0.1)';" 
             onmouseout="this.style.transform='rotate(-45deg)'; this.style.boxShadow='0 4px 16px rgba(0,0,0,0.25), inset 0 -2px 4px rgba(0,0,0,0.1)';">
            <div style="
              transform: rotate(45deg);
              font-size: 22px;
              display: flex;
              align-items: center;
              justify-content: center;
              filter: drop-shadow(0 1px 2px rgba(0,0,0,0.1));
            ">${icon}</div>
          </div>
        `

        const marker = L.marker([lat, lng], {
          icon: L.divIcon({
            html: markerHtml,
            className: "",
            iconSize: [44, 44],
            iconAnchor: [22, 44],
            popupAnchor: [0, -44],
          }),
        })
          .bindPopup(`
            <div style="min-width: 260px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
              <div style="background: linear-gradient(135deg, ${color}, ${color}dd); color: white; padding: 10px 12px; border-radius: 6px 6px 0 0; margin: -3px -3px 10px -3px;">
                <h4 style="margin: 0; font-weight: 700; font-size: 15px; display: flex; align-items: center; gap: 6px;">
                  <span style="font-size: 18px;">${icon}</span>
                  ${issue.category}
                </h4>
              </div>
              <div style="padding: 12px; color: #1F2937;">
                <p style="margin: 0 0 10px 0; font-size: 13px; color: #374151; line-height: 1.5;">${issue.description}</p>
                ${
                  issue.address
                    ? `
                  <div style="margin-bottom: 10px; padding: 8px 10px; background-color: #f9fafb; border-left: 4px solid ${color}; border-radius: 2px;">
                    <p style="margin: 0; font-size: 12px; color: #4b5563; font-weight: 500;">
                      📍 <strong>${issue.address}</strong>
                    </p>
                  </div>
                `
                    : ""
                }
                <div style="display: flex; justify-content: space-between; font-size: 11px; color: #6b7280; gap: 8px; margin-top: 10px; padding-top: 10px; border-top: 1px solid #e5e7eb;">
                  <span style="font-family: monospace; background-color: #f3f4f6; padding: 2px 6px; border-radius: 3px;"><strong>ID:</strong> ${issue.id}</span>
                  <span style="background-color: ${color}; color: white; padding: 4px 10px; border-radius: 4px; font-weight: 600;">
                    ${issue.status.replace("_", " ").toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          `)
          .addTo(map.current)

        markersRef.current.push(marker)
      }

      // Fit bounds if multiple issues
      if (markersRef.current.length > 1) {
        const group = L.featureGroup(markersRef.current)
        map.current.fitBounds(group.getBounds().pad(0.1))
      } else if (markersRef.current.length === 1) {
        // Center on single marker
        map.current.setView(markersRef.current[0].getLatLng(), 15)
      }

      setLoading(false)
    }

    initializeMap()

    return () => {
      if (map.current) {
        markersRef.current.forEach((marker) => marker.remove())
        markersRef.current = []
      }
    }
  }, [filteredIssues, center, zoom])

  return <div ref={mapContainer} style={{ height, borderRadius: "0.5rem", zIndex: 1 }} />
}
