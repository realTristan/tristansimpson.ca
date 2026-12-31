import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function EnactusGuelph() {
  return (
    <DetailList>
      <DetailCard title="Summary">
        <ul>
          <li>I led the design and development of Enactus&apos; full-stack web apps.</li>
          <li>
            I worked with a team of students on social, economic and environmental
            projects.
          </li>
          <li>
            I designed and built Konsioux, which helps people find local and ethical
            brands.
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech Stack">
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
