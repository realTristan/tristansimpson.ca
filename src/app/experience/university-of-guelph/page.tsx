"use client";

import {
  Users,
  Code2,
  Rocket,
  GraduationCap,
  Building2,
  Shield,
  Mountain,
  Brain,
} from "lucide-react";
import { FileText, Layers, ClipboardList, Zap, TrendingUp } from "lucide-react";
import { DetailCard, DetailList } from "@/components/detail-card";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";
import { ProjectAccordion, type Project } from "@/components/project-accordion";

const EngineeringAmbition = () => {
  return (
    <DetailList>
      {/* Summary */}
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>Founded and led a team of 15 student software engineers and designers</li>
          <li>
            Developed full-stack applications for companies, local organizations, and
            university clubs
          </li>
          <li>Managed project workflows and team coordination using ClickUp</li>
        </ul>
      </DetailCard>

      {/* Impact & Stats */}
      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <span className="font-semibold text-white">Team Size:</span> Led 15 student
            engineers and designers
          </li>
          <li>
            <span className="font-semibold text-white">Productivity:</span> Boosted team
            efficiency through collaborative innovation
          </li>
          <li>
            <span className="font-semibold text-white">Leadership:</span> Successfully
            managed software development and design teams
          </li>
          <li>
            <span className="font-semibold text-white">Projects:</span> Delivered multiple
            full-stack applications
          </li>
        </ul>
      </DetailCard>

      {/* Tech Stack */}
      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <span className="font-semibold text-white">Frontend:</span> Next.js, React,
            Tailwind CSS, TypeScript
          </li>
          <li>
            <span className="font-semibold text-white">Backend:</span> tRPC, Python
          </li>
          <li>
            <span className="font-semibold text-white">Database:</span> Supabase, MySQL,
            PostgreSQL
          </li>
          <li>
            <span className="font-semibold text-white">Tools:</span> ClickUp, Figma, Git,
            Vercel, AWS
          </li>
        </ul>
      </DetailCard>

      {/* Project Scope */}
      <DetailCard title="Project Scope" icon={ClipboardList}>
        <ul>
          <li>Led team collaboration for ideation, design, and implementation</li>
          <li>Managed project workflows, milestones, and documentation</li>
          <li>Reviewed and refactored team code</li>
          <li>Coordinated team meetings and brainstorming sessions</li>
          <li>Maintained development systems and infrastructure</li>
        </ul>
      </DetailCard>

      {/* Why We Did It */}
      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <span className="font-semibold text-white">Experience:</span> Provide
            real-world development experience for students
          </li>
          <li>
            <span className="font-semibold text-white">Innovation:</span> Create tailored
            solutions for local organizations
          </li>
          <li>
            <span className="font-semibold text-white">Learning:</span> Foster
            collaborative learning and skill development
          </li>
          <li>
            <span className="font-semibold text-white">Community:</span> Build connections
            between students and local organizations
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const GoogleDeveloperStudentClub = () => {
  return (
    <DetailList>
      {/* Summary */}
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Led the GDSC events team in organizing workshops and the GDSC Hacks 2024
            hackathon
          </li>
          <li>
            Developed the backend software for the GDSC Hacks 2024 event registration
            system
          </li>
          <li>Hosted workshops on React, OpenCV + ML, and Gemini 101</li>
        </ul>
      </DetailCard>

      {/* Impact & Stats */}
      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <span className="font-semibold text-white">Events:</span> Organized multiple
            workshops and hackathon
          </li>
          <li>
            <span className="font-semibold text-white">Workshops:</span> Hosted three
            major technical workshops
          </li>
          <li>
            <span className="font-semibold text-white">Engagement:</span> Connected with
            students to improve workshops and events
          </li>
          <li>
            <span className="font-semibold text-white">Innovation:</span> Created an
            engaging atmosphere for GDSC Hacks 2024
          </li>
        </ul>
      </DetailCard>

      {/* Tech Stack */}
      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <span className="font-semibold text-white">Frontend:</span> React, Angular,
            HTML/CSS, JavaScript
          </li>
          <li>
            <span className="font-semibold text-white">Backend:</span> TypeScript,
            Firebase
          </li>
          <li>
            <span className="font-semibold text-white">Cloud:</span> Google Cloud Platform
            (GCP)
          </li>
          <li>
            <span className="font-semibold text-white">AI/ML:</span> Gemini, OpenCV
          </li>
        </ul>
      </DetailCard>

      {/* Project Scope */}
      <DetailCard title="Project Scope" icon={ClipboardList}>
        <ul>
          <li>Organized and managed GDSC Hacks 2024 hackathon</li>
          <li>Developed event registration system</li>
          <li>Hosted technical workshops on various Google technologies</li>
          <li>Served as judge for GDSC Hacks 2024</li>
          <li>Connected with students to improve event quality</li>
        </ul>
      </DetailCard>

      {/* Why We Did It */}
      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <span className="font-semibold text-white">Learning:</span> Expose students to
            Google technologies and development
          </li>
          <li>
            <span className="font-semibold text-white">Community:</span> Build a strong
            tech community at UofG
          </li>
          <li>
            <span className="font-semibold text-white">Innovation:</span> Foster
            creativity and technical skills
          </li>
          <li>
            <span className="font-semibold text-white">Experience:</span> Provide hands-on
            experience with modern technologies
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const STEMFellowship = () => {
  return (
    <DetailList>
      {/* Summary */}
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>Led the STEM Fellowship events team in organizing workshops and events</li>
          <li>
            Developed the backend software for the STEM Fellowship event registration
            system
          </li>
          <li>Hosted workshops on React, OpenCV + ML, and Gemini 101</li>
        </ul>
      </DetailCard>

      {/* Impact & Stats */}
      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <span className="font-semibold text-white">Events:</span> Organized multiple
            workshops and events
          </li>
          <li>
            <span className="font-semibold text-white">Workshops:</span> Hosted three
            major technical workshops
          </li>
          <li>
            <span className="font-semibold text-white">Engagement:</span> Connected with
            students to improve workshops and events
          </li>
          <li>
            <span className="font-semibold text-white">Innovation:</span> Created an
            engaging atmosphere for STEM events
          </li>
        </ul>
      </DetailCard>

      {/* Tech Stack */}
      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <span className="font-semibold text-white">Frontend:</span> React, Angular,
            HTML/CSS, JavaScript
          </li>
          <li>
            <span className="font-semibold text-white">Backend:</span> TypeScript,
            Firebase
          </li>
          <li>
            <span className="font-semibold text-white">Cloud:</span> Google Cloud Platform
            (GCP)
          </li>
          <li>
            <span className="font-semibold text-white">AI/ML:</span> Gemini, OpenCV
          </li>
        </ul>
      </DetailCard>

      {/* Project Scope */}
      <DetailCard title="Project Scope" icon={ClipboardList}>
        <ul>
          <li>Organized and managed STEM events</li>
          <li>Developed event registration system</li>
          <li>Hosted technical workshops on various technologies</li>
          <li>Served as judge for STEM events</li>
          <li>Connected with students to improve event quality</li>
        </ul>
      </DetailCard>

      {/* Why We Did It */}
      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <span className="font-semibold text-white">Learning:</span> Expose students to
            STEM technologies and development
          </li>
          <li>
            <span className="font-semibold text-white">Community:</span> Build a strong
            tech community at UofG
          </li>
          <li>
            <span className="font-semibold text-white">Innovation:</span> Foster
            creativity and technical skills
          </li>
          <li>
            <span className="font-semibold text-white">Experience:</span> Provide hands-on
            experience with modern technologies
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const EclipseExpositions = () => {
  return (
    <DetailList>
      {/* Summary */}
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Led the design and development of full-stack applications and UI components
          </li>
          <li>Spearheaded the migration from REST to tRPC</li>
          <li>Developed and deployed the Eclipse Expositions React component library</li>
        </ul>
      </DetailCard>

      {/* Impact & Stats */}
      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <span className="font-semibold text-white">Architecture:</span>
            Successfully migrated from REST to tRPC
          </li>
          <li>
            <span className="font-semibold text-white">Components:</span> Developed
            reusable React component library
          </li>
          <li>
            <span className="font-semibold text-white">Performance:</span> Optimized
            application performance
          </li>
          <li>
            <span className="font-semibold text-white">Development:</span> Improved team
            collaboration and code quality
          </li>
        </ul>
      </DetailCard>

      {/* Tech Stack */}
      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <span className="font-semibold text-white">Frontend:</span> Next.js, React,
            Tailwind CSS, TypeScript
          </li>
          <li>
            <span className="font-semibold text-white">Backend:</span> tRPC, Prisma
          </li>
          <li>
            <span className="font-semibold text-white">Database:</span> PostgreSQL
          </li>
          <li>
            <span className="font-semibold text-white">Cloud:</span> AWS, Vercel
          </li>
        </ul>
      </DetailCard>

      {/* Project Scope */}
      <DetailCard title="Project Scope" icon={ClipboardList}>
        <ul>
          <li>Designed and implemented intuitive web interfaces</li>
          <li>Migrated from REST to tRPC architecture</li>
          <li>Developed React component library</li>
          <li>Refactored and optimized team code</li>
          <li>Implemented DevOps and workflow improvements</li>
        </ul>
      </DetailCard>

      {/* Why We Did It */}
      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <span className="font-semibold text-white">Architecture:</span> Improve system
            performance and maintainability
          </li>
          <li>
            <span className="font-semibold text-white">Development:</span> Enhance team
            collaboration and code quality
          </li>
          <li>
            <span className="font-semibold text-white">Experience:</span> Build reusable
            components for future projects
          </li>
          <li>
            <span className="font-semibold text-white">Innovation:</span> Implement modern
            development practices
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const SolcoaTechnologies = () => {
  return (
    <DetailList>
      {/* Summary */}
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>Designed and developed web applications and software solutions</li>
          <li>Contributed to science and technology initiatives</li>
        </ul>
      </DetailCard>

      {/* Tech Stack */}
      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <span className="font-semibold text-white">Web Development:</span> Full-stack
            development
          </li>
          <li>
            <span className="font-semibold text-white">Software:</span> Custom software
            solutions
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const EnactusGuelph = () => {
  return (
    <DetailList>
      {/* Summary */}
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Spearheaded the design and development of Enactus full-stack web applications
          </li>
          <li>
            Worked with a team of students to ideate and deploy social, economic, and
            environmental solutions
          </li>
          <li>
            Designed and developed Konsioux, connecting consumers with local and ethical
            brands
          </li>
        </ul>
      </DetailCard>

      {/* Tech Stack */}
      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <span className="font-semibold text-white">Frontend:</span> TypeScript,
            Next.js, Tailwind CSS
          </li>
          <li>
            <span className="font-semibold text-white">Backend:</span> tRPC, NextAuth
          </li>
          <li>
            <span className="font-semibold text-white">Database:</span> Supabase
            (PostgreSQL), Prisma
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const GuelphCyberSecuritySociety = () => {
  return (
    <DetailList>
      {/* Summary */}
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>Led the Machine Learning Turret Project</li>
          <li>Developed the Guelph Cyber Security Website</li>
          <li>Designed and developed an event management system</li>
        </ul>
      </DetailCard>

      {/* Tech Stack */}
      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <span className="font-semibold text-white">Frontend:</span> Next.js, React,
            TypeScript
          </li>
          <li>
            <span className="font-semibold text-white">Backend:</span> tRPC
          </li>
          <li>
            <span className="font-semibold text-white">Database:</span> PostgreSQL, Prisma
          </li>
          <li>
            <span className="font-semibold text-white">Tools:</span> Vercel, Figma, Blob
            Storage
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const SocietyOfComputingAndInformationScience = () => {
  return (
    <DetailList>
      {/* Summary */}
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Led, organized, and managed tech initiatives, projects, and sponsorships as
            Vice President of Technology
          </li>
          <li>
            Developed and maintained the entire{" "}
            <a
              href="https://socis.ca"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400"
            >
              socis.ca
            </a>{" "}
            website as Lead Website Developer
          </li>
          <li>
            Managed system infrastructure and technical operations as Systems
            Administrator
          </li>
          <li>
            Coordinated project schedules, objectives, and timelines as Project Manager
          </li>
        </ul>
      </DetailCard>

      {/* Impact & Stats */}
      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <span className="font-semibold text-white">Website:</span> Developed and
            maintained the complete{" "}
            <a
              href="https://socis.ca"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400"
            >
              socis.ca
            </a>{" "}
            platform
          </li>
          <li>
            <span className="font-semibold text-white">Leadership:</span> Managed multiple
            technical roles and responsibilities
          </li>
          <li>
            <span className="font-semibold text-white">Projects:</span> Coordinated
            various tech initiatives and sponsorships
          </li>
          <li>
            <span className="font-semibold text-white">Infrastructure:</span> Maintained
            system operations and technical infrastructure
          </li>
        </ul>
      </DetailCard>

      {/* Tech Stack */}
      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <span className="font-semibold text-white">Frontend:</span> Next.js, React,
            Tailwind CSS, TypeScript
          </li>
          <li>
            <span className="font-semibold text-white">Backend:</span> tRPC, Python
          </li>
          <li>
            <span className="font-semibold text-white">Database:</span> Supabase, MySQL,
            PostgreSQL
          </li>
          <li>
            <span className="font-semibold text-white">Tools:</span> Jira, Confluence,
            Google Calendar, Atlassian
          </li>
        </ul>
      </DetailCard>

      {/* Why We Did It */}
      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <span className="font-semibold text-white">Community:</span> Build and
            maintain a strong computing community at UofG
          </li>
          <li>
            <span className="font-semibold text-white">Innovation:</span> Foster technical
            innovation and learning
          </li>
          <li>
            <span className="font-semibold text-white">Leadership:</span> Provide
            technical leadership and guidance
          </li>
          <li>
            <span className="font-semibold text-white">Development:</span> Create and
            maintain essential technical infrastructure
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const SkiAndSnowboardClub = () => {
  return (
    <DetailList>
      {/* Summary */}
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Developed and maintained a functional and visually appealing full-stack web
            application
          </li>
          <li>
            Leveraged Google Cloud Platform (GCP) and Vercel for hosting and deployment
          </li>
          <li>
            Designed and implemented a modern UI with NextUI, shadcn, and Tailwind CSS
          </li>
        </ul>
      </DetailCard>

      {/* Tech Stack */}
      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <span className="font-semibold text-white">Frontend:</span> Next.js, Tailwind
            CSS, TypeScript
          </li>
          <li>
            <span className="font-semibold text-white">Backend:</span> Prisma
          </li>
          <li>
            <span className="font-semibold text-white">Database:</span> PostgreSQL
          </li>
          <li>
            <span className="font-semibold text-white">Cloud:</span> Google Cloud Platform
            (GCP), Vercel
          </li>
          <li>
            <span className="font-semibold text-white">Tools:</span> Jira, Confluence,
            Notion, Figma
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const ArtificialIntelligenceClub = () => {
  return (
    <DetailList>
      {/* Summary */}
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>Contributed to AI initiatives and projects</li>
          <li>Participated in executive team activities</li>
          <li>Collaborated on GitHub projects</li>
        </ul>
      </DetailCard>

      {/* Tech Stack */}
      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <span className="font-semibold text-white">Tools:</span> GitHub, AI/ML
            technologies
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const projects: Project[] = [
  {
    id: "engineering-ambition",
    title: "Engineering Ambition",
    icon: Rocket,
    Component: EngineeringAmbition,
    tags: ["Founder", "Lead"],
  },
  {
    id: "gdsc",
    title: "Google Developer Student Club",
    icon: Code2,
    Component: GoogleDeveloperStudentClub,
    tags: ["Director", "Lead"],
  },
  {
    id: "stem-fellowship",
    title: "STEM Fellowship",
    icon: GraduationCap,
    Component: STEMFellowship,
    tags: ["Researcher"],
  },
  {
    id: "eclipse",
    title: "Eclipse Expositions",
    icon: Building2,
    Component: EclipseExpositions,
    tags: ["Developer"],
  },
  {
    id: "solcoa",
    title: "Solcoa Technologies",
    icon: Code2,
    Component: SolcoaTechnologies,
    tags: ["Volunteer Developer"],
  },
  {
    id: "enactus",
    title: "Enactus Guelph",
    icon: Users,
    Component: EnactusGuelph,
    tags: ["Web Developer"],
  },
  {
    id: "gcss",
    title: "Guelph Cyber Security Society",
    icon: Shield,
    Component: GuelphCyberSecuritySociety,
    tags: ["Project Lead", "Web Developer"],
  },
  {
    id: "socis",
    title: "Society of Computing and Information Science",
    icon: Users,
    Component: SocietyOfComputingAndInformationScience,
    tags: ["Vice President", "Lead Developer", "Systems Admin", "Project Manager"],
  },
  {
    id: "ski-club",
    title: "Ski & Snowboard Club",
    icon: Mountain,
    Component: SkiAndSnowboardClub,
    tags: ["Software Developer"],
  },
  {
    id: "ai-club",
    title: "Artificial Intelligence Club",
    icon: Brain,
    Component: ArtificialIntelligenceClub,
    tags: ["Executive Team"],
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
      <ProjectAccordion projects={projects} />
    </PageShell>
  );
}
