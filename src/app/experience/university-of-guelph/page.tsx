import type { Metadata } from "next";
import {
  Brain,
  Building2,
  Code2,
  GraduationCap,
  Mountain,
  Shield,
  Users,
} from "lucide-react";
import { ArtificialIntelligenceClub } from "@/components/experience/guelph/artificial-intelligence-club";
import { EclipseExpositions } from "@/components/experience/guelph/eclipse-expositions";
import { EnactusGuelph } from "@/components/experience/guelph/enactus-guelph";
import { GoogleDeveloperStudentClub } from "@/components/experience/guelph/google-developer-student-club";
import { GuelphCyberSecuritySociety } from "@/components/experience/guelph/guelph-cyber-security-society";
import { SkiAndSnowboardClub } from "@/components/experience/guelph/ski-and-snowboard-club";
import { SocietyOfComputingAndInformationScience } from "@/components/experience/guelph/society-of-computing-and-information-science";
import { SolcoaTechnologies } from "@/components/experience/guelph/solcoa-technologies";
import { STEMFellowship } from "@/components/experience/guelph/stem-fellowship";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";
import { ProjectAccordion, type Project } from "@/components/project-accordion";

export const metadata: Metadata = {
  title: "University of Guelph",
  description: "Clubs, teams and projects from my Computer Science degree.",
};

const projects: Project[] = [
  {
    id: "socis",
    title: "Society of Computing and Information Science",
    icon: <Users />,
    content: <SocietyOfComputingAndInformationScience />,
    result: "Vice President of Technology, running socis.ca",
    tags: ["Vice President", "Lead Developer", "Systems Admin", "Project Manager"],
  },
  {
    id: "gdsc",
    title: "Google Developer Student Club",
    icon: <Code2 />,
    content: <GoogleDeveloperStudentClub />,
    result: "Led events and the GDSC Hacks 2024 hackathon",
    tags: ["Director", "Lead"],
  },
  {
    id: "gcss",
    title: "Guelph Cyber Security Society",
    icon: <Shield />,
    content: <GuelphCyberSecuritySociety />,
    result: "Led a machine learning turret project",
    tags: ["Project Lead", "Web Developer"],
  },
  {
    id: "stem-fellowship",
    title: "STEM Fellowship",
    icon: <GraduationCap />,
    content: <STEMFellowship />,
    tags: ["Researcher", "Optimization", "Algorithms"],
  },
  {
    id: "eclipse",
    title: "Eclipse Expositions",
    icon: <Building2 />,
    content: <EclipseExpositions />,
    tags: ["Developer", "Next.js", "tRPC", "PostgreSQL"],
  },
  {
    id: "solcoa",
    title: "Solcoa Technologies",
    icon: <Code2 />,
    content: <SolcoaTechnologies />,
    tags: ["Volunteer", "Full-Stack Developer"],
  },
  {
    id: "enactus",
    title: "Enactus Guelph",
    icon: <Users />,
    content: <EnactusGuelph />,
    tags: ["Web Developer", "Next.js", "tRPC", "Supabase"],
  },
  {
    id: "ski-club",
    title: "Ski & Snowboard Club",
    icon: <Mountain />,
    content: <SkiAndSnowboardClub />,
    tags: ["Software Developer", "Next.js", "Prisma", "PostgreSQL"],
  },
  {
    id: "ai-club",
    title: "Artificial Intelligence Club",
    icon: <Brain />,
    content: <ArtificialIntelligenceClub />,
    tags: ["Executive Team", "AI/ML"],
  },
];

export default function UniversityOfGuelphPage() {
  return (
    <PageShell
      breadcrumbs={[
        { label: "Experience", href: "/experience" },
        { label: "University of Guelph" },
      ]}
    >
      <PageHeader
        title="University of Guelph"
        facts={["Computer Science Student", "2023 - 2028", "Guelph, Ontario"]}
        tags={["TypeScript", "React", "Next.js", "Python", "Tailwind CSS"]}
      />
      <ProjectAccordion projects={projects} moreLabel="more clubs and teams" />
    </PageShell>
  );
}
