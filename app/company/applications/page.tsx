"use client"

import { createClient } from "@/lib/supabase/client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { ChevronRight, Search } from "lucide-react"

interface Application {
  id: string
  student_id: string
  status: string
  match_score: number
  created_at: string
  internships: {
    title: string
  }
  students: {
    first_name: string
    last_name: string
    email: string
  }
}

type FilterStatus = "all" | "applied" | "reviewed" | "shortlisted" | "accepted" | "rejected"
type SortBy = "recent" | "oldest" | "highest-score" | "lowest-score"

export default function ApplicationsPage() {
  const router = useRouter()
  const [applications, setApplications] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("all")
  const [sortBy, setSortBy] = useState<SortBy>("recent")
  const [searchQuery, setSearchQuery] = useState("")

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

      const { data: internships, error: intError } = await supabase
        .from("internships")
        .select("id")
        .eq("company_id", user.id)

      if (intError) throw intError

      const internshipIds = internships?.map((i) => i.id) || []

      if (internshipIds.length === 0) {
        setApplications([])
        setLoading(false)
        return
      }

      const { data, error } = await supabase
        .from("applications")
        .select(`
          *,
          internships!inner (title),
          students (first_name, last_name, email)
        `)
        .in("internship_id", internshipIds)
        .order("created_at", { ascending: false })

      if (error) throw error
      console.log("[v0] Loaded applications:", data?.length || 0)
      setApplications(data || [])
    } catch (error) {
      console.error("[v0] Error loading applications:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredApplications = applications
    .filter((app) => {
      if (filterStatus !== "all" && app.status !== filterStatus) return false
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        return (
          `${app.students.first_name} ${app.students.last_name}`.toLowerCase().includes(query) ||
          app.students.email.toLowerCase().includes(query) ||
          app.internships.title.toLowerCase().includes(query)
        )
      }
      return true
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        case "highest-score":
          return (b.match_score || 0) - (a.match_score || 0)
        case "lowest-score":
          return (a.match_score || 0) - (b.match_score || 0)
        case "recent":
        default:
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      }
    })

  const statusCounts = {
    all: applications.length,
    applied: applications.filter((a) => a.status === "applied").length,
    reviewed: applications.filter((a) => a.status === "reviewed").length,
    shortlisted: applications.filter((a) => a.status === "shortlisted").length,
    accepted: applications.filter((a) => a.status === "accepted").length,
    rejected: applications.filter((a) => a.status === "rejected").length,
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
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Applications Received</h1>
        <p className="text-muted-foreground">Review and manage student applications</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
        {(["all", "applied", "reviewed", "shortlisted", "accepted", "rejected"] as const).map((status) => (
          <Button
            key={status}
            variant={filterStatus === status ? "default" : "outline"}
            onClick={() => setFilterStatus(status)}
            className="text-xs sm:text-sm"
          >
            <span className="capitalize">{status}</span>
            <span className="ml-1 text-xs opacity-70">({statusCounts[status]})</span>
          </Button>
        ))}
      </div>

      {/* Search and Sort */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by student name, email, or position..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortBy)}
          className="px-3 py-2 border border-input rounded-md text-sm bg-background"
        >
          <option value="recent">Most Recent</option>
          <option value="oldest">Oldest</option>
          <option value="highest-score">Highest Score</option>
          <option value="lowest-score">Lowest Score</option>
        </select>
      </div>

      {/* Applications List */}
      {filteredApplications.length > 0 ? (
        <div className="grid gap-3">
          {filteredApplications.map((app) => (
            <Link key={app.id} href={`/company/applications/${app.id}`}>
              <Card className="hover:bg-secondary/50 cursor-pointer transition-colors">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">
                          {app.students.first_name} {app.students.last_name}
                        </p>
                        <p className="text-sm text-muted-foreground truncate">{app.internships.title}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 ml-4">
                    {app.match_score && (
                      <div className="text-right">
                        <p className="font-medium">{app.match_score}%</p>
                        <p className="text-xs text-muted-foreground">Match</p>
                      </div>
                    )}
                    <Badge>{app.status}</Badge>
                    <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="pt-8 text-center py-12">
            <p className="text-muted-foreground">
              {applications.length === 0 ? "No applications received yet" : "No applications match your filters"}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
