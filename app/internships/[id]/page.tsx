"use client"

import type React from "react"

import { createClient } from "@/lib/supabase/client"
import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft } from "lucide-react"
import { formatStipend } from "@/lib/utils/currency"

interface Internship {
  id: string
  title: string
  description: string
  location: string
  internship_type: string
  duration_weeks: number
  stipend_min: number
  stipend_max: number
  currency: string
  required_skills: string[]
  required_gpa: number
  start_date: string
  applications_count: number
  company_id: string
  created_at: string
  companies: {
    id: string
    company_name: string
    industry: string
    location: string
    website: string
    description: string
  }
}

interface Application {
  id: string
  status: string
}

export default function InternshipDetailPage() {
  const router = useRouter()
  const params = useParams()
  const { toast } = useToast()
  const internshipId = params.id as string

  const [internship, setInternship] = useState<Internship | null>(null)
  const [loading, setLoading] = useState(true)
  const [applying, setApplying] = useState(false)
  const [showApplicationForm, setShowApplicationForm] = useState(false)
  const [coverLetter, setCoverLetter] = useState("")
  const [userId, setUserId] = useState<string | null>(null)
  const [existingApplication, setExistingApplication] = useState<Application | null>(null)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (user) {
        setUserId(user.id)
        // Check if already applied
        const { data: appData } = await supabase
          .from("applications")
          .select("*")
          .eq("student_id", user.id)
          .eq("internship_id", internshipId)
          .single()

        if (appData) {
          setExistingApplication(appData)
        }
      }

      const { data, error } = await supabase
        .from("internships")
        .select(`
          *,
          companies (
            id,
            company_name,
            industry,
            location,
            website,
            description
          )
        `)
        .eq("id", internshipId)
        .single()

      if (error) throw error
      setInternship(data)
    } catch (error) {
      console.error("Error loading internship:", error)
      toast({
        title: "Error",
        description: "Failed to load internship details",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] handleApply called")

    if (!userId) {
      console.log("[v0] No userId, redirecting to login")
      router.push("/auth/login")
      return
    }

    console.log("[v0] Submitting application", { userId, internshipId, coverLetter })
    setApplying(true)

    try {
      const supabase = createClient()

      const { data, error } = await supabase
        .from("applications")
        .insert({
          student_id: userId,
          internship_id: internshipId,
          cover_letter: coverLetter,
          status: "applied",
        })
        .select()
        .single()

      if (error) {
        console.error("[v0] Application insert error:", error)
        throw error
      }

      console.log("[v0] Application submitted successfully:", data)

      toast({
        title: "Success",
        description: "Application submitted successfully!",
      })

      setShowApplicationForm(false)
      setCoverLetter("")
      loadData()

      setTimeout(() => {
        router.push("/student/applications")
      }, 1000)
    } catch (error) {
      console.error("[v0] Error submitting application:", error)
      toast({
        title: "Error",
        description: "Failed to submit application. Please try again.",
        variant: "destructive",
      })
    } finally {
      setApplying(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <nav className="border-b sticky top-0 bg-background/95 backdrop-blur">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Link href="/internships" className="flex items-center gap-2 text-primary hover:underline">
              <ArrowLeft className="w-4 h-4" />
              Back to Internships
            </Link>
          </div>
        </nav>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    )
  }

  if (!internship) {
    return (
      <div className="min-h-screen bg-background">
        <nav className="border-b">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Link href="/internships" className="flex items-center gap-2 text-primary hover:underline">
              <ArrowLeft className="w-4 h-4" />
              Back to Internships
            </Link>
          </div>
        </nav>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Card>
            <CardContent className="pt-8 text-center py-12">
              <p className="text-muted-foreground">Internship not found</p>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b sticky top-0 bg-background/95 backdrop-blur">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/internships" className="flex items-center gap-2 text-primary hover:underline">
            <ArrowLeft className="w-4 h-4" />
            Back to Internships
          </Link>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{internship.title}</h1>
                  <p className="text-lg text-muted-foreground">{internship.companies.company_name}</p>
                </div>
                <Badge>{internship.internship_type}</Badge>
              </div>
            </div>

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>About This Role</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-wrap text-sm leading-relaxed">{internship.description}</p>
              </CardContent>
            </Card>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Duration</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">{internship.duration_weeks}</p>
                  <p className="text-sm text-muted-foreground">weeks</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Location</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-medium">{internship.location}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Stipend (Monthly)</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-medium">
                    {formatStipend(internship.stipend_min, internship.stipend_max, internship.currency as any)}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Start Date</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-medium">
                    {internship.start_date ? new Date(internship.start_date).toLocaleDateString() : "Flexible"}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Requirements */}
            <Card>
              <CardHeader>
                <CardTitle>Requirements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {internship.required_skills && internship.required_skills.length > 0 && (
                  <div>
                    <h3 className="font-medium mb-2">Required Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {internship.required_skills.map((skill) => (
                        <Badge key={skill}>{skill}</Badge>
                      ))}
                    </div>
                  </div>
                )}

                {internship.required_gpa && (
                  <div>
                    <h3 className="font-medium">Minimum GPA</h3>
                    <p className="text-sm">{internship.required_gpa}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Company Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">About Company</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-medium text-lg">{internship.companies.company_name}</p>
                  <p className="text-sm text-muted-foreground">{internship.companies.industry}</p>
                </div>

                {internship.companies.description && (
                  <p className="text-sm line-clamp-3">{internship.companies.description}</p>
                )}

                {internship.companies.website && (
                  <a
                    href={internship.companies.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline text-sm"
                  >
                    Visit Website
                  </a>
                )}
              </CardContent>
            </Card>

            {/* Application Status/Button */}
            {existingApplication ? (
              <Card className="border-accent">
                <CardHeader>
                  <CardTitle className="text-base">Application Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge>{existingApplication.status}</Badge>
                  <p className="text-sm text-muted-foreground mt-2">You have already applied to this internship</p>
                </CardContent>
              </Card>
            ) : (
              <>
                {!showApplicationForm ? (
                  <Button onClick={() => setShowApplicationForm(true)} size="lg" className="w-full">
                    Apply Now
                  </Button>
                ) : (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Submit Application</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleApply} className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="coverLetter">Cover Letter (optional)</Label>
                          <Textarea
                            id="coverLetter"
                            placeholder="Tell us why you're interested in this role..."
                            value={coverLetter}
                            onChange={(e) => setCoverLetter(e.target.value)}
                            className="min-h-24"
                          />
                        </div>

                        <div className="flex gap-2">
                          <Button type="submit" disabled={applying} className="flex-1">
                            {applying ? "Submitting..." : "Submit"}
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => {
                              setShowApplicationForm(false)
                              setCoverLetter("")
                            }}
                          >
                            Cancel
                          </Button>
                        </div>
                      </form>
                    </CardContent>
                  </Card>
                )}
              </>
            )}

            {/* Info Card */}
            <Card>
              <CardContent className="pt-6">
                <p className="text-xs text-muted-foreground">{internship.applications_count} students have applied</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
