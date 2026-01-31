"use client"

import type React from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { useState } from "react"
import { ArrowLeft, CheckCircle2 } from "lucide-react"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    try {
      const redirectUrl = `${window.location.origin}/auth/reset-password`
      console.log("[v0] Forgot password - sending reset email to:", email)
      console.log("[v0] Forgot password - redirect URL:", redirectUrl)

      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: redirectUrl,
      })

      if (error) {
        console.error("[v0] Password reset error:", error)
        throw error
      }

      console.log("[v0] Password reset email sent successfully")
      setSuccess(true)
    } catch (error: unknown) {
      console.error("[v0] Password reset exception:", error)
      setError(error instanceof Error ? error.message : "Failed to send reset email. Please try again.")
    } finally {
      setIsLoading(false)
    }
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
            <CardTitle className="text-2xl sm:text-3xl text-center">Reset Password</CardTitle>
            <CardDescription className="text-center text-sm sm:text-base">
              {success ? "Check your email" : "Enter your email to receive a reset link"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {success ? (
              <div className="space-y-6 text-center">
                <div className="flex justify-center">
                  <CheckCircle2 className="w-16 h-16 text-green-500" />
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    We've sent a password reset link to <strong className="break-all">{email}</strong>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Please check your inbox and follow the instructions to reset your password.
                  </p>
                  <p className="text-xs text-muted-foreground mt-4">
                    Don't see the email? Check your spam folder or try again.
                  </p>
                </div>
                <Link href="/auth/login">
                  <Button className="w-full">Back to Login</Button>
                </Link>
              </div>
            ) : (
              <form onSubmit={handleResetPassword} className="space-y-4 sm:space-y-6">
                <div className="space-y-2">
                  <Label className="text-accent-foreground" htmlFor="email">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11"
                  />
                </div>

                {error && (
                  <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                    <p className="text-sm text-destructive">{error}</p>
                  </div>
                )}

                <Button type="submit" className="w-full h-11" disabled={isLoading}>
                  {isLoading ? "Sending..." : "Send Reset Link"}
                </Button>

                <div className="text-center text-sm">
                  Remember your password?{" "}
                  <Link href="/auth/login" className="font-semibold text-primary hover:underline">
                    Sign in instead
                  </Link>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
