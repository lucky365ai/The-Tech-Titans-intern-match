import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get("code")
  const origin = requestUrl.origin

  console.log("[v0] Auth callback - code received:", !!code)

  if (code) {
    const supabase = await createClient()

    try {
      const { data, error } = await supabase.auth.exchangeCodeForSession(code)

      if (error) {
        console.error("[v0] Auth callback error:", error)
        return NextResponse.redirect(`${origin}/auth/login?error=verification_failed`)
      }

      console.log("[v0] Auth callback success - user:", data.user?.email)

      // Get user type from metadata to route correctly
      const userType = data.user?.user_metadata?.user_type

      if (userType === "student" || userType === "company") {
        return NextResponse.redirect(`${origin}/dashboard`)
      }

      return NextResponse.redirect(`${origin}/dashboard`)
    } catch (error) {
      console.error("[v0] Auth callback exception:", error)
      return NextResponse.redirect(`${origin}/auth/login?error=verification_error`)
    }
  }

  // No code provided, redirect to login
  console.log("[v0] Auth callback - no code provided")
  return NextResponse.redirect(`${origin}/auth/login`)
}
