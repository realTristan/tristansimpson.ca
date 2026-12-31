import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function ApplicantManagementDashboard() {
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
            It tracks every application through each stage of hiring, so nothing gets
            lost.
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Impact & Stats">
        <ul>
          <li>
            <Label>Cost savings:</Label> About $6,000 a year
          </li>
          <li>
            <Label>Time saved:</Label> Thousands of hours of reviewing applicants by hand
          </li>
          <li>
            <Label>Growth:</Label> We could take in a lot more applications and get
            through them faster
          </li>
          <li>
            <Label>Size:</Label> Over 50,000 lines of code
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech Stack">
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

      <DetailCard title="What I Built">
        <ul>
          <li>Filtering, sorting and search, so it&apos;s easy to find an applicant</li>
          <li>
            Automated workflows for reviewing applications, booking interviews and
            emailing candidates
          </li>
          <li>Real-time analytics for applications and team performance</li>
          <li>Connections to our HR systems and email platforms</li>
          <li>Role-based access and audit trails to keep applicant data safe</li>
        </ul>
      </DetailCard>

      <DetailCard title="Why We Did It">
        <ul>
          <li>
            <Label>Cost:</Label> The other options weren&apos;t in our budget
          </li>
          <li>
            <Label>Flexibility:</Label> Our hiring process is a bit different, so we
            needed custom features
          </li>
          <li>
            <Label>Old process:</Label> We tracked everything in Excel, which led to
            mistakes and couldn&apos;t keep up
          </li>
          <li>
            <Label>Analytics:</Label> We wanted our own metrics to improve how we hire
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
