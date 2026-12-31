import { ClipboardList, FileText, Layers, TrendingUp, Zap } from "lucide-react";
import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function YNCUTools() {
  return (
    <DetailList>
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Led the complete redesign and refactoring of our internal tools platform
          </li>
          <li>
            Modernized the frontend with React Hook Form, Zod, TanStack Router, and
            TanStack Query
          </li>
          <li>
            Enhanced key workflows including Equifax Credit Check, Performance Calculator,
            and Vendor Management
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <Label>Optimizations:</Label> Achieving significant performance &
            accessibility improvements
          </li>
          <li>
            <Label>Code Quality:</Label> Over 20,000 lines of code updated and improved
          </li>
          <li>
            <Label>Efficiency:</Label> Streamlined workflows for credit checks and vendor
            management
          </li>
          <li>
            <Label>Reliability:</Label> Eliminated numerous bugs and improved system
            stability
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <Label>Frontend:</Label> React, React Hook Form, Zod
          </li>
          <li>
            <Label>Routing & Data:</Label> TanStack Router, TanStack Query
          </li>
          <li>
            <Label>UI:</Label> Tailwind CSS, shadcn/ui
          </li>
          <li>
            <Label>Integration:</Label> Equifax API, Vendor Management Systems
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Project Scope" icon={ClipboardList}>
        <ul>
          <li>Completely redesigned and modernized the frontend interface</li>
          <li>
            Implemented form validation and type safety with React Hook Form and Zod
          </li>
          <li>
            Enhanced Equifax Credit Check workflow with improved error handling and user
            feedback
          </li>
          <li>Fixed numerous bugs and improved overall system stability</li>
        </ul>
      </DetailCard>

      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <Label>Performance:</Label> System was slow and inefficient, impacting daily
            operations
          </li>
          <li>
            <Label>Modernization:</Label> Needed to update to modern development practices
            and tools
          </li>
          <li>
            <Label>Reliability:</Label> Numerous bugs were affecting user experience and
            productivity
          </li>
          <li>
            <Label>Efficiency:</Label> Workflows needed optimization for better user
            experience
          </li>
          <li>
            <Label>Maintenance:</Label> Required better code organization and type safety
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
