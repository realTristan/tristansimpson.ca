import type { Metadata } from "next";
import {
  Banknote,
  IdCard,
  LayoutDashboard,
  Link2,
  Rocket,
  Users,
  Wrench,
} from "lucide-react";
import { ApplicantManagementDashboard } from "@/components/experience/yncu/applicant-management-dashboard";
import { AutomaticOnboardingSystem } from "@/components/experience/yncu/automatic-onboarding-system";
import { CommercialLoanOriginationSystem } from "@/components/experience/yncu/commercial-loan-origination-system";
import { FiservDNAAPI } from "@/components/experience/yncu/fiserv-dna-api";
import { IDVerification } from "@/components/experience/yncu/id-verification";
import { MortgageCampaign } from "@/components/experience/yncu/mortgage-campaign";
import { MortgageRenewalSystem } from "@/components/experience/yncu/mortgage-renewal-system";
import { WorkspaceManagementDashboard } from "@/components/experience/yncu/workspace-management-dashboard";
import { YNCUTools } from "@/components/experience/yncu/yncu-tools";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";
import { ProjectAccordion, type Project } from "@/components/project-accordion";

export const metadata: Metadata = {
  title: "YNCU",
  description:
    "Commercial lending, ID verification and internal platforms built at Your Neighbourhood Credit Union.",
};

const projects: Project[] = [
  {
    id: "clos",
    title: "Commercial Loan Origination System",
    icon: <Banknote />,
    content: <CommercialLoanOriginationSystem />,
    result: "Saved $500,000 at launch and $80,000 a year",
    tags: ["Lead", "React", "Node.js", "Azure SQL"],
  },
  {
    id: "id-verification",
    title: "ID Verification",
    icon: <IdCard />,
    content: <IDVerification />,
    result: "Processed 20,000+ IDs and saved thousands of hours",
    tags: ["Salesforce", "DNA API"],
  },
  {
    id: "mortgage-campaign",
    title: "Mortgage Campaign",
    icon: <Banknote />,
    content: <MortgageCampaign />,
    result: "Five websites that brought in 100+ leads and $30,000+",
    tags: ["Lead", "Salesforce", "Marketing Cloud"],
  },
  {
    id: "workspace",
    title: "Workspace Management Dashboard",
    icon: <LayoutDashboard />,
    content: <WorkspaceManagementDashboard />,
    tags: ["Lead", "React", "Node.js", "Azure SQL"],
  },
  {
    id: "applicant",
    title: "Applicant Management Dashboard",
    icon: <Users />,
    content: <ApplicantManagementDashboard />,
    tags: ["Lead", "React", "Node.js", "Azure SQL"],
  },
  {
    id: "mortgage-renewal",
    title: "Mortgage Renewal System",
    icon: <Banknote />,
    content: <MortgageRenewalSystem />,
    tags: ["Lead", "Salesforce"],
  },
  {
    id: "fiserv",
    title: "Fiserv DNA API",
    icon: <Link2 />,
    content: <FiservDNAAPI />,
    tags: ["Co-Lead", "Node.js", "Express", "OpenAPI"],
  },
  {
    id: "onboarding",
    title: "Automatic Onboarding System",
    icon: <Rocket />,
    content: <AutomaticOnboardingSystem />,
    tags: ["Salesforce", "DNA API"],
  },
  {
    id: "yncu-tools",
    title: "YNCU Tools",
    icon: <Wrench />,
    content: <YNCUTools />,
    tags: ["Refactor", "React", "TanStack", "Zod"],
  },
];

export default function YNCUPage() {
  return (
    <PageShell
      breadcrumbs={[{ label: "Experience", href: "/experience" }, { label: "YNCU" }]}
    >
      <PageHeader
        title="Your Neighbourhood Credit Union"
        facts={["Full Stack Developer", "Jun 2024 - Sep 2025", "Kitchener, Ontario"]}
        tags={["TypeScript", "React", "Next.js", "tRPC", "Azure", "shadcn"]}
      />
      <ProjectAccordion projects={projects} />
    </PageShell>
  );
}
