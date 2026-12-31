import { ClipboardList, FileText, Layers, TrendingUp, Zap } from "lucide-react";
import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function ApplicantManagementDashboard() {
  return (
    <DetailList>
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Led the development of our Applicant Management Dashboard; Designed and
            implemented the interface, user journey; and caching, security, backend, and
            data models.
          </li>
          <li>
            Led code reviews, team meetings, user acceptance testing & demos, and more.
          </li>
          <li>
            Built an intuitive dashboard for tracking, reviewing, and managing
            applications across all stages.
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <Label>Cost savings:</Label> ~$6,000 saved annually
          </li>
          <li>
            <Label>Scale:</Label> Over 50,000 lines of code
          </li>
          <li>
            <Label>Efficiency:</Label> Thousands of hours saved from manual applicant
            review.
          </li>
          <li>
            <Label>Growth:</Label> Significant increase in application volume and
            processing speed
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <Label>Frontend:</Label> Vite, React, shadcn, Tailwind CSS
          </li>
          <li>
            <Label>Monorepo:</Label> Turborepo
          </li>
          <li>
            <Label>Backend:</Label> Node.js, Express
          </li>
          <li>
            <Label>Database:</Label> Azure SQL, Prisma
          </li>
          <li>
            <Label>Cloud & Storage:</Label> Azure Web Apps, Azure Graph Client, Azure Blob
            Storage
          </li>
          <li>
            <Label>Data Fetching & Routing:</Label> TanStack Query, TanStack Router,
            OpenAPI
          </li>
          <li>
            <Label>Other:</Label> Python scripts for tooling and automation
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Project Scope" icon={ClipboardList}>
        <ul>
          <li>
            Designed and built an intuitive dashboard for tracking applications across all
            stages of the hiring process
          </li>
          <li>
            Implemented advanced filtering, sorting, and search capabilities for efficient
            applicant management
          </li>
          <li>
            Created automated workflows for application review, interview scheduling, and
            candidate communication
          </li>
          <li>
            Built real-time analytics and reporting features for tracking application
            metrics and team performance
          </li>
          <li>
            Integrated with existing HR systems and email platforms for seamless
            communication
          </li>
          <li>
            Developed role-based access controls and audit trails for secure applicant
            data management
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <Label>Affordability:</Label> Other solutions weren&apos;t budget friendly
          </li>
          <li>
            <Label>Flexibility:</Label> Required custom features to match our unique
            hiring process
          </li>
          <li>
            <Label>Legacy System:</Label> Excel-based tracking was error-prone and
            couldn&apos;t scale with our growing needs
          </li>
          <li>
            <Label>Analytics:</Label> Needed custom metrics and insights for optimizing
            our hiring process
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
