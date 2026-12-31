import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function CommercialLoanOriginationSystem() {
  return (
    <DetailList>
      <DetailCard title="Summary">
        <ul>
          <li>
            I led this one, from the interface and data models to the backend, caching and
            security.
          </li>
          <li>
            I also ran code reviews, team meetings, user testing and demos, and wrote the
            API docs.
          </li>
          <li>
            It&apos;s connected to Fiserv DNA for real-time banking data. The tools,
            security checks and tests I set up for it are now used in a lot of YNCU&apos;s
            projects.
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Impact & stats">
        <ul>
          <li>
            <Label>Cost savings:</Label> About $500,000 at launch, and $80,000 a year
            after that
          </li>
          <li>
            <Label>Other projects:</Label> They start faster, with better security checks
            and testing already in place
          </li>
          <li>
            <Label>Size:</Label> Over 100,000 lines of code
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
          <li>
            All of it: the UI components, backend services, data models, caching and
            security
          </li>
          <li>
            The dev tools, coding standards and security tests that later projects start
            from
          </li>
          <li>
            I also worked with the commercial team to figure out what they needed and help
            them switch over
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Why we did it">
        <ul>
          <li>
            <Label>New rules:</Label> FSRA got stricter about how loan data has to be
            captured
          </li>
          <li>
            <Label>Old process:</Label> Tracking applications in Excel meant duplicates
            and a lot of manual work
          </li>
          <li>
            <Label>Goal:</Label> Enter everything once, in a proper database that&apos;s
            accurate and easy to manage
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
