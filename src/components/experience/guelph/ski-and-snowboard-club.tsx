import { FileText, Layers } from "lucide-react";
import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function SkiAndSnowboardClub() {
  return (
    <DetailList>
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Developed and maintained a functional and visually appealing full-stack web
            application
          </li>
          <li>
            Leveraged Google Cloud Platform (GCP) and Vercel for hosting and deployment
          </li>
          <li>
            Designed and implemented a modern UI with NextUI, shadcn, and Tailwind CSS
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech Stack" icon={Layers}>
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
