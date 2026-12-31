import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function WorkspaceManagementDashboard() {
  return (
    <DetailList>
      <DetailCard title="Summary">
        <ul>
          <li>
            I led this one, from the interface and data models to the backend, caching and
            security.
          </li>
          <li>I also ran code reviews, team meetings, user testing and demos.</li>
          <li>
            It handles bookings for facilities and workspaces, and signs in both employees
            and visitors.
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Impact & stats">
        <ul>
          <li>
            <Label>Cost savings:</Label> About $10,000 at launch, and $6,000 a year after
            that
          </li>
          <li>
            <Label>Size:</Label> Over 50,000 lines of code
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech stack">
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

      <DetailCard title="What I built">
        <ul>
          <li>Dashboards for facilities, workspaces and reservations</li>
          <li>Backend APIs that show what&apos;s available in real time</li>
          <li>Role-based sign-in, and a separate flow for visitors</li>
          <li>Caching, database indexes and faster queries</li>
          <li>Analytics that show how the spaces are used</li>
          <li>Docs, guides and templates to get new teammates up to speed</li>
        </ul>
      </DetailCard>

      <DetailCard title="Why we did it">
        <ul>
          <li>
            <Label>Cost:</Label> The other options weren&apos;t in our budget
          </li>
          <li>
            <Label>Flexibility:</Label> We needed custom features
          </li>
          <li>
            <Label>Analytics:</Label> We wanted our own visitor metrics
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
