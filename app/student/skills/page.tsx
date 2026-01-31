"use client"

import { createClient } from "@/lib/supabase/client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { X } from "lucide-react"

interface Skill {
  id: string
  skill_name: string
  proficiency_level: string
}

export default function SkillsPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [skills, setSkills] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)
  const [newSkill, setNewSkill] = useState("")
  const [newProficiency, setNewProficiency] = useState("intermediate")
  const [userId, setUserId] = useState<string | null>(null)

  useEffect(() => {
    loadSkills()
  }, [])

  const loadSkills = async () => {
    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push("/auth/login")
        return
      }

      setUserId(user.id)

      const { data, error } = await supabase.from("skills").select("*").eq("student_id", user.id)

      if (error) throw error
      setSkills(data || [])
    } catch (error) {
      console.error("Error loading skills:", error)
      toast({
        title: "Error",
        description: "Failed to load skills",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleAddSkill = async () => {
    if (!newSkill.trim() || !userId) {
      toast({
        title: "Error",
        description: "Please enter a skill name",
        variant: "destructive",
      })
      return
    }

    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("skills")
        .insert({
          student_id: userId,
          skill_name: newSkill,
          proficiency_level: newProficiency,
        })
        .select()
        .single()

      if (error) throw error

      setSkills([...skills, data])
      setNewSkill("")
      setNewProficiency("intermediate")

      toast({
        title: "Success",
        description: "Skill added successfully",
      })
    } catch (error) {
      console.error("Error adding skill:", error)
      toast({
        title: "Error",
        description: "Failed to add skill",
        variant: "destructive",
      })
    }
  }

  const handleDeleteSkill = async (skillId: string) => {
    try {
      const supabase = createClient()
      const { error } = await supabase.from("skills").delete().eq("id", skillId)

      if (error) throw error

      setSkills(skills.filter((s) => s.id !== skillId))

      toast({
        title: "Success",
        description: "Skill removed successfully",
      })
    } catch (error) {
      console.error("Error deleting skill:", error)
      toast({
        title: "Error",
        description: "Failed to remove skill",
        variant: "destructive",
      })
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
          <CardTitle>Your Skills</CardTitle>
          <CardDescription>Add your technical and professional skills to improve matching</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Add a New Skill</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                placeholder="e.g., Python, React, Data Analysis"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter") handleAddSkill()
                }}
              />
              <Select value={newProficiency} onValueChange={setNewProficiency}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
              <Button onClick={handleAddSkill}>Add Skill</Button>
            </div>
          </div>

          {skills.length > 0 ? (
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Your Skills</h3>
              <div className="grid gap-2">
                {skills.map((skill) => (
                  <div key={skill.id} className="flex items-center justify-between p-3 bg-accent/50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{skill.skill_name}</p>
                      <p className="text-xs text-muted-foreground capitalize">{skill.proficiency_level}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteSkill(skill.id)}
                      className="text-destructive hover:bg-destructive/10 p-2 rounded"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <p>No skills added yet. Add your first skill above!</p>
            </div>
          )}
        </CardContent>
      </Card>

      <Button asChild variant="outline">
        <a href="/student/profile">Back to Profile</a>
      </Button>
    </div>
  )
}
