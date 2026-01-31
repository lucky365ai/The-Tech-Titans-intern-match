"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Building2,
  CheckCircle2,
  BookOpen,
  Award,
  Rocket,
} from "lucide-react"

export default function Home() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkUser = async () => {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()
      setUser(user)
      setLoading(false)
    }
    checkUser()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen gradient-hero flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white font-medium">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-50 bg-white/25 backdrop-blur-2xl border-b border-white/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex justify-between items-center gap-4">
            <Link href="/" className="flex items-center gap-3 flex-shrink-0">
              <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-[#28F7FF] via-[#C77CFF] to-[#3CFFB5] bg-clip-text text-transparent neon-text-cyan">
                InternMatch
              </span>
            </Link>
            <div className="flex gap-2 sm:gap-3">
              {user ? (
                <>
                  <Button
                    variant="ghost"
                    onClick={() => router.push("/internships")}
                    className="rounded-full text-xs sm:text-sm px-3 sm:px-4"
                  >
                    Opportunities
                  </Button>
                  <Button
                    onClick={() => router.push("/dashboard")}
                    className="rounded-full text-xs sm:text-sm px-3 sm:px-4"
                  >
                    Dashboard
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="ghost" asChild className="rounded-full text-xs sm:text-sm px-3 sm:px-4">
                    <Link href="/auth/login">Sign In</Link>
                  </Button>
                  <Button asChild className="rounded-full shadow-lg text-xs sm:text-sm px-3 sm:px-4">
                    <Link href="/auth/signup">
                      <span className="hidden sm:inline">Get Started Free</span>
                      <span className="sm:hidden">Start</span>
                      <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-1" />
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <section className="relative gradient-hero overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6 sm:space-y-8">
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
                <Sparkles className="w-4 h-4 text-cyan-300 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-white">Unlock Your Career Potential</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white text-balance leading-tight">
                Bridge the Gap Between
                <br />
                <span className="bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
                  Learning & Career
                </span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-white/90 text-balance leading-relaxed">
                Discover skill-building internship opportunities designed to accelerate your professional growth.
                Connect with industry leaders, gain practical experience, and launch your dream career with confidence.
              </p>

              {user ? (
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
                  <Button
                    size="lg"
                    asChild
                    className="bg-white text-blue-600 hover:bg-white/90 rounded-full px-6 sm:px-8 shadow-xl w-full sm:w-auto"
                  >
                    <Link href="/student/recommendations">
                      View My Matches <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 ml-1" />
                    </Link>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    asChild
                    className="border-2 border-white text-white hover:bg-white/10 bg-transparent rounded-full px-6 sm:px-8 w-full sm:w-auto"
                  >
                    <Link href="/internships">Explore Opportunities</Link>
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
                  <Button
                    size="lg"
                    asChild
                    className="bg-white text-blue-600 hover:bg-white/90 rounded-full px-6 sm:px-8 shadow-xl hover:shadow-2xl transition-all w-full sm:w-auto"
                  >
                    <Link href="/auth/signup">
                      Start Your Journey <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 ml-1" />
                    </Link>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    asChild
                    className="border-2 border-white text-white hover:bg-white/10 bg-transparent rounded-full px-6 sm:px-8 w-full sm:w-auto"
                  >
                    <Link href="/internships">Browse Internships</Link>
                  </Button>
                </div>
              )}

              <div className="grid grid-cols-3 gap-4 sm:gap-6 lg:gap-8 pt-6 sm:pt-8">
                <div>
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">10K+</div>
                  <div className="text-xs sm:text-sm text-white/80 mt-1">Active Learners</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">500+</div>
                  <div className="text-xs sm:text-sm text-white/80 mt-1">Top Companies</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">95%</div>
                  <div className="text-xs sm:text-sm text-white/80 mt-1">Success Rate</div>
                </div>
              </div>
            </div>

            <div className="hidden lg:block">
              <img
                src="/diverse-students-working-together-on-laptops-in-mo.jpg"
                alt="Students collaborating and learning together"
                className="rounded-3xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary-foreground">
              Your Path to{" "}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                Career Success
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A simple, proven process to help you discover, develop, and deploy your skills in real-world settings
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {/* Step 1 */}
            <div className="relative">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mx-auto shadow-lg">
                  <BookOpen className="w-10 h-10 text-white" />
                </div>
                <div className="absolute top-10 left-1/2 w-full h-0.5 bg-gradient-to-r from-blue-400 to-transparent hidden md:block"></div>
                <h3 className="text-2xl font-bold text-black">1. Build Your Profile</h3>
                <p className="text-gray-600 leading-relaxed">
                  Showcase your skills, interests, and career aspirations. Our platform helps you present your best self
                  to top employers.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-400 flex items-center justify-center mx-auto shadow-lg">
                  <Target className="w-10 h-10 text-white" />
                </div>
                <div className="absolute top-10 left-1/2 w-full h-0.5 bg-gradient-to-r from-cyan-400 to-transparent hidden md:block"></div>
                <h3 className="text-2xl font-bold text-sidebar-primary-foreground">2. Get Matched</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our AI analyzes your profile and recommends personalized internship opportunities that align with your
                  growth goals.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="text-center space-y-4">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center mx-auto shadow-lg">
                <Rocket className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-accent-foreground">3. Launch Your Career</h3>
              <p className="text-gray-600 leading-relaxed">
                Apply with confidence, connect with mentors, and gain hands-on experience that transforms your resume
                and future.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-popover">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                InternMatch
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience a modern platform designed to make your internship search seamless, personalized, and
              successful
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Feature 1 - Smart Matching */}
            <div className="group bg-white rounded-2xl p-8 border border-gray-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-primary-foreground">AI-Powered Matching</h3>
              <p className="text-gray-600 leading-relaxed">
                Get personalized recommendations based on your skills, interests, and career goals. Our intelligent
                algorithm finds opportunities you'll love.
              </p>
            </div>

            {/* Feature 2 - Skill Development */}
            <div className="group bg-white rounded-2xl p-8 border border-gray-200 hover:border-cyan-400 hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Award className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-primary-foreground">Skill Development</h3>
              <p className="text-gray-600 leading-relaxed">
                Track your skill growth and discover learning opportunities within internships that help you build
                job-ready expertise.
              </p>
            </div>

            {/* Feature 3 - Industry Leaders */}
            <div className="group bg-white rounded-2xl p-8 border border-gray-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Building2 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-primary-foreground">Industry Leaders</h3>
              <p className="text-gray-600 leading-relaxed">
                Connect with top companies actively seeking talented interns. Build relationships with mentors who
                invest in your growth.
              </p>
            </div>

            {/* Feature 4 - Career Ready */}
            <div className="group bg-white rounded-2xl p-8 border border-gray-200 hover:border-cyan-400 hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-600 to-blue-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-primary-foreground">Career Readiness</h3>
              <p className="text-gray-600 leading-relaxed">
                Gain practical experience that bridges the gap between classroom learning and professional success. Be
                job-ready from day one.
              </p>
            </div>

            {/* Feature 5 - Seamless Experience */}
            <div className="group bg-white rounded-2xl p-8 border border-gray-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <CheckCircle2 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-primary-foreground">Seamless Experience</h3>
              <p className="text-gray-600 leading-relaxed">
                Manage applications, track progress, and communicate with companies all in one intuitive platform
                designed for students.
              </p>
            </div>

            {/* Feature 6 - Community Support */}
            <div className="group bg-white rounded-2xl p-8 border border-gray-200 hover:border-cyan-400 hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-primary-foreground">Community Support</h3>
              <p className="text-gray-600 leading-relaxed">
                Join thousands of ambitious students and early-career professionals who are building their futures
                together.
              </p>
            </div>
          </div>

          {/* Image Section */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl md:text-4xl font-bold text-primary-foreground">
                Transform Your Potential Into{" "}
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  Performance
                </span>
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                InternMatch isn't just about finding an internship—it's about discovering your strengths, developing new
                skills, and connecting with opportunities that align with your career vision. Every feature is designed
                with your growth in mind.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    <strong>Personalized Learning Paths:</strong> Discover internships that help you build specific
                    skills for your dream career
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    <strong>Real-World Experience:</strong> Gain hands-on practice with industry tools and methodologies
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    <strong>Professional Network:</strong> Build connections with mentors and peers who accelerate your
                    career
                  </span>
                </li>
              </ul>
            </div>
            <div>
              <img
                src="/professional-young-woman-in-business-casual-presen.jpg"
                alt="Professional working environment"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative gradient-hero rounded-3xl p-12 md:p-16 text-center overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]"></div>
            <div className="relative z-10 space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Ready to Bridge Your Future?</h2>
              <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
                Join over 10,000 students who are transforming their careers with InternMatch. Start your journey from
                learning to earning today—completely free, forever.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button
                  size="lg"
                  asChild
                  className="bg-white text-blue-600 hover:bg-white/90 rounded-full px-10 shadow-xl text-lg"
                >
                  <Link href="/auth/signup">
                    Get Started Free <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="border-2 border-white text-white hover:bg-white/10 bg-transparent rounded-full px-10 text-lg"
                >
                  <Link href="/internships">Explore Opportunities</Link>
                </Button>
              </div>
              <p className="text-sm text-white/70 pt-4">
                Inspired by successful career bridging platforms like{" "}
                <a
                  href="https://skill-bridge-light.lovable.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white transition-colors"
                >
                  Skill Bridge
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-[#28F7FF] via-[#C77CFF] to-[#3CFFB5] bg-clip-text text-transparent">
                  InternMatch
                </span>
              </Link>
              <p className="text-gray-600 leading-relaxed mb-4">
                Connecting ambitious students with career-defining internship opportunities through intelligent matching
                and skill development.
              </p>
              <p className="text-sm text-gray-500">© 2025 InternMatch. Empowering careers, one match at a time.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">For Students</h4>
              <ul className="space-y-3 text-gray-600">
                <li>
                  <Link href="/internships" className="hover:text-blue-600 transition-colors">
                    Browse Opportunities
                  </Link>
                </li>
                <li>
                  <Link href="/auth/signup" className="hover:text-blue-600 transition-colors">
                    Create Free Account
                  </Link>
                </li>
                <li>
                  <Link href="/student/recommendations" className="hover:text-blue-600 transition-colors">
                    Get Matched
                  </Link>
                </li>
                <li>
                  <Link href="/student/profile" className="hover:text-blue-600 transition-colors">
                    Build Profile
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">For Companies</h4>
              <ul className="space-y-3 text-gray-600">
                <li>
                  <Link href="/company/internships/create" className="hover:text-blue-600 transition-colors">
                    Post Internship
                  </Link>
                </li>
                <li>
                  <Link href="/company/profile" className="hover:text-blue-600 transition-colors">
                    Company Profile
                  </Link>
                </li>
                <li>
                  <Link href="/company/applications" className="hover:text-blue-600 transition-colors">
                    Manage Applications
                  </Link>
                </li>
                <li>
                  <Link href="/auth/signup" className="hover:text-blue-600 transition-colors">
                    Get Started
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
