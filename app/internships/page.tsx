"use client"

import { createClient } from "@/lib/supabase/client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Search, X, MapPin, Clock, DollarSign, TrendingUp, Sparkles } from "lucide-react"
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
  companies: {
    company_name: string
    industry: string
    location: string
  }
}

export default function InternshipsPage() {
  const [internships, setInternships] = useState<Internship[]>([])
  const [filteredInternships, setFilteredInternships] = useState<Internship[]>([])
  const [loading, setLoading] = useState(true)

  // Filter state
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedType, setSelectedType] = useState<string>("all")
  const [selectedIndustry, setSelectedIndustry] = useState<string>("all")
  const [minStipend, setMinStipend] = useState<string>("")
  const [sortBy, setSortBy] = useState("recent")
  const [selectedCurrency, setSelectedCurrency] = useState<string>("all")

  useEffect(() => {
    loadInternships()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [internships, searchQuery, selectedType, selectedIndustry, minStipend, sortBy, selectedCurrency])

  const loadInternships = async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("internships")
        .select(`
          *,
          companies (
            company_name,
            industry,
            location
          )
        `)
        .order("created_at", { ascending: false })

      if (error) throw error
      setInternships(data || [])
    } catch (error) {
      console.error("Error loading internships:", error)
    } finally {
      setLoading(false)
    }
  }

  const applyFilters = () => {
    let filtered = [...internships]

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (internship) =>
          internship.title.toLowerCase().includes(query) ||
          internship.description.toLowerCase().includes(query) ||
          internship.companies.company_name.toLowerCase().includes(query),
      )
    }

    // Type filter
    if (selectedType !== "all") {
      filtered = filtered.filter((internship) => internship.internship_type === selectedType)
    }

    // Industry filter
    if (selectedIndustry !== "all") {
      filtered = filtered.filter((internship) => internship.companies.industry === selectedIndustry)
    }

    // Currency filter
    if (selectedCurrency !== "all") {
      filtered = filtered.filter((internship) => internship.currency === selectedCurrency)
    }

    // Stipend filter
    if (minStipend) {
      const minAmount = Number.parseInt(minStipend)
      filtered = filtered.filter((internship) => internship.stipend_min === null || internship.stipend_min >= minAmount)
    }

    // Sorting
    switch (sortBy) {
      case "recent":
        filtered.sort((a, b) => new Date(b.start_date || 0).getTime() - new Date(a.start_date || 0).getTime())
        break
      case "stipend-high":
        filtered.sort((a, b) => (b.stipend_max || 0) - (a.stipend_max || 0))
        break
      case "stipend-low":
        filtered.sort((a, b) => (a.stipend_min || 0) - (b.stipend_min || 0))
        break
      case "duration-short":
        filtered.sort((a, b) => a.duration_weeks - b.duration_weeks)
        break
      case "duration-long":
        filtered.sort((a, b) => b.duration_weeks - a.duration_weeks)
        break
      default:
        break
    }

    setFilteredInternships(filtered)
  }

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedType("all")
    setSelectedIndustry("all")
    setMinStipend("")
    setSortBy("recent")
    setSelectedCurrency("all")
  }

  const industries = Array.from(new Set(internships.map((i) => i.companies.industry).filter(Boolean))).sort()
  const currencies = Array.from(new Set(internships.map((i) => i.currency).filter(Boolean))).sort()

  const hasActiveFilters =
    searchQuery || selectedType !== "all" || selectedIndustry !== "all" || minStipend || selectedCurrency !== "all"

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <nav className="border-b sticky top-0 bg-background/95 backdrop-blur z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-[#28F7FF] via-[#C77CFF] to-[#3CFFB5] bg-clip-text text-transparent neon-text-cyan">
              InternMatch
            </span>
          </div>
        </nav>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col items-center justify-center min-h-[60vh]">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-muted-foreground">Loading internships...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-50 bg-white/25 backdrop-blur-2xl border border-white/30 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3">
            <span className="text-2xl font-bold bg-gradient-to-r from-[#28F7FF] via-[#C77CFF] to-[#3CFFB5] bg-clip-text text-transparent neon-text-cyan">
              InternMatch
            </span>
          </Link>
          <div className="flex gap-3 items-center">
            <Button variant="ghost" asChild>
              <Link href="/student/profile">My Profile</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/student/applications">Applications</Link>
            </Button>
          </div>
        </div>
      </nav>

      <div className="relative gradient-hero">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-2">
                <Sparkles className="w-4 h-4 text-white" />
                <span className="text-sm font-medium text-white">{internships.length} opportunities available</span>
              </div>
              <h1 className="text-5xl font-bold text-white text-balance">Discover Your Perfect Internship</h1>
              <p className="text-xl text-white/90">
                Filter through hundreds of opportunities and find the one that matches your skills
              </p>
            </div>
            <div className="hidden lg:block">
              <img
                src="/excited-students-celebrating-success-with-laptops-.jpg"
                alt="Students finding internships"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 -mt-8">
        <div className="space-y-6">
          <Card className="shadow-premium border-0">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Search className="w-5 h-5 text-primary" />
                <CardTitle className="text-xl">Search & Filter</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Search Bar */}
              <div className="space-y-2">
                <Label htmlFor="search">Search internships</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-3.5 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="search"
                    placeholder="Search by title, company, or skills..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-12 text-base"
                  />
                </div>
              </div>

              {/* Filter Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Work Type</Label>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger>
                      <SelectValue placeholder="All types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All types</SelectItem>
                      <SelectItem value="remote">Remote</SelectItem>
                      <SelectItem value="on-site">On-site</SelectItem>
                      <SelectItem value="hybrid">Hybrid</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="industry">Industry</Label>
                  <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
                    <SelectTrigger>
                      <SelectValue placeholder="All industries" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All industries</SelectItem>
                      {industries.map((industry) => (
                        <SelectItem key={industry} value={industry}>
                          {industry}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <Select value={selectedCurrency} onValueChange={setSelectedCurrency}>
                    <SelectTrigger>
                      <SelectValue placeholder="All currencies" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All currencies</SelectItem>
                      {currencies.map((currency) => (
                        <SelectItem key={currency} value={currency}>
                          {currency}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="minStipend">Min Stipend</Label>
                  <Input
                    id="minStipend"
                    type="number"
                    placeholder="e.g., 2000"
                    value={minStipend}
                    onChange={(e) => setMinStipend(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sort">Sort By</Label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recent">Most Recent</SelectItem>
                      <SelectItem value="stipend-high">Highest Stipend</SelectItem>
                      <SelectItem value="stipend-low">Lowest Stipend</SelectItem>
                      <SelectItem value="duration-short">Shortest Duration</SelectItem>
                      <SelectItem value="duration-long">Longest Duration</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Clear Filters */}
              {hasActiveFilters && (
                <Button variant="outline" size="sm" onClick={clearFilters} className="w-full bg-transparent">
                  <X className="w-4 h-4 mr-2" />
                  Clear All Filters
                </Button>
              )}
            </CardContent>
          </Card>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{filteredInternships.length}</span> of{" "}
                <span className="font-semibold text-foreground">{internships.length}</span> internships
              </p>
              {filteredInternships.length > 0 && (
                <Badge variant="secondary" className="text-sm">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {filteredInternships.length} matches
                </Badge>
              )}
            </div>

            {filteredInternships.length > 0 ? (
              <div className="grid gap-6">
                {filteredInternships.map((internship) => (
                  <Card
                    key={internship.id}
                    className="group hover:shadow-premium transition-all duration-300 hover:-translate-y-1 border-0 shadow-sm"
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 space-y-3">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform">
                              {internship.companies.company_name.charAt(0)}
                            </div>
                            <div>
                              <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                                {internship.title}
                              </CardTitle>
                              <CardDescription className="text-base font-medium">
                                {internship.companies.company_name}
                              </CardDescription>
                            </div>
                          </div>
                        </div>
                        <Badge variant="outline" className="text-sm">
                          {internship.internship_type}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <p className="text-foreground line-clamp-2 leading-relaxed">{internship.description}</p>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                          <div>
                            <p className="text-xs text-muted-foreground">Location</p>
                            <p className="font-medium text-sm">{internship.location}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Clock className="w-4 h-4 text-muted-foreground mt-0.5" />
                          <div>
                            <p className="text-xs text-muted-foreground">Duration</p>
                            <p className="font-medium text-sm">{internship.duration_weeks} weeks</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <DollarSign className="w-4 h-4 text-muted-foreground mt-0.5" />
                          <div>
                            <p className="text-xs text-muted-foreground">Stipend</p>
                            <p className="font-medium text-sm">
                              {formatStipend(
                                internship.stipend_min,
                                internship.stipend_max,
                                internship.currency as any,
                              )}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <TrendingUp className="w-4 h-4 text-muted-foreground mt-0.5" />
                          <div>
                            <p className="text-xs text-muted-foreground">Applications</p>
                            <p className="font-medium text-sm">{internship.applications_count}</p>
                          </div>
                        </div>
                      </div>

                      {internship.required_skills && internship.required_skills.length > 0 && (
                        <div>
                          <p className="text-sm font-medium mb-2 text-muted-foreground">Required Skills</p>
                          <div className="flex flex-wrap gap-2">
                            {internship.required_skills.slice(0, 6).map((skill) => (
                              <Badge key={skill} variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                            {internship.required_skills.length > 6 && (
                              <Badge variant="secondary" className="text-xs">
                                +{internship.required_skills.length - 6} more
                              </Badge>
                            )}
                          </div>
                        </div>
                      )}

                      <Button asChild className="w-full md:w-auto">
                        <Link href={`/internships/${internship.id}`}>View Details & Apply</Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="shadow-sm">
                <CardContent className="pt-12 pb-12 text-center">
                  <div className="w-16 h-16 rounded-2xl gradient-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">No internships found</h3>
                  <p className="text-muted-foreground mb-6">Try adjusting your filters to see more results</p>
                  <Button variant="outline" onClick={clearFilters}>
                    Clear All Filters
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
