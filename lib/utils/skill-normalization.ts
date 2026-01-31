// Skill normalization utilities for consistent matching

/**
 * Normalizes a skill string for matching
 * - Converts to lowercase
 * - Trims whitespace
 * - Removes punctuation except +-
 * - Returns null for invalid input
 */
export function normalizeSkill(skill: string | null | undefined): string | null {
  if (!skill) return null
  return skill
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^\w\s+-]/g, "")
}

/**
 * Converts various skill formats into a normalized Set
 * - Handles arrays of strings
 * - Handles comma-separated strings
 * - Normalizes each skill
 * - Removes duplicates via Set
 */
export function toSkillSet(skills: string[] | string | null | undefined): Set<string> {
  if (!skills) return new Set()

  let skillArray: string[]

  if (Array.isArray(skills)) {
    skillArray = skills
  } else {
    // Handle comma-separated string
    skillArray = String(skills).split(",")
  }

  return new Set(skillArray.map((s) => normalizeSkill(s)).filter((s): s is string => s !== null && s.length > 0))
}

/**
 * Calculates match percentage between student and job skills
 * Returns 0-100 percentage based on skill overlap
 */
export function calculateMatchPercentage(
  studentSkills: string[] | string | null | undefined,
  jobSkills: string[] | string | null | undefined,
): number {
  const studentSet = toSkillSet(studentSkills)
  const jobSet = toSkillSet(jobSkills)

  const totalRequired = jobSet.size
  if (totalRequired === 0) return 0

  let matched = 0
  for (const skill of jobSet) {
    if (studentSet.has(skill)) {
      matched++
    }
  }

  return Math.round((matched / totalRequired) * 100)
}
