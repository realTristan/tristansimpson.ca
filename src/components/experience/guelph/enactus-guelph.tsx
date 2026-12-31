import { FileText, Layers } from "lucide-react";
import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function EnactusGuelph() {
  return (
    <DetailList>
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Spearheaded the design and development of Enactus full-stack web applications
          </li>
          <li>
            Worked with a team of students to ideate and deploy social, economic, and
            environmental solutions
          </li>
          <li>
            Designed and developed Konsioux, connecting consumers with local and ethical
            brands
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <Label>Frontend:</Label> TypeScript, Next.js, Tailwind CSS
          </li>
          <li>
            <Label>Backend:</Label> tRPC, NextAuth
          </li>
          <li>
            <Label>Database:</Label> Supabase (PostgreSQL), Prisma
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
