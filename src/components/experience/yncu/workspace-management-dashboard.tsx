import { ClipboardList, FileText, Layers, TrendingUp, Zap } from "lucide-react";
import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function WorkspaceManagementDashboard() {
  return (
    <DetailList>
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Led the development of our Workspace Management Dashboard; Designed and
            implemented the interface, user journey; and caching, security, backend, and
            data models.
          </li>
          <li>
            Led code reviews, team meetings, user acceptance testing & demos, and more.
          </li>
          <li>Tailored facility, workspace, and reservation dashboards.</li>
          <li>Seamless authentication for YNCU employees and visitors.</li>
        </ul>
      </DetailCard>

      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <Label>Cost savings:</Label> ~$10,000 at launch and ~$6,000 per year
          </li>
          <li>
            <Label>Scale:</Label> Over 50,000 lines of code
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
            Designed and built the UI for facility, workspace, and reservation management.
          </li>
          <li>
            Created backend APIs with Node.js, Express, and Prisma for CRUD operations and
            real-time availability.
          </li>
          <li>Implemented role-based authentication and visitor access workflows.</li>
          <li>
            Optimized data fetching with caching and database indexes + efficient queries.
          </li>
          <li>
            Added analytics endpoints and dashboard visualizations for usage metrics.
          </li>
          <li>
            Documented components and on-boarded team members with guides and templates.
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <Label>Affordability:</Label> Other solutions weren&apos;t budget friendly
          </li>
          <li>
            <Label>Flexibility:</Label> Needed custom feature integration
          </li>
          <li>
            <Label>Analytics:</Label> Required custom visitor management metrics
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
