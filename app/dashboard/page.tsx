import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { signOutAction } from "@/app/actions/auth"
import { User, Building2, ArrowRight, Sparkles, TrendingUp, FileText } from "lucide-react"

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const userType = user.user_metadata?.user_type

  let studentGPA = null
  if (userType === "student") {
    const { data: studentData } = await supabase.from("students").select("gpa").eq("id", user.id).single()

    studentGPA = studentData?.gpa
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
          <div className="flex gap-3">
            <Button variant="outline" asChild>
              <Link href={userType === "student" ? "/student/profile" : "/company/profile"}>
                {userType === "student" ? <User className="w-4 h-4" /> : <Building2 className="w-4 h-4" />}
                Profile
              </Link>
            </Button>
            <form action={signOutAction}>
              <Button type="submit" variant="ghost">
                Logout
              </Button>
            </form>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="relative gradient-hero rounded-3xl p-12 mb-12 overflow-hidden shadow-premium-lg">
          <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]"></div>
          <div className="relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
              <Sparkles className="w-4 h-4 text-white" />
              <span className="text-sm font-medium text-white">Welcome to InternMatch</span>
            </div>
            <h1 className="text-5xl font-bold text-white mb-4">
              {userType === "student" ? "Find Your Dream Internship" : "Discover Top Talent"}
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              {userType === "student"
                ? "Complete your profile to unlock personalized internship recommendations powered by AI"
                : "Set up your company profile and start posting internship opportunities to attract the best candidates"}
            </p>
            <Button size="xl" asChild className="bg-white text-primary hover:bg-white/90 shadow-lg">
              <Link href={userType === "student" ? "/student/profile" : "/company/profile"}>
                {userType === "student" ? "Complete Your Profile" : "Setup Company Profile"}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>

        {userType === "student" && (!studentGPA || studentGPA === 0) && (
          <Card className="mb-6 border-yellow-600/30 bg-yellow-600/10">
            <CardContent className="pt-6 flex items-start gap-4">
              <Sparkles className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-medium mb-2">Add your GPA for better matches</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Complete your profile with your GPA (1-10 scale) to get more accurate internship recommendations.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link href="/student/profile">Add GPA Now</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid md:grid-cols-3 gap-6">
          {userType === "student" ? (
            <>
              <Card className="group hover:shadow-premium transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>Complete Profile</CardTitle>
                  <CardDescription>Add your skills, education, and resume to stand out</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full bg-transparent" variant="outline">
                    <Link href="/student/profile">
                      Go to Profile <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-premium transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-success flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>AI Recommendations</CardTitle>
                  <CardDescription>Get personalized internship matches based on your skills</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full bg-transparent" variant="outline">
                    <Link href="/student/recommendations">
                      View Matches <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-premium transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>Browse All</CardTitle>
                  <CardDescription>Explore hundreds of internship opportunities</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full bg-transparent" variant="outline">
                    <Link href="/internships">
                      Browse Internships <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </>
          ) : (
            <>
              <Card className="group hover:shadow-premium transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>Company Profile</CardTitle>
                  <CardDescription>Showcase your company to attract top talent</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full bg-transparent" variant="outline">
                    <Link href="/company/profile">
                      Update Profile <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-premium transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-success to-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>Post Internship</CardTitle>
                  <CardDescription>Create new opportunities and find qualified candidates</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full bg-transparent" variant="outline">
                    <Link href="/company/internships/create">
                      Post New <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-premium transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>Applications</CardTitle>
                  <CardDescription>Review and manage incoming applications</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full bg-transparent" variant="outline">
                    <Link href="/company/applications">
                      View Applications <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </main>
    </div>
  )
}
