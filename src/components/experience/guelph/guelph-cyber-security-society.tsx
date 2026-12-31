import { FileText, Layers } from "lucide-react";
import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function GuelphCyberSecuritySociety() {
  return (
    <DetailList>
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>Led the Machine Learning Turret Project</li>
          <li>Developed the Guelph Cyber Security Website</li>
          <li>Designed and developed an event management system</li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <Label>Frontend:</Label> Next.js, React, TypeScript
          </li>
          <li>
            <Label>Backend:</Label> tRPC
          </li>
          <li>
            <Label>Database:</Label> PostgreSQL, Prisma
          </li>
          <li>
            <Label>Tools:</Label> Vercel, Figma, Blob Storage
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
