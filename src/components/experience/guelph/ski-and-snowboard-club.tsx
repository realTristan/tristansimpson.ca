import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function SkiAndSnowboardClub() {
  return (
    <DetailList>
      <DetailCard title="Summary">
        <ul>
          <li>I built and maintained the club&apos;s full-stack web app.</li>
          <li>I designed the UI with NextUI, shadcn and Tailwind CSS.</li>
          <li>It&apos;s hosted on Google Cloud Platform (GCP) and Vercel.</li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech stack">
        <ul>
          <li>
            <Label>Frontend:</Label> Next.js, Tailwind CSS, TypeScript
          </li>
          <li>
            <Label>Backend:</Label> Prisma
          </li>
          <li>
            <Label>Database:</Label> PostgreSQL
          </li>
          <li>
            <Label>Cloud:</Label> Google Cloud Platform (GCP), Vercel
          </li>
          <li>
            <Label>Tools:</Label> Jira, Confluence, Notion, Figma
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
