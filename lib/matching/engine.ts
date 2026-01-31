// Skill-based matching algorithm for internship recommendations

import {
  normalizeSkill,
  toSkillSet,
  calculateMatchPercentage as calculateMatchPct,
} from "@/lib/utils/skill-normalization"

export interface SkillMatch {
  matchedSkills: string[]
  missingSkills: string[]
  matchPercentage: number
}

export interface InternshipMatch {
  internshipId: string
  matchScore: number
  skillMatch: SkillMatch
  gpaMet: boolean
  matchReasons: string[]
}

export function calculateMatchScore(
  studentSkills: string[],
  requiredSkills: string[],
  studentGPA: number,
  requiredGPA: number,
): number {
  const matchPercentage = calculateMatchPct(studentSkills, requiredSkills)

  console.log("[v0] calculateMatchScore:", {
    studentSkills,
    requiredSkills,
    matchPercentage,
    studentGPA,
    requiredGPA,
  })

  return matchPercentage
}

export function calculateSkillMatch(
  studentSkills: Array<{ skill_name: string; proficiency_level: string }>,
  requiredSkills: string[] | null,
): SkillMatch {
  console.log("[v0] calculateSkillMatch input:", {
    studentSkillsCount: studentSkills.length,
    studentSkills: studentSkills.map((s) => s.skill_name),
    requiredSkills,
  })

  if (!requiredSkills || requiredSkills.length === 0) {
    console.log("[v0] No required skills, returning 100%")
    return {
      matchedSkills: [],
      missingSkills: [],
      matchPercentage: 100,
    }
  }

  const studentSkillNames = studentSkills.map((s) => s.skill_name)
  const studentSet = toSkillSet(studentSkillNames)
  const requiredSet = toSkillSet(requiredSkills)

  console.log("[v0] Normalized skill sets:", {
    studentSet: Array.from(studentSet),
    requiredSet: Array.from(requiredSet),
  })

  const matchedSkills: string[] = []
  const missingSkills: string[] = []

  for (const required of requiredSkills) {
    const normalized = normalizeSkill(required)
    if (normalized && studentSet.has(normalized)) {
      matchedSkills.push(required)
    } else {
      missingSkills.push(required)
    }
  }

  const matchPercentage =
    requiredSkills.length > 0 ? Math.round((matchedSkills.length / requiredSkills.length) * 100) : 100

  console.log("[v0] calculateSkillMatch result:", {
    matchedSkills,
    missingSkills,
    matchPercentage,
  })

  return {
    matchedSkills,
    missingSkills,
    matchPercentage,
  }
}

export function calculateInternshipMatch(
  studentSkills: Array<{ skill_name: string; proficiency_level: string }>,
  studentGPA: number | null,
  internship: {
    id: string
    required_skills: string[] | null
    required_gpa: number | null
    title: string
  },
): InternshipMatch {
  // Calculate skill match
  const skillMatch = calculateSkillMatch(studentSkills, internship.required_skills)

  // Check GPA requirement with better null handling
  const gpaMet = !internship.required_gpa || (studentGPA !== null && studentGPA >= internship.required_gpa)
  const gpaNotProvided = internship.required_gpa && studentGPA === null

  // Calculate match reasons
  const matchReasons: string[] = []

  if (skillMatch.matchPercentage === 100) {
    matchReasons.push("All required skills matched")
  } else if (skillMatch.matchPercentage >= 75) {
    matchReasons.push(`${skillMatch.matchPercentage}% of skills matched`)
  } else if (skillMatch.matchPercentage >= 50) {
    matchReasons.push(`Core skills partially matched (${skillMatch.matchPercentage}%)`)
  } else if (skillMatch.matchPercentage > 0) {
    matchReasons.push(`Some skills matched (${skillMatch.matchPercentage}%)`)
  }

  if (gpaNotProvided) {
    matchReasons.push(`GPA not provided (${internship.required_gpa}+ required)`)
  } else if (gpaMet && internship.required_gpa) {
    matchReasons.push("GPA requirement met")
  } else if (!gpaMet && internship.required_gpa) {
    matchReasons.push(`GPA requirement not met (need ${internship.required_gpa}+)`)
  }

  const matchScore = skillMatch.matchPercentage

  return {
    internshipId: internship.id,
    matchScore,
    skillMatch,
    gpaMet,
    matchReasons,
  }
}

export function rankInternships(matches: InternshipMatch[], appliedInternshipIds: string[] = []): InternshipMatch[] {
  return matches
    .filter((m) => !appliedInternshipIds.includes(m.internshipId))
    .sort((a, b) => {
      // Primary sort by match score (descending)
      if (b.matchScore !== a.matchScore) {
        return b.matchScore - a.matchScore
      }
      // Secondary sort by GPA requirement met
      if (b.gpaMet !== a.gpaMet) {
        return b.gpaMet ? 1 : -1
      }
      return 0
    })
}
