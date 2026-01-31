"use client"

import type React from "react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { updateStudentProfile, getOrCreateStudentProfile } from "@/app/actions/profiles"

interface StudentProfile {
  id: string
  first_name: string
  last_name: string
  email: string
  bio: string
  phone: string
  location: string
  university: string
  graduation_year: number | null
  gpa: number | null
  resume_url: string
}

export default function StudentProfilePage() {
  const router = useRouter()
  const { toast } = useToast()
  const [profile, setProfile] = useState<StudentProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [resumeUploading, setResumeUploading] = useState(false)

  useEffect(() => {
    loadProfile()
  }, [])

  const loadProfile = async () => {
    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push("/auth/login")
        return
      }

      const result = await getOrCreateStudentProfile()

      if (result.error) {
        throw new Error(result.error)
      }

      if (result.data) {
        setProfile(result.data)
      }
    } catch (error) {
      console.error("[v0] Error loading profile:", error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to load profile",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSaveProfile = async () => {
    if (!profile) return

    if (profile.gpa !== null && (profile.gpa < 1 || profile.gpa > 10)) {
      console.log("[v0] Client-side GPA validation failed:", profile.gpa)
      toast({
        title: "Error",
        description: "GPA must be between 1.0 and 10.0",
        variant: "destructive",
      })
      return
    }

    setSaving(true)
    try {
      if (profile.gpa !== null) {
        console.log("[v0] Note: GPA value will be saved after database migration is run")
      }

      const result = await updateStudentProfile({
        first_name: profile.first_name || "",
        last_name: profile.last_name || "",
        bio: profile.bio || "",
        phone: profile.phone || "",
        location: profile.location || "",
        university: profile.university || "",
        graduation_year: profile.graduation_year,
        gpa: profile.gpa,
      })

      if (result.error) {
        throw new Error(result.error)
      }

      toast({
        title: "Success",
        description: "Profile updated successfully. Note: GPA feature requires database setup.",
      })
    } catch (error) {
      console.error("[v0] Error saving profile:", error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to save profile",
        variant: "destructive",
      })
    } finally {
      setSaving(false)
    }
  }

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!profile || !e.target.files?.[0]) return

    const file = e.target.files[0]

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ]
    if (!allowedTypes.includes(file.type)) {
      toast({
        title: "Error",
        description: "Please upload a PDF, DOC, or DOCX file",
        variant: "destructive",
      })
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "Error",
        description: "File size must be less than 5MB",
        variant: "destructive",
      })
      return
    }

    setResumeUploading(true)

    try {
      const supabase = createClient()
      const fileExt = file.name.split(".").pop()
      const fileName = `${profile.id}/${profile.id}_resume_${Date.now()}.${fileExt}`

      console.log("[v0] Uploading resume file:", fileName)

      const { error: uploadError } = await supabase.storage.from("resumes").upload(fileName, file, { upsert: true })

      if (uploadError) {
        console.error("[v0] Error uploading resume:", uploadError)
        throw new Error(uploadError.message)
      }

      const { data } = supabase.storage.from("resumes").getPublicUrl(fileName)

      const { error: updateError } = await supabase
        .from("students")
        .update({
          resume_url: data.publicUrl,
          resume_updated_at: new Date().toISOString(),
        })
        .eq("id", profile.id)

      if (updateError) throw updateError

      setProfile({
        ...profile,
        resume_url: data.publicUrl,
      })

      toast({
        title: "Success",
        description: "Resume uploaded successfully",
      })
    } catch (error) {
      console.error("[v0] Error uploading resume:", error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to upload resume",
        variant: "destructive",
      })
    } finally {
      setResumeUploading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  if (!profile) return null

  return (
    <div className="grid gap-6 max-w-2xl">
      <Card className="bg-[#0D1B2A]/80 border-[#28F7FF]/20">
        <CardHeader>
          <div className="flex justify-between">
            <div>
              <CardTitle className="text-[#28F7FF]">Student Profile</CardTitle>
              <CardDescription>Update your personal information and resume</CardDescription>
            </div>
            <div>
              <Link href="/student/recommendations">
                <Button variant="outline">Recommendations</Button>
              </Link>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                value={profile.first_name || ""}
                onChange={(e) => setProfile({ ...profile, first_name: e.target.value })}
                placeholder="John"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                value={profile.last_name || ""}
                onChange={(e) => setProfile({ ...profile, last_name: e.target.value })}
                placeholder="Doe"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" value={profile.email} disabled />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              type="tel"
              value={profile.phone || ""}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              placeholder="+1 (555) 000-0000"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={profile.location || ""}
              onChange={(e) => setProfile({ ...profile, location: e.target.value })}
              placeholder="San Francisco, CA"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="university">University</Label>
              <Input
                id="university"
                value={profile.university || ""}
                onChange={(e) => setProfile({ ...profile, university: e.target.value })}
                placeholder="Stanford University"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gpa">
                GPA <span className="text-xs text-muted-foreground">(1.0 - 10.0 scale)</span>
              </Label>
              <Input
                id="gpa"
                type="number"
                step="0.01"
                min="1"
                max="10"
                value={profile.gpa || ""}
                onChange={(e) => {
                  const value = e.target.value
                  const numValue = value ? Number.parseFloat(value) : null

                  if (numValue !== null && (numValue < 1 || numValue > 10)) {
                    return // Don't update if out of range
                  }

                  setProfile({
                    ...profile,
                    gpa: numValue,
                  })
                }}
                placeholder="7.5"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="graduationYear">Expected Graduation Year</Label>
            <Select
              value={profile.graduation_year?.toString() || ""}
              onValueChange={(value) =>
                setProfile({
                  ...profile,
                  graduation_year: value ? Number.parseInt(value) : null,
                })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select year" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 10 }, (_, i) => new Date().getFullYear() + i).map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              value={profile.bio || ""}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              placeholder="Tell companies about yourself..."
              className="min-h-24"
            />
          </div>

          <Button onClick={handleSaveProfile} disabled={saving} className="w-full">
            {saving ? "Saving..." : "Save Profile"}
          </Button>
        </CardContent>
      </Card>

      <Card className="bg-[#0D1B2A]/80 border-[#28F7FF]/20">
        <CardHeader>
          <CardTitle className="text-[#28F7FF]">Resume</CardTitle>
          <CardDescription>Upload your resume for companies to review (Optional)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-[#28F7FF]/10 p-3 rounded-lg border border-[#28F7FF]/30">
            <p className="text-xs text-muted-foreground">
              📄 Resume upload is optional. If the storage is not configured, you can still apply for internships and
              companies will contact you directly.
            </p>
          </div>

          {profile.resume_url && (
            <div className="bg-[#28F7FF]/10 p-4 rounded-lg border border-[#28F7FF]/30">
              <p className="text-sm font-medium mb-2">Current Resume</p>
              <a
                href={profile.resume_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#28F7FF] hover:underline text-sm break-all"
              >
                Download Resume
              </a>
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="resume">Upload New Resume (PDF, DOC, DOCX - Max 5MB)</Label>
            <input
              id="resume"
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleResumeUpload}
              disabled={resumeUploading}
              className="block w-full text-sm text-muted-foreground
                file:mr-4 file:py-2 file:px-4
                file:rounded-md file:border-0
                file:text-sm file:font-semibold
                file:bg-[#28F7FF] file:text-[#071221]
                hover:file:bg-[#28F7FF]/90
                cursor-pointer"
            />
            <p className="text-xs text-muted-foreground">Supported formats: PDF, DOC, DOCX (Max 5MB)</p>
          </div>
          {resumeUploading && (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-[#28F7FF] border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm">Uploading...</span>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="bg-[#0D1B2A]/80 border-[#28F7FF]/20">
        <CardHeader>
          <CardTitle className="text-[#28F7FF]">Skills</CardTitle>
          <CardDescription>Add skills to improve your matching</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild variant="outline" className="w-full bg-transparent">
            <Link href="/student/skills">Manage Skills</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
