"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useUser } from "@/context/user-context"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Upload, MapPin, Loader } from "lucide-react"
import { useRouter } from "next/navigation"

const CATEGORIES = ["Pothole", "Garbage", "Streetlight", "Water Leak", "Other"]

export default function ReportPage() {
  const { user, isAuthenticated, isAdmin, addComplaint } = useUser()
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    category: "Pothole",
    description: "",
  })
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
    } else if (isAdmin) {
      router.push("/")
    } else if (user) {
      setFormData((prev) => ({
        ...prev,
        name: user.name || "",
        email: user.email || "",
        address: user.location?.address || "",
      }))
    }
  }, [isAuthenticated, isAdmin, user, router])

  const handleGetLocation = async () => {
    if (navigator.geolocation) {
      setLoading(true)
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            // Use OpenStreetMap Nominatim API for reverse geocoding
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${position.coords.latitude}&lon=${position.coords.longitude}`,
            )
            const data = await response.json()
            setFormData((prev) => ({
              ...prev,
              address:
                data.address?.road ||
                data.address?.suburb ||
                `${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`,
            }))
          } catch {
            setFormData((prev) => ({
              ...prev,
              address: `${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`,
            }))
          }
          setLoading(false)
        },
        () => {
          setError("Failed to get location. Please enter address manually.")
          setLoading(false)
        },
      )
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const geocodeAddress = async (address: string) => {
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`,
          )
          const data = await response.json()
          if (data.length > 0) {
            return {
              latitude: Number.parseFloat(data[0].lat),
              longitude: Number.parseFloat(data[0].lon),
            }
          }
        } catch {
          console.log("[v0] Geocoding failed for address:", address)
        }
        return { latitude: 18.5204, longitude: 73.8567 } // Default to Pune center
      }

      const coords = await geocodeAddress(formData.address)

      const complaint = {
        id: `TK${Date.now()}`,
        category: formData.category,
        description: formData.description,
        status: "open",
        reporter: formData.name,
        email: formData.email,
        date: new Date().toISOString(),
        address: formData.address,
        latitude: coords.latitude, // Include latitude
        longitude: coords.longitude, // Include longitude
      }

      addComplaint(complaint)

      setSuccess(true)
      setFormData({
        name: user?.name || "",
        email: user?.email || "",
        address: user?.location?.address || "",
        category: "Pothole",
        description: "",
      })
      setFile(null)
      setTimeout(() => setSuccess(false), 5000)
    } catch (err) {
      setError("Error submitting report.")
      console.log("Form data:", formData)
    }
    setLoading(false)
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background py-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Report an Issue</h1>
            <p className="text-muted-foreground">Help us improve your city by reporting issues in your area.</p>
            {user && (
              <div className="mt-4 p-3 bg-primary/10 border border-primary/20 rounded-lg text-sm text-foreground">
                Reporting as <span className="font-semibold">{user.name}</span> ({user.email})
              </div>
            )}
          </div>

          <div className="bg-card border border-border rounded-lg p-8">
            {success && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
                ✓ Issue reported successfully! Thank you for helping improve your city.
              </div>
            )}

            {error && <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Your name"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="your@email.com"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Description</label>
                <textarea
                  required
                  value={formData.description}
                  onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  rows={4}
                  placeholder="Describe the issue in detail..."
                />
              </div>

              {/* Location Address */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Location Address</label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData((prev) => ({ ...prev, address: e.target.value }))}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="e.g., JM Road, Pune, India"
                />
              </div>

              {/* Get Location Button */}
              <button
                type="button"
                onClick={handleGetLocation}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 border-2 border-primary text-primary rounded-lg hover:bg-primary/5 transition-colors disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader size={18} className="animate-spin" />
                    Getting location...
                  </>
                ) : (
                  <>
                    <MapPin size={18} />
                    Get Current Location
                  </>
                )}
              </button>

              {/* File Upload */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Photo/Video (Optional)</label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <input
                    type="file"
                    accept="image/*,video/*"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <div className="flex flex-col items-center gap-2">
                      <Upload size={24} className="text-muted-foreground" />
                      <span className="text-foreground font-semibold">
                        {file ? file.name : "Click to upload or drag and drop"}
                      </span>
                      <span className="text-sm text-muted-foreground">PNG, JPG, MP4 up to 50MB</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader size={18} className="animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Report"
                )}
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
