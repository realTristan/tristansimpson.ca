"use client";

import { DetailCard, DetailList } from "@/components/detail-card";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";
import { ProjectAccordion, type Project } from "@/components/project-accordion";
import {
  Briefcase,
  ClipboardList,
  FileText,
  Globe,
  Layers,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

const Roles = () => {
  return (
    <DetailList>
      <DetailCard
        title="Software Developer"
        icon={Briefcase}
        meta="July 2023 - September 2023"
      >
        <ul>
          <li>Led the development of our corporate website</li>
          <li>Led the development of our internal communication platform (Pulse)</li>
          <li>Implemented secure document handling and user management systems</li>
          <li>Integrated with Azure services for data storage and management</li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const CorporateWebsite = () => {
  return (
    <DetailList>
      {/* Summary */}
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Delivered a corporate website optimized for accessibility, maintainability,
            and security
          </li>
          <li>
            Designed and developed an interactive dashboard for analytics and management
          </li>
          <li>Implemented secure document handling and user management systems</li>
        </ul>
      </DetailCard>
      {/* Impact & Stats */}
      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <span className="font-semibold text-white">Accessibility:</span> Optimized for
            all users and devices
          </li>
          <li>
            <span className="font-semibold text-white">Security:</span> Implemented robust
            security measures
          </li>
          <li>
            <span className="font-semibold text-white">Management:</span> Developed
            intuitive dashboard for analytics and user management
          </li>
          <li>
            <span className="font-semibold text-white">Maintenance:</span> Built with
            maintainability and scalability in mind
          </li>
        </ul>
      </DetailCard>
      {/* Tech Stack */}
      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <span className="font-semibold text-white">Frontend:</span> TypeScript,
            React.js, Next.js, Tailwind CSS, shadcn
          </li>
          <li>
            <span className="font-semibold text-white">Backend:</span> Azure, Azure SQL
            Server
          </li>
          <li>
            <span className="font-semibold text-white">Storage:</span> Azure Blob Storage
          </li>
          <li>
            <span className="font-semibold text-white">Tools:</span> Git, Figma
          </li>
        </ul>
      </DetailCard>
      {/* Project Scope */}
      <DetailCard title="Project Scope" icon={ClipboardList}>
        <ul>
          <li>Corporate website development and optimization</li>
          <li>Interactive dashboard implementation</li>
          <li>Analytics and reporting system</li>
          <li>User and document management</li>
          <li>Security and accessibility features</li>
        </ul>
      </DetailCard>
      {/* Why We Did It */}
      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <span className="font-semibold text-white">Accessibility:</span> Ensure the
            website is accessible to all users
          </li>
          <li>
            <span className="font-semibold text-white">Security:</span> Protect sensitive
            data and user information
          </li>
          <li>
            <span className="font-semibold text-white">Efficiency:</span> Streamline
            operations and management processes
          </li>
          <li>
            <span className="font-semibold text-white">Scalability:</span> Build a
            maintainable and scalable solution
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const Pulse = () => {
  return (
    <DetailList>
      {/* Summary */}
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>Delivered a tailored Jostle-like application saving ~$8,000 annually</li>
          <li>
            Implemented intuitive features including events, posts, announcements, and
            organization-wide emails
          </li>
          <li>Developed secure document storage and user management systems</li>
        </ul>
      </DetailCard>
      {/* Impact & Stats */}
      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <span className="font-semibold text-white">Cost Savings:</span> ~$8,000 annual
            savings
          </li>
          <li>
            <span className="font-semibold text-white">Features:</span> Natural internal
            communication platform
          </li>
          <li>
            <span className="font-semibold text-white">Security:</span> Secure document
            storage and user management
          </li>
          <li>
            <span className="font-semibold text-white">Integration:</span> Seamless
            integration with existing systems
          </li>
        </ul>
      </DetailCard>
      {/* Tech Stack */}
      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <span className="font-semibold text-white">Frontend:</span> TypeScript,
            React.js, Next.js, Tailwind CSS, shadcn
          </li>
          <li>
            <span className="font-semibold text-white">Backend:</span> Azure, Azure SQL
            Server
          </li>
          <li>
            <span className="font-semibold text-white">Storage:</span> Azure Blob Storage
          </li>
          <li>
            <span className="font-semibold text-white">Tools:</span> Git, Figma
          </li>
        </ul>
      </DetailCard>
      {/* Project Scope */}
      <DetailCard title="Project Scope" icon={ClipboardList}>
        <ul>
          <li>Internal communication platform development</li>
          <li>Event and announcement management</li>
          <li>Secure document storage system</li>
          <li>User management and permissions</li>
          <li>Email notification system</li>
        </ul>
      </DetailCard>
      {/* Why We Did It */}
      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <span className="font-semibold text-white">Cost Efficiency:</span> Reduce
            annual software costs
          </li>
          <li>
            <span className="font-semibold text-white">Communication:</span> Improve
            internal communication and collaboration
          </li>
          <li>
            <span className="font-semibold text-white">Security:</span> Ensure secure
            document storage and sharing
          </li>
          <li>
            <span className="font-semibold text-white">Customization:</span> Create a
            tailored solution for specific needs
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const projects: Project[] = [
  {
    id: "pulse",
    title: "Pulse",
    icon: Zap,
    Component: Pulse,
    result: "Internal communication platform that saves about $8,000 a year",
    tags: ["Lead Developer"],
  },
  {
    id: "corporate-website",
    title: "Corporate Website",
    icon: Globe,
    Component: CorporateWebsite,
    result: "Public website with an analytics dashboard",
    tags: ["Lead Developer"],
  },
  {
    id: "roles",
    title: "Roles",
    icon: Users,
    Component: Roles,
    result: "Software Developer, summer 2023",
    tags: [],
  },
];

export default function DominionLendingPage() {
  return (
    <PageShell
      breadcrumbs={[
        { label: "Experience", href: "/experience" },
        { label: "Dominion Lending" },
      ]}
    >
      <PageHeader
        title="Dominion Lending Centres"
        facts={["Software Developer", "Jul 2023 - Sep 2023", "Kitchener, Ontario"]}
        tags={["TypeScript", "React", "Next.js", "Azure", "Tailwind CSS"]}
      />
      <ProjectAccordion projects={projects} />
    </PageShell>
  );
}
