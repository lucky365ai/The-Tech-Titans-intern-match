"use client"

import type React from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { PasswordInput } from "@/components/ui/password-input"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { ArrowLeft } from "lucide-react"

export default function ResetPasswordPage() {
  const router = useRouter()
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isValidSession, setIsValidSession] = useState(false)
  const [isCheckingSession, setIsCheckingSession] = useState(true)

  useEffect(() => {
    const checkSession = async () => {
      const supabase = createClient()
      console.log("[v0] Reset password - checking session")

      const {
        data: { session },
      } = await supabase.auth.getSession()

      console.log("[v0] Reset password - session exists:", !!session)

      if (!session) {
        console.log("[v0] Reset password - no valid session, redirecting to login")
        router.push("/auth/login?error=invalid_reset_link")
        return
      }

      setIsValidSession(true)
      setIsCheckingSession(false)
    }

    checkSession()
  }, [router])

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()

    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }

    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    try {
      console.log("[v0] Reset password - updating password")

      const { error } = await supabase.auth.updateUser({
        password: password,
      })

      if (error) {
        console.error("[v0] Password update error:", error)
        throw error
      }

      console.log("[v0] Password updated successfully")
      router.push("/auth/login?message=password_updated")
    } catch (error: unknown) {
      console.error("[v0] Password update exception:", error)
      setError(error instanceof Error ? error.message : "Failed to update password. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (isCheckingSession) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  if (!isValidSession) {
    return null
  }

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center p-4 sm:p-6 md:p-10 relative">
      <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]"></div>

      <Link
        href="/auth/login"
        className="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-2 text-white hover:text-white/80 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm font-medium">Back to Login</span>
      </Link>

      <div className="w-full max-w-md relative z-10">
        <div className="flex items-center justify-center mb-6 sm:mb-8">
          <span className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-[#28F7FF] via-[#C77CFF] to-[#3CFFB5] bg-clip-text text-transparent neon-text-cyan">
            InternMatch
          </span>
        </div>

        <Card className="shadow-premium-lg border-0">
          <CardHeader className="space-y-2">
            <CardTitle className="text-2xl sm:text-3xl text-center">Set New Password</CardTitle>
            <CardDescription className="text-center text-sm sm:text-base">
              Enter your new password below
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleResetPassword} className="space-y-4 sm:space-y-6">
              <div className="space-y-2">
                <Label htmlFor="password">New Password</Label>
                <PasswordInput
                  id="password"
                  placeholder="Min. 6 characters"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <PasswordInput
                  id="confirmPassword"
                  placeholder="Re-enter your password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="h-11"
                />
              </div>

              {error && (
                <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                  <p className="text-sm text-destructive">{error}</p>
                </div>
              )}

              <Button type="submit" className="w-full h-11" disabled={isLoading}>
                {isLoading ? "Updating..." : "Update Password"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
