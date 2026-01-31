import { render, screen } from "@testing-library/react"
import InternshipCard from "@/components/internship-card"

describe("InternshipCard", () => {
  const mockInternship = {
    id: "1",
    title: "Software Engineer Intern",
    company: {
      company_name: "Tech Company",
    },
    location: "San Francisco, CA",
    internship_type: "remote",
    match_score: 85,
  }

  it("renders internship title", () => {
    render(<InternshipCard internship={mockInternship} />)
    expect(screen.getByText("Software Engineer Intern")).toBeInTheDocument()
  })

  it("displays company name", () => {
    render(<InternshipCard internship={mockInternship} />)
    expect(screen.getByText("Tech Company")).toBeInTheDocument()
  })

  it("displays location", () => {
    render(<InternshipCard internship={mockInternship} />)
    expect(screen.getByText("San Francisco, CA")).toBeInTheDocument()
  })

  it("shows internship type badge", () => {
    render(<InternshipCard internship={mockInternship} />)
    expect(screen.getByText("remote")).toBeInTheDocument()
  })

  it("displays match score when provided", () => {
    render(<InternshipCard internship={mockInternship} />)
    expect(screen.getByText("85")).toBeInTheDocument()
  })
})
