import { calculateMatchScore } from "@/lib/matching/engine"
import { calculateMatchPercentage, normalizeSkill, toSkillSet } from "@/lib/utils/skill-normalization"

describe("Skill Normalization", () => {
  describe("normalizeSkill", () => {
    it("should normalize skill to lowercase and trim", () => {
      expect(normalizeSkill("  Python  ")).toBe("python")
      expect(normalizeSkill("React.js")).toBe("reactjs")
      expect(normalizeSkill("C++")).toBe("c++")
    })

    it("should handle null and undefined", () => {
      expect(normalizeSkill(null)).toBe(null)
      expect(normalizeSkill(undefined)).toBe(null)
      expect(normalizeSkill("")).toBe(null)
    })
  })

  describe("toSkillSet", () => {
    it("should convert array to normalized set", () => {
      const result = toSkillSet(["Python", "REACT", " Java "])
      expect(result.has("python")).toBe(true)
      expect(result.has("react")).toBe(true)
      expect(result.has("java")).toBe(true)
      expect(result.size).toBe(3)
    })

    it("should handle comma-separated string", () => {
      const result = toSkillSet("Python, React, Java")
      expect(result.has("python")).toBe(true)
      expect(result.has("react")).toBe(true)
      expect(result.has("java")).toBe(true)
    })

    it("should remove duplicates", () => {
      const result = toSkillSet(["Python", "python", "PYTHON"])
      expect(result.size).toBe(1)
      expect(result.has("python")).toBe(true)
    })
  })

  describe("calculateMatchPercentage", () => {
    it("should calculate 67% for 2 out of 3 skills", () => {
      const student = ["python", "sql"]
      const required = ["Python", "React", "SQL"]
      const percentage = calculateMatchPercentage(student, required)
      expect(percentage).toBe(67)
    })

    it("should calculate 100% for perfect match", () => {
      const student = ["Python", "React", "SQL"]
      const required = ["python", "react", "sql"]
      const percentage = calculateMatchPercentage(student, required)
      expect(percentage).toBe(100)
    })

    it("should calculate 0% for no match", () => {
      const student = ["Python", "Java"]
      const required = ["React", "Angular"]
      const percentage = calculateMatchPercentage(student, required)
      expect(percentage).toBe(0)
    })

    it("should return 0 for empty required skills", () => {
      const student = ["Python", "Java"]
      const required: string[] = []
      const percentage = calculateMatchPercentage(student, required)
      expect(percentage).toBe(0)
    })

    it("should handle case insensitivity and spaces", () => {
      const student = [" PYTHON ", "react js"]
      const required = ["Python", "React.js"]
      const percentage = calculateMatchPercentage(student, required)
      expect(percentage).toBe(100)
    })
  })
})

describe("Matching Engine", () => {
  describe("calculateMatchScore", () => {
    it("should calculate perfect match when all skills match", () => {
      const studentSkills = ["Python", "JavaScript", "React"]
      const requiredSkills = ["Python", "JavaScript", "React"]
      const studentGPA = 3.8
      const requiredGPA = 3.5

      const score = calculateMatchScore(studentSkills, requiredSkills, studentGPA, requiredGPA)
      expect(score).toBe(100)
    })

    it("should calculate 67% match for 2 out of 3 skills", () => {
      const studentSkills = ["Python", "JavaScript"]
      const requiredSkills = ["Python", "JavaScript", "React"]
      const studentGPA = 3.5
      const requiredGPA = 3.3

      const score = calculateMatchScore(studentSkills, requiredSkills, studentGPA, requiredGPA)
      expect(score).toBe(67)
    })

    it("should calculate 50% match for half skills", () => {
      const studentSkills = ["Python", "JavaScript"]
      const requiredSkills = ["Python", "JavaScript", "React", "TypeScript"]
      const studentGPA = 3.5
      const requiredGPA = 3.3

      const score = calculateMatchScore(studentSkills, requiredSkills, studentGPA, requiredGPA)
      expect(score).toBe(50)
    })

    it("should return 0% when no skills match", () => {
      const studentSkills = ["Python"]
      const requiredSkills = ["JavaScript", "React", "TypeScript"]
      const studentGPA = 3.8
      const requiredGPA = 3.0

      const score = calculateMatchScore(studentSkills, requiredSkills, studentGPA, requiredGPA)
      expect(score).toBe(0)
    })

    it("should handle case insensitive matching", () => {
      const studentSkills = ["python", "javascript"]
      const requiredSkills = ["PYTHON", "JAVASCRIPT", "React"]
      const studentGPA = 3.5
      const requiredGPA = 3.0

      const score = calculateMatchScore(studentSkills, requiredSkills, studentGPA, requiredGPA)
      expect(score).toBe(67)
    })
  })
})
