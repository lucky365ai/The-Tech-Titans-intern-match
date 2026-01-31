"use client"

import { createClient } from "@/lib/supabase/client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface Application {
  id: string
  internship_id: string
  status: string
  match_score: number
  created_at: string
  internships: {
    id: string
    title: string
    company_id: string
    location: string
    companies: {
      company_name: string
    }
  }
}

type SortBy = "recent" | "oldest" | "highest-score"

export default function ApplicationsPage() {
  const router = useRouter()
  const [applications, setApplications] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState<SortBy>("recent")

  useEffect(() => {
    loadApplications()
  }, [])

  const loadApplications = async () => {
    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push("/auth/login")
        return
      }

      const { data, error } = await supabase
        .from("applications")
        .select(`
          *,
          internships (
            id,
            title,
            company_id,
            location,
            companies (
              company_name
            )
          )
        `)
        .eq("student_id", user.id)
        .order("created_at", { ascending: false })

      if (error) throw error
      setApplications(data || [])
    } catch (error) {
      console.error("Error loading applications:", error)
    } finally {
      setLoading(false)
    }
  }

  const sortedApplications = [...applications].sort((a, b) => {
    switch (sortBy) {
      case "oldest":
        return new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
      case "highest-score":
        return (b.match_score || 0) - (a.match_score || 0)
      case "recent":
      default:
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    }
  })

  const groupedApps = {
    accepted: sortedApplications.filter((a) => a.status === "accepted"),
    shortlisted: sortedApplications.filter((a) => a.status === "shortlisted"),
    reviewed: sortedApplications.filter((a) => a.status === "reviewed"),
    applied: sortedApplications.filter((a) => a.status === "applied"),
    rejected: sortedApplications.filter((a) => a.status === "rejected"),
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Applications</h1>
          <p className="text-muted-foreground">Track your internship applications</p>
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortBy)}
          className="px-3 py-2 border border-input rounded-md text-sm bg-background"
        >
          <option value="recent">Most Recent</option>
          <option value="oldest">Oldest</option>
          <option value="highest-score">Highest Score</option>
        </select>
      </div>

      {applications.length > 0 ? (
        <div className="space-y-6">
          {/* Accepted */}
          {groupedApps.accepted.length > 0 && (
            <div>
              <h2 className="font-semibold mb-3 text-green-600">Accepted ({groupedApps.accepted.length})</h2>
              <div className="grid gap-3">
                {groupedApps.accepted.map((app) => (
                  <ApplicationCard key={app.id} app={app} />
                ))}
              </div>
            </div>
          )}

          {/* Shortlisted */}
          {groupedApps.shortlisted.length > 0 && (
            <div>
              <h2 className="font-semibold mb-3 text-blue-600">Shortlisted ({groupedApps.shortlisted.length})</h2>
              <div className="grid gap-3">
                {groupedApps.shortlisted.map((app) => (
                  <ApplicationCard key={app.id} app={app} />
                ))}
              </div>
            </div>
          )}

          {/* Reviewed */}
          {groupedApps.reviewed.length > 0 && (
            <div>
              <h2 className="font-semibold mb-3 text-purple-600">Reviewed ({groupedApps.reviewed.length})</h2>
              <div className="grid gap-3">
                {groupedApps.reviewed.map((app) => (
                  <ApplicationCard key={app.id} app={app} />
                ))}
              </div>
            </div>
          )}

          {/* Applied */}
          {groupedApps.applied.length > 0 && (
            <div>
              <h2 className="font-semibold mb-3 text-gray-600">Applied ({groupedApps.applied.length})</h2>
              <div className="grid gap-3">
                {groupedApps.applied.map((app) => (
                  <ApplicationCard key={app.id} app={app} />
                ))}
              </div>
            </div>
          )}

          {/* Rejected */}
          {groupedApps.rejected.length > 0 && (
            <div>
              <h2 className="font-semibold mb-3 text-red-600">Rejected ({groupedApps.rejected.length})</h2>
              <div className="grid gap-3">
                {groupedApps.rejected.map((app) => (
                  <ApplicationCard key={app.id} app={app} />
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <Card>
          <CardContent className="pt-8 text-center py-12">
            <p className="text-muted-foreground mb-4">You haven't applied to any internships yet</p>
            <Link href="/internships">
              <Button>Browse Internships</Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function ApplicationCard({ app }: { app: Application }) {
  const statusColors = {
    applied: "secondary",
    reviewed: "default",
    shortlisted: "accent",
    rejected: "destructive",
    accepted: "default",
  } as const

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <Link href={`/internships/${app.internship_id}`} className="hover:text-primary">
              <p className="font-medium hover:underline">{app.internships.title}</p>
            </Link>
            <p className="text-sm text-muted-foreground">
              {app.internships.companies.company_name} • {app.internships.location}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Applied on {new Date(app.created_at).toLocaleDateString()}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {app.match_score && (
              <div className="text-right">
                <p className="text-sm font-medium">{app.match_score}%</p>
                <p className="text-xs text-muted-foreground">Match</p>
              </div>
            )}
            <Badge variant={statusColors[app.status as keyof typeof statusColors]}>{app.status}</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
