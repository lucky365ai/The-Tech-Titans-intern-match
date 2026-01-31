import type React from "react"

import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import Link from "next/link"
import { StudentLayoutClient } from "./student-layout-client"

export default async function StudentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const userType = user.user_metadata?.user_type
  if (userType !== "student") {
    redirect("/company/profile")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center flex-shrink-0">
              <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-[#28F7FF] via-[#C77CFF] to-[#3CFFB5] bg-clip-text text-transparent">
                InternMatch
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex gap-4 items-center">
              <Link href="/student/profile" className="text-sm hover:text-primary whitespace-nowrap">
                Profile
              </Link>
              <Link href="/student/applications" className="text-sm hover:text-primary whitespace-nowrap">
                Applications
              </Link>
              <Link href="/student/recommendations" className="text-sm hover:text-primary whitespace-nowrap">
                Recommendations
              </Link>
              <Link href="/student/messages" className="text-sm hover:text-primary whitespace-nowrap">
                Messages
              </Link>
              <Link href="/internships" className="text-sm hover:text-primary whitespace-nowrap">
                Explore
              </Link>
              <StudentLayoutClient />
            </div>

            {/* Mobile Navigation - Simplified */}
            <div className="flex md:hidden gap-2 items-center">
              <Link href="/internships" className="text-xs hover:text-primary px-2 py-1">
                Explore
              </Link>
              <StudentLayoutClient />
            </div>
          </div>

          {/* Mobile Menu Links */}
          <div className="flex md:hidden gap-3 mt-3 overflow-x-auto pb-2">
            <Link href="/student/profile" className="text-xs hover:text-primary whitespace-nowrap px-2 py-1">
              Profile
            </Link>
            <Link href="/student/applications" className="text-xs hover:text-primary whitespace-nowrap px-2 py-1">
              Applications
            </Link>
            <Link href="/student/recommendations" className="text-xs hover:text-primary whitespace-nowrap px-2 py-1">
              Recommendations
            </Link>
            <Link href="/student/messages" className="text-xs hover:text-primary whitespace-nowrap px-2 py-1">
              Messages
            </Link>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-12">{children}</main>
    </div>
  )
}
