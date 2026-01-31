"use client"

import { createClient } from "@/lib/supabase/client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { calculateInternshipMatch, rankInternships } from "@/lib/matching/engine"
import type { InternshipMatch } from "@/lib/matching/engine"
import { AlertCircle, TrendingUp } from "lucide-react"
import { formatStipend } from "@/lib/utils/currency"

interface StudentData {
  id: string
  first_name: string
  last_name: string
  gpa: number | null
}

interface SkillData {
  skill_name: string
  proficiency_level: string
}

interface InternshipData {
  id: string
  title: string
  description: string
  location: string
  internship_type: string
  required_skills: string[]
  required_gpa: number
  stipend_min: number
  stipend_max: number
  currency: string
  duration_weeks: number
  companies: {
    company_name: string
    industry: string
  }
}

export default function RecommendationsPage() {
  const router = useRouter()
  const [studentData, setStudentData] = useState<StudentData | null>(null)
  const [skills, setSkills] = useState<SkillData[]>([])
  const [gpa, setGpa] = useState<number | null>(null)
  const [recommendations, setRecommendations] = useState<InternshipMatch[]>([])
  const [internshipDetails, setInternshipDetails] = useState<Record<string, InternshipData>>({})
  const [loading, setLoading] = useState(true)
  const [appliedIds, setAppliedIds] = useState<string[]>([])

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push("/auth/login")
        return
      }

      console.log("[v0] Loading recommendations data for user:", user.id)

      const { data: studentData, error: studentError } = await supabase
        .from("students")
        .select("id, first_name, last_name, gpa")
        .eq("id", user.id)
        .single()

      if (studentError) {
        console.error("[v0] Error loading student data:", studentError.message)
      }

      console.log("[v0] Student data loaded:", studentData)
      setStudentData(studentData || null)

      const { data: skillsData, error: skillsError } = await supabase
        .from("skills")
        .select("skill_name, proficiency_level")
        .eq("student_id", user.id)

      if (skillsError) {
        console.error("[v0] Error loading skills:", skillsError.message)
      }

      console.log("[v0] Skills loaded:", skillsData?.length || 0, "skills")
      console.log(
        "[v0] Student skill names:",
        skillsData?.map((s) => s.skill_name),
      )
      setSkills(skillsData || [])

      const studentGPA = studentData?.gpa || null
      setGpa(studentGPA)
      console.log("[v0] Student GPA:", studentGPA)

      const { data: internshipsData } = await supabase
        .from("internships")
        .select(`
          id,
          title,
          description,
          location,
          internship_type,
          required_skills,
          required_gpa,
          stipend_min,
          stipend_max,
          currency,
          duration_weeks,
          companies (
            company_name,
            industry
          )
        `)
        .order("created_at", { ascending: false })

      console.log("[v0] Internships loaded:", internshipsData?.length || 0)
      if (internshipsData && internshipsData.length > 0) {
        console.log("[v0] Sample internship required_skills:", {
          title: internshipsData[0].title,
          required_skills: internshipsData[0].required_skills,
          type: typeof internshipsData[0].required_skills,
          isArray: Array.isArray(internshipsData[0].required_skills),
        })
      }

      const { data: applicationsData } = await supabase
        .from("applications")
        .select("internship_id")
        .eq("student_id", user.id)

      const appliedIds = applicationsData?.map((a) => a.internship_id) || []
      setAppliedIds(appliedIds)

      if (internshipsData && skillsData) {
        console.log("[v0] Calculating matches for", internshipsData.length, "internships")

        const matches = internshipsData.map((internship) => {
          const match = calculateInternshipMatch(skillsData, studentGPA, {
            id: internship.id,
            required_skills: internship.required_skills,
            required_gpa: internship.required_gpa,
            title: internship.title,
          })

          console.log("[v0] Match calculated:", {
            internshipTitle: internship.title,
            requiredSkills: internship.required_skills,
            matchScore: match.matchScore,
            matchedSkills: match.skillMatch.matchedSkills,
            missingSkills: match.skillMatch.missingSkills,
          })

          return match
        })

        console.log(
          "[v0] Match scores:",
          matches.map((m) => ({ id: m.internshipId, score: m.matchScore })),
        )

        const ranked = rankInternships(matches, appliedIds)
        console.log(
          "[v0] Top 10 recommendations:",
          ranked.slice(0, 10).map((r) => r.matchScore),
        )

        setRecommendations(ranked.slice(0, 10))

        const detailsMap: Record<string, InternshipData> = {}
        internshipsData.forEach((i) => {
          detailsMap[i.id] = i
        })
        setInternshipDetails(detailsMap)
      }
    } catch (error) {
      console.error("[v0] Error loading recommendations:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-primary" />
          <h1 className="text-3xl font-bold">Your Recommendations</h1>
        </div>
        <p className="text-muted-foreground">
          {skills.length === 0 ? (
            <>Add skills to get personalized recommendations</>
          ) : (
            <>Based on {skills.length} of your skills and GPA, here are the best matches for you</>
          )}
        </p>
      </div>

      {skills.length === 0 && (
        <Card className="border-accent bg-accent/5">
          <CardContent className="pt-6 flex items-start gap-4">
            <AlertCircle className="w-5 h-5 text-accent-foreground flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium mb-2">Add your skills to improve recommendations</p>
              <p className="text-sm text-muted-foreground mb-4">
                The more skills you add, the better we can match you with relevant internships.
              </p>
              <Button asChild variant="outline" size="sm">
                <Link href="/student/skills">Add Skills</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* GPA Warning Message */}
      {skills.length > 0 && (!gpa || gpa === 0) && (
        <Card className="border-yellow-600/30 bg-yellow-600/10">
          <CardContent className="pt-6 flex items-start gap-4">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium mb-2">Add your GPA for better matches</p>
              <p className="text-sm text-muted-foreground mb-4">
                Many internships have GPA requirements. Adding your GPA (1-10 scale) will improve your match scores.
              </p>
              <Button asChild variant="outline" size="sm">
                <Link href="/student/profile">Add GPA to Profile</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recommendations */}
      {recommendations.length > 0 ? (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">Showing {recommendations.length} personalized recommendations</p>

          {recommendations.map((match, index) => {
            const internship = internshipDetails[match.internshipId]
            if (!internship) return null

            return (
              <Card key={match.internshipId} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-muted-foreground w-6">#{index + 1}</span>
                        <CardTitle className="text-xl">{internship.title}</CardTitle>
                      </div>
                      <CardDescription>
                        {internship.companies.company_name} • {internship.location}
                      </CardDescription>
                    </div>
                    <div className="text-right space-y-2">
                      <div className="text-3xl font-bold text-primary">{match.matchScore}%</div>
                      <p className="text-xs text-muted-foreground">Skill Match</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Match Reasons */}
                  <div>
                    <p className="text-sm font-medium mb-2">Why this match:</p>
                    <ul className="space-y-1">
                      {match.matchReasons.map((reason, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skill Match Details */}
                  {match.skillMatch.matchedSkills.length > 0 && (
                    <div>
                      <p className="text-sm font-medium mb-2">Matched Skills</p>
                      <div className="flex flex-wrap gap-2">
                        {match.skillMatch.matchedSkills.map((skill) => (
                          <Badge
                            key={skill}
                            className="bg-green-600/20 text-green-700 dark:text-green-300 border-green-600/30"
                          >
                            ✓ {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Missing Skills */}
                  {match.skillMatch.missingSkills.length > 0 && (
                    <div>
                      <p className="text-sm font-medium mb-2">Skills to Learn</p>
                      <div className="flex flex-wrap gap-2">
                        {match.skillMatch.missingSkills.map((skill) => (
                          <Badge key={skill} variant="outline">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Details */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm border-t pt-4">
                    <div>
                      <p className="text-muted-foreground">Duration</p>
                      <p className="font-medium">{internship.duration_weeks} weeks</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Type</p>
                      <p className="font-medium capitalize">{internship.internship_type}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Stipend</p>
                      <p className="font-medium">
                        {formatStipend(internship.stipend_min, internship.stipend_max, internship.currency as any)}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Industry</p>
                      <p className="font-medium">{internship.companies.industry}</p>
                    </div>
                  </div>

                  <Button asChild className="w-full">
                    <Link href={`/internships/${match.internshipId}`}>View & Apply</Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="pt-8 text-center py-12">
            <p className="text-muted-foreground mb-4">
              No recommendations available yet. Check back later for personalized matches!
            </p>
            <Button asChild variant="outline">
              <Link href="/internships">Browse All Internships</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
