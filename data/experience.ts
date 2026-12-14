export interface ExperienceItem {
  period: string;
  role: string;
  org: string;
  type: "Organization" | "Education" | "Internship";
  gpa?: string;
  description: string;
  isLatest: boolean;
}

export const experience: ExperienceItem[] = [
  {
    period: "June 2026 \u2013 September 2026",
    role: "Backend Developer Intern",
    org: "Beneran Indonesia",
    type: "Internship",
    description:
      "Built backend features for Pusakawan, a Learning Management System (LMS), including profile retrieval and soft-delete account removal, paginated published-content listings, and admin content duplication. Used Java, Spring Boot, Spring Data JPA/Hibernate, and PostgreSQL, with H2 for local development and a layered structure of controllers, handlers, repositories, entities, DTOs, and exception handling.",
    isLatest: true,
  },
  {
    period: "January 2026 \u2013 Present",
    role: "Education Division Member",
    org: "HIMSI \u2014 Information Systems Student Association, Institut Teknologi Del",
    type: "Organization",
    description:
      "Coordinated educational programs and workshops for IS students. Developed planning, communication, and project coordination skills through cross-functional collaboration in a structured student body.",
    isLatest: false,
  },
  {
    period: "2024 \u2013 Present",
    role: "Bachelor of Information Systems",
    org: "Institut Teknologi Del, Sitoluama",
    type: "Education",
    gpa: "3.38 / 4.00",
    description:
      "Coursework spanning Systems Analysis & Design, OOP, Database Systems, Business Process Management, UI/UX Design, and Procedural Programming.",
    isLatest: false,
  },
];
