"use client"

import { createClient } from "@/lib/supabase/client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { formatStipend } from "@/lib/utils/currency"

interface Internship {
  id: string
  title: string
  location: string
  internship_type: string
  duration_weeks: number
  stipend_min: number
  stipend_max: number
  currency: string
  applications_count: number
  created_at: string
}

export default function InternshipsPage() {
  const router = useRouter()
  const [internships, setInternships] = useState<Internship[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadInternships()
  }, [])

  const loadInternships = async () => {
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
        .from("internships")
        .select("*")
        .eq("company_id", user.id)
        .order("created_at", { ascending: false })

      if (error) throw error
      setInternships(data || [])
    } catch (error) {
      console.error("Error loading internships:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this internship?")) {
      try {
        const supabase = createClient()
        const { error } = await supabase.from("internships").delete().eq("id", id)

        if (error) throw error
        setInternships(internships.filter((i) => i.id !== id))
      } catch (error) {
        console.error("Error deleting internship:", error)
      }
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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Internships</h1>
          <p className="text-muted-foreground">Manage your internship postings</p>
        </div>
        <Button asChild>
          <Link href="/company/internships/create">Create Internship</Link>
        </Button>
      </div>

      {internships.length > 0 ? (
        <div className="grid gap-4">
          {internships.map((internship) => (
            <Card key={internship.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle>{internship.title}</CardTitle>
                    <CardDescription>
                      {internship.location} • {internship.internship_type}
                    </CardDescription>
                  </div>
                  <div className="text-right space-y-2">
                    <Badge variant="outline">{internship.applications_count} applications</Badge>
                    <p className="text-sm text-muted-foreground">{internship.duration_weeks} weeks</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <p className="text-sm">
                    {formatStipend(internship.stipend_min, internship.stipend_max, internship.currency as any)}
                  </p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/company/internships/${internship.id}/edit`}>Edit</Link>
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => handleDelete(internship.id)}>
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="pt-8 text-center py-12">
            <p className="text-muted-foreground mb-4">You haven't created any internships yet</p>
            <Button asChild>
              <Link href="/company/internships/create">Create Your First Internship</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
