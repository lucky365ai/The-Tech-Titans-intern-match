"use client"

import { createClient } from "@/lib/supabase/client"
import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Download, Mail } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

interface Application {
  id: string
  student_id: string
  internship_id: string
  status: string
  match_score: number
  cover_letter: string
  feedback: string
  created_at: string
  updated_at: string
  students: {
    first_name: string
    last_name: string
    email: string
    university: string
    graduation_year: number
    resume_url: string
    bio: string
  }
  internships: {
    title: string
    description: string
  }
  skills?: Array<{
    skill_name: string
    proficiency_level: string
  }>
}

export default function ApplicationDetailPage() {
  const router = useRouter()
  const params = useParams()
  const { toast } = useToast()
  const applicationId = params.id as string

  const [application, setApplication] = useState<Application | null>(null)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [feedback, setFeedback] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("")

  useEffect(() => {
    loadApplication()
  }, [])

  const loadApplication = async () => {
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
          students (
            first_name,
            last_name,
            email,
            university,
            graduation_year,
            resume_url,
            bio
          ),
          internships (title, description)
        `)
        .eq("id", applicationId)
        .single()

      if (error) throw error

      // Verify company ownership
      const { data: internship } = await supabase
        .from("internships")
        .select("company_id")
        .eq("id", data.internship_id)
        .single()

      if (internship?.company_id !== user.id) {
        router.push("/company/applications")
        return
      }

      // Load student skills
      const { data: skills } = await supabase
        .from("skills")
        .select("skill_name, proficiency_level")
        .eq("student_id", data.student_id)

      setApplication({
        ...data,
        skills: skills || [],
      })
      setSelectedStatus(data.status)
      setFeedback(data.feedback || "")
    } catch (error) {
      console.error("Error loading application:", error)
      toast({
        title: "Error",
        description: "Failed to load application",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleStatusUpdate = async () => {
    if (!application || selectedStatus === application.status) return

    setUpdating(true)
    try {
      const response = await fetch(`/api/applications/${applicationId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: selectedStatus,
          feedback,
        }),
      })

      if (!response.ok) throw new Error("Failed to update")

      toast({
        title: "Success",
        description: "Application status updated",
      })

      loadApplication()
    } catch (error) {
      console.error("Error updating status:", error)
      toast({
        title: "Error",
        description: "Failed to update application status",
        variant: "destructive",
      })
    } finally {
      setUpdating(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  if (!application) {
    return (
      <div className="space-y-6">
        <Link href="/company/applications" className="flex items-center gap-2 text-primary hover:underline">
          <ArrowLeft className="w-4 h-4" />
          Back to Applications
        </Link>
        <Card>
          <CardContent className="pt-8 text-center py-12">
            <p className="text-muted-foreground">Application not found</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const statusColors = {
    applied: "secondary",
    reviewed: "blue",
    shortlisted: "accent",
    rejected: "destructive",
    accepted: "success",
    withdrawn: "outline",
  } as const

  return (
    <div className="space-y-6">
      {/* Header */}
      <Link href="/company/applications" className="flex items-center gap-2 text-primary hover:underline">
        <ArrowLeft className="w-4 h-4" />
        Back to Applications
      </Link>

      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">
            {application.students.first_name} {application.students.last_name}
          </h1>
          <p className="text-muted-foreground">{application.internships.title}</p>
        </div>
        <Badge variant={statusColors[application.status as keyof typeof statusColors]}>{application.status}</Badge>
      </div>

      {/* Main Content */}
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Student Info */}
          <Card>
            <CardHeader>
              <CardTitle>Student Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <a href={`mailto:${application.students.email}`} className="text-primary hover:underline">
                    {application.students.email}
                  </a>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">University</p>
                  <p className="font-medium">{application.students.university}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Graduation Year</p>
                  <p className="font-medium">{application.students.graduation_year}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Match Score</p>
                  <p className="font-medium text-lg">{application.match_score}%</p>
                </div>
              </div>

              {application.students.bio && (
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Bio</p>
                  <p className="text-sm">{application.students.bio}</p>
                </div>
              )}

              {application.students.resume_url && (
                <a
                  href={application.students.resume_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:underline"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              )}
            </CardContent>
          </Card>

          {/* Skills */}
          {application.skills && application.skills.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {application.skills.map((skill) => (
                    <div key={skill.skill_name} className="flex items-center justify-between p-2 bg-secondary rounded">
                      <span className="text-sm font-medium">{skill.skill_name}</span>
                      <Badge variant="outline" className="text-xs">
                        {skill.proficiency_level}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Cover Letter */}
          {application.cover_letter && (
            <Card>
              <CardHeader>
                <CardTitle>Cover Letter</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-wrap text-sm leading-relaxed">{application.cover_letter}</p>
              </CardContent>
            </Card>
          )}

          {/* Application Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Timeline</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>
                <span className="text-muted-foreground">Applied:</span>{" "}
                {new Date(application.created_at).toLocaleString()}
              </p>
              <p>
                <span className="text-muted-foreground">Last Updated:</span>{" "}
                {new Date(application.updated_at).toLocaleString()}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Status Update */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Update Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Status</label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-input rounded-md text-sm"
                >
                  <option value="applied">Applied</option>
                  <option value="reviewed">Reviewed</option>
                  <option value="shortlisted">Shortlisted</option>
                  <option value="accepted">Accepted</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <Button
                onClick={handleStatusUpdate}
                disabled={updating || selectedStatus === application.status}
                className="w-full"
              >
                {updating ? "Updating..." : "Update Status"}
              </Button>
            </CardContent>
          </Card>

          {/* Feedback */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Feedback</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Textarea
                placeholder="Add feedback for the student..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="min-h-24 text-sm"
              />
            </CardContent>
          </Card>

          {/* Contact */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Contact</CardTitle>
            </CardHeader>
            <CardContent>
              <a
                href={`mailto:${application.students.email}`}
                className="inline-flex items-center gap-2 w-full justify-center px-3 py-2 border border-input rounded-md hover:bg-secondary"
              >
                <Mail className="w-4 h-4" />
                Send Email
              </a>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
