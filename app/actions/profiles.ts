"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function getOrCreateStudentProfile() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    console.log("[v0] getOrCreateStudentProfile: No user found")
    return { error: "Unauthorized", data: null }
  }

  console.log("[v0] getOrCreateStudentProfile: Fetching profile for user", user.id)

  // Try to get existing profile
  const { data: existingProfile, error: fetchError } = await supabase
    .from("students")
    .select("*")
    .eq("id", user.id)
    .single()

  if (existingProfile) {
    console.log("[v0] getOrCreateStudentProfile: Profile found")
    return { data: existingProfile, error: null }
  }

  // If profile doesn't exist (PGRST116 is "not found"), create it
  if (fetchError && fetchError.code === "PGRST116") {
    console.log("[v0] getOrCreateStudentProfile: Profile not found, creating new profile")
    const { data: newProfile, error: createError } = await supabase
      .from("students")
      .insert({
        id: user.id,
        email: user.email,
      })
      .select()
      .single()

    if (createError) {
      console.error("[v0] getOrCreateStudentProfile: Error creating profile:", createError)
      return { error: createError.message, data: null }
    }

    console.log("[v0] getOrCreateStudentProfile: Profile created successfully")
    return { data: newProfile, error: null }
  }

  console.error("[v0] getOrCreateStudentProfile: Unexpected error:", fetchError)
  return { error: fetchError?.message || "Failed to load profile", data: null }
}

export async function getOrCreateCompanyProfile() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    console.log("[v0] getOrCreateCompanyProfile: No user found")
    return { error: "Unauthorized", data: null }
  }

  console.log("[v0] getOrCreateCompanyProfile: Fetching profile for user", user.id)

  // Try to get existing profile
  const { data: existingProfile, error: fetchError } = await supabase
    .from("companies")
    .select("*")
    .eq("id", user.id)
    .single()

  if (existingProfile) {
    console.log("[v0] getOrCreateCompanyProfile: Profile found")
    return { data: existingProfile, error: null }
  }

  // If profile doesn't exist, create it
  if (fetchError && fetchError.code === "PGRST116") {
    console.log("[v0] getOrCreateCompanyProfile: Profile not found, creating new profile")
    const { data: newProfile, error: createError } = await supabase
      .from("companies")
      .insert({
        id: user.id,
        email: user.email,
        company_name: "My Company", // Default value
      })
      .select()
      .single()

    if (createError) {
      console.error("[v0] getOrCreateCompanyProfile: Error creating profile:", createError)
      return { error: createError.message, data: null }
    }

    console.log("[v0] getOrCreateCompanyProfile: Profile created successfully")
    return { data: newProfile, error: null }
  }

  console.error("[v0] getOrCreateCompanyProfile: Unexpected error:", fetchError)
  return { error: fetchError?.message || "Failed to load profile", data: null }
}

export async function updateStudentProfile(formData: {
  first_name: string
  last_name: string
  bio: string
  phone: string
  location: string
  university: string
  graduation_year: number | null
  gpa: number | null
}) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: "Unauthorized" }
  }

  if (formData.gpa !== null && (formData.gpa < 1 || formData.gpa > 10)) {
    console.log("[v0] GPA validation failed - must be between 1-10:", formData.gpa)
    return { error: "GPA must be between 1 and 10" }
  }

  console.log("[v0] Updating student profile with GPA:", formData.gpa)

  const { error } = await supabase
    .from("students")
    .update({
      first_name: formData.first_name,
      last_name: formData.last_name,
      bio: formData.bio,
      phone: formData.phone,
      location: formData.location,
      university: formData.university,
      graduation_year: formData.graduation_year,
      gpa: formData.gpa,
      updated_at: new Date().toISOString(),
    })
    .eq("id", user.id)

  if (error) {
    console.error("[v0] Error updating profile:", error)
    return { error: error.message }
  }

  console.log("[v0] Profile updated successfully including GPA")
  revalidatePath("/student/profile")
  revalidatePath("/student/recommendations")
  return { success: true }
}

export async function updateCompanyProfile(formData: {
  company_name: string
  website: string
  description: string
  location: string
  industry: string
  company_size: string
}) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: "Unauthorized" }
  }

  if (!formData.company_name.trim()) {
    return { error: "Company name is required" }
  }

  const { error } = await supabase
    .from("companies")
    .update({
      company_name: formData.company_name,
      website: formData.website,
      description: formData.description,
      location: formData.location,
      industry: formData.industry,
      company_size: formData.company_size,
      updated_at: new Date().toISOString(),
    })
    .eq("id", user.id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/company/profile")
  return { success: true }
}
