"use client"

import type React from "react"

import { createClient } from "@/lib/supabase/client"
import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"

export default function EditInternshipPage() {
  const router = useRouter()
  const params = useParams()
  const { toast } = useToast()
  const internshipId = params.id as string
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    internship_type: "hybrid",
    duration_weeks: 12,
    stipend_min: null as number | null,
    stipend_max: null as number | null,
    currency: "USD" as "USD" | "INR" | "EUR" | "GBP",
    required_skills: "",
    required_gpa: null as number | null,
    start_date: "",
  })

  useEffect(() => {
    loadInternship()
  }, [])

  const loadInternship = async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase.from("internships").select("*").eq("id", internshipId).single()

      if (error) throw error

      setFormData({
        title: data.title,
        description: data.description,
        location: data.location,
        internship_type: data.internship_type,
        duration_weeks: data.duration_weeks,
        stipend_min: data.stipend_min,
        stipend_max: data.stipend_max,
        currency: data.currency || "USD",
        required_skills: data.required_skills?.join(", ") || "",
        required_gpa: data.required_gpa,
        start_date: data.start_date || "",
      })
    } catch (error) {
      console.error("Error loading internship:", error)
      toast({
        title: "Error",
        description: "Failed to load internship",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      const supabase = createClient()

      const skillsArray = formData.required_skills
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s.length > 0)

      const { error } = await supabase
        .from("internships")
        .update({
          title: formData.title,
          description: formData.description,
          location: formData.location,
          internship_type: formData.internship_type,
          duration_weeks: formData.duration_weeks,
          stipend_min: formData.stipend_min,
          stipend_max: formData.stipend_max,
          currency: formData.currency,
          required_skills: skillsArray.length > 0 ? skillsArray : null,
          required_gpa: formData.required_gpa,
          start_date: formData.start_date,
          updated_at: new Date().toISOString(),
        })
        .eq("id", internshipId)

      if (error) throw error

      toast({
        title: "Success",
        description: "Internship updated successfully",
      })

      router.push("/company/internships")
    } catch (error) {
      console.error("Error updating internship:", error)
      toast({
        title: "Error",
        description: "Failed to update internship",
        variant: "destructive",
      })
    } finally {
      setSaving(false)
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
    <div className="grid gap-6 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Edit Internship</CardTitle>
          <CardDescription>Update internship details</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Internship Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="min-h-32"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">Type</Label>
                <Select
                  value={formData.internship_type}
                  onValueChange={(value) => setFormData({ ...formData, internship_type: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="remote">Remote</SelectItem>
                    <SelectItem value="on-site">On-site</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="duration">Duration (weeks)</Label>
                <Input
                  id="duration"
                  type="number"
                  min="1"
                  max="52"
                  value={formData.duration_weeks}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      duration_weeks: Number.parseInt(e.target.value) || 12,
                    })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="startDate">Start Date</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.start_date}
                  onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="stipendMin">Min Stipend</Label>
                <div className="flex gap-2">
                  <Select
                    value={formData.currency}
                    onValueChange={(value) =>
                      setFormData({ ...formData, currency: value as "USD" | "INR" | "EUR" | "GBP" })
                    }
                  >
                    <SelectTrigger className="w-20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD</SelectItem>
                      <SelectItem value="INR">INR</SelectItem>
                      <SelectItem value="EUR">EUR</SelectItem>
                      <SelectItem value="GBP">GBP</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    id="stipendMin"
                    type="number"
                    min="0"
                    value={formData.stipend_min ?? ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        stipend_min: e.target.value ? Number.parseInt(e.target.value) : null,
                      })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="stipendMax">Max Stipend</Label>
                <Input
                  id="stipendMax"
                  type="number"
                  min="0"
                  value={formData.stipend_max ?? ""}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      stipend_max: e.target.value ? Number.parseInt(e.target.value) : null,
                    })
                  }
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="skills">Required Skills (comma-separated)</Label>
              <Input
                id="skills"
                value={formData.required_skills}
                onChange={(e) => setFormData({ ...formData, required_skills: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="gpa">Minimum GPA</Label>
              <Input
                id="gpa"
                type="number"
                min="0"
                max="4"
                step="0.1"
                value={formData.required_gpa ?? ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    required_gpa: e.target.value ? Number.parseFloat(e.target.value) : null,
                  })
                }
              />
            </div>

            <div className="flex gap-4">
              <Button type="submit" disabled={saving} className="flex-1">
                {saving ? "Saving..." : "Save Changes"}
              </Button>
              <Button type="button" variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
