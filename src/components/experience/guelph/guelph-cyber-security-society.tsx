import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function GuelphCyberSecuritySociety() {
  return (
    <DetailList>
      <DetailCard title="Summary">
        <ul>
          <li>I led the machine learning turret project.</li>
          <li>I built the club&apos;s website.</li>
          <li>I designed and built its event management system.</li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech stack">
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
