import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function EclipseExpositions() {
  return (
    <DetailList>
      <DetailCard title="Summary">
        <ul>
          <li>I led the design and development of full-stack apps and UI components.</li>
          <li>I moved the API from REST to tRPC.</li>
          <li>I built and released the Eclipse Expositions React component library.</li>
        </ul>
      </DetailCard>

      <DetailCard title="Impact & stats">
        <ul>
          <li>
            <Label>Performance:</Label> The apps got faster
          </li>
          <li>
            <Label>Teamwork:</Label> Cleaner code that&apos;s easier to work on together
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech stack">
        <ul>
          <li>
            <Label>Frontend:</Label> Next.js, React, Tailwind CSS, TypeScript
          </li>
          <li>
            <Label>Backend:</Label> tRPC, Prisma
          </li>
          <li>
            <Label>Database:</Label> PostgreSQL
          </li>
          <li>
            <Label>Cloud:</Label> AWS, Vercel
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="What I built">
        <ul>
          <li>Web interfaces that are easy to use</li>
          <li>The React component library</li>
          <li>Refactors of the team&apos;s code to clean it up and speed it up</li>
          <li>DevOps and workflow improvements</li>
        </ul>
      </DetailCard>

      <DetailCard title="Why we did it">
        <ul>
          <li>
            <Label>Architecture:</Label> We wanted it to be faster and easier to maintain
          </li>
          <li>
            <Label>Components:</Label> Future projects can reuse them
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
