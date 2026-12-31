import { ClipboardList, FileText, Layers, TrendingUp, Zap } from "lucide-react";
import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function CommercialLoanOriginationSystem() {
  return (
    <DetailList>
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Led the development of our Commercial Loan Origination Software (CLOS);
            Designed and implemented the interface, user journey; and caching, security,
            backend, and data models.
          </li>
          <li>
            Led code reviews, team meetings, user acceptance testing & demos, API
            documentation (for future external use), and more.
          </li>
          <li>
            Integrated Fiserv DNA for real-time data and established the core tools,
            security checks, and testing routines that now power many of our projects.
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <Label>Cost savings:</Label> ~$500 000 saved at launch and ~$80 000 saved each
            year
          </li>
          <li>
            <Label>Scale:</Label> Over 100 000 lines of code
          </li>
          <li>
            <Label>Legacy:</Label> Established faster project starts, tighter security
            checks, and reliable testing across teams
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
            Built every piece of CLOS from UI components to backend services, data models,
            caching layer, and security framework
          </li>
          <li>Connected the system to Fiserv DNA for real-time data exchange</li>
          <li>
            Rolled out core development tools, coding standards, and security tests to
            support future initiatives
          </li>
          <li>
            Coordinated with commercial team members to gather requirements and ensure
            smooth user adoption
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <Label>New rules:</Label> FSRA introduced stricter data-capture standards
          </li>
          <li>
            <Label>Old process:</Label> Tracking applications in Excel led to duplicates
            and manual work
          </li>
          <li>
            <Label>Goal:</Label> Move to a relational database for one-time entry, data
            accuracy, and easier management
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
