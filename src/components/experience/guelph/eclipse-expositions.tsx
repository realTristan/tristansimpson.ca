import { ClipboardList, FileText, Layers, TrendingUp, Zap } from "lucide-react";
import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function EclipseExpositions() {
  return (
    <DetailList>
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Led the design and development of full-stack applications and UI components
          </li>
          <li>Spearheaded the migration from REST to tRPC</li>
          <li>Developed and deployed the Eclipse Expositions React component library</li>
        </ul>
      </DetailCard>

      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <Label>Architecture:</Label>
            Successfully migrated from REST to tRPC
          </li>
          <li>
            <Label>Components:</Label> Developed reusable React component library
          </li>
          <li>
            <Label>Performance:</Label> Optimized application performance
          </li>
          <li>
            <Label>Development:</Label> Improved team collaboration and code quality
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech Stack" icon={Layers}>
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

      <DetailCard title="Project Scope" icon={ClipboardList}>
        <ul>
          <li>Designed and implemented intuitive web interfaces</li>
          <li>Migrated from REST to tRPC architecture</li>
          <li>Developed React component library</li>
          <li>Refactored and optimized team code</li>
          <li>Implemented DevOps and workflow improvements</li>
        </ul>
      </DetailCard>

      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <Label>Architecture:</Label> Improve system performance and maintainability
          </li>
          <li>
            <Label>Development:</Label> Enhance team collaboration and code quality
          </li>
          <li>
            <Label>Experience:</Label> Build reusable components for future projects
          </li>
          <li>
            <Label>Innovation:</Label> Implement modern development practices
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
