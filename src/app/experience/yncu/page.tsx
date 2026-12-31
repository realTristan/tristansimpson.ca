"use client";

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

const projects: Project[] = [
  {
    id: "clos",
    title: "Commercial Loan Origination System",
    icon: Banknote,
    Component: CommercialLoanOriginationSystem,
    result: "Saved $500,000 at launch and $80,000 a year",
    tags: ["Lead"],
  },
  {
    id: "id-verification",
    title: "ID Verification",
    icon: IdCard,
    Component: IDVerification,
    result: "Processed 20,000+ IDs and saved thousands of hours",
    tags: ["Salesforce"],
  },
  {
    id: "mortgage-campaign",
    title: "Mortgage Campaign",
    icon: Banknote,
    Component: MortgageCampaign,
    result: "Five websites that brought in 100+ leads and $30,000+",
    tags: ["Lead"],
  },
  {
    id: "workspace",
    title: "Workspace Management Dashboard",
    icon: LayoutDashboard,
    Component: WorkspaceManagementDashboard,
    tags: ["Lead"],
  },
  {
    id: "applicant",
    title: "Applicant Management Dashboard",
    icon: Users,
    Component: ApplicantManagementDashboard,
    tags: ["Lead"],
  },
  {
    id: "mortgage-renewal",
    title: "Mortgage Renewal System",
    icon: Banknote,
    Component: MortgageRenewalSystem,
    tags: ["Lead"],
  },
  {
    id: "fiserv",
    title: "Fiserv DNA API",
    icon: Link2,
    Component: FiservDNAAPI,
    tags: ["Co-Lead"],
  },
  {
    id: "onboarding",
    title: "Automatic Onboarding System",
    icon: Rocket,
    Component: AutomaticOnboardingSystem,
    tags: ["Salesforce"],
  },
  {
    id: "yncu-tools",
    title: "YNCU Tools",
    icon: Wrench,
    Component: YNCUTools,
    tags: ["Refactor"],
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
