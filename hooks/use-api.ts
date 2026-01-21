"use client"

import { useState, useCallback } from "react"

interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export function useApi<T>() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const request = useCallback(async (endpoint: string, options?: RequestInit): Promise<ApiResponse<T> | null> => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(endpoint, {
        ...options,
        headers: {
          "Content-Type": "application/json",
          ...options?.headers,
        },
      })

      if (!response.ok) {
        const errorData = await response.json()
        setError(errorData.error || `Error: ${response.status}`)
        return null
      }

      const data = await response.json()
      return data
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An error occurred"
      setError(errorMessage)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  return { request, loading, error }
}
