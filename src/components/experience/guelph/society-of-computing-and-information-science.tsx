import { FileText, Layers, TrendingUp, Zap } from "lucide-react";
import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function SocietyOfComputingAndInformationScience() {
  return (
    <DetailList>
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Led, organized, and managed tech initiatives, projects, and sponsorships as
            Vice President of Technology
          </li>
          <li>
            Developed and maintained the entire{" "}
            <a
              href="https://socis.ca"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400"
            >
              socis.ca
            </a>{" "}
            website as Lead Website Developer
          </li>
          <li>
            Managed system infrastructure and technical operations as Systems
            Administrator
          </li>
          <li>
            Coordinated project schedules, objectives, and timelines as Project Manager
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <Label>Website:</Label> Developed and maintained the complete{" "}
            <a
              href="https://socis.ca"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400"
            >
              socis.ca
            </a>{" "}
            platform
          </li>
          <li>
            <Label>Leadership:</Label> Managed multiple technical roles and
            responsibilities
          </li>
          <li>
            <Label>Projects:</Label> Coordinated various tech initiatives and sponsorships
          </li>
          <li>
            <Label>Infrastructure:</Label> Maintained system operations and technical
            infrastructure
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <Label>Frontend:</Label> Next.js, React, Tailwind CSS, TypeScript
          </li>
          <li>
            <Label>Backend:</Label> tRPC, Python
          </li>
          <li>
            <Label>Database:</Label> Supabase, MySQL, PostgreSQL
          </li>
          <li>
            <Label>Tools:</Label> Jira, Confluence, Google Calendar, Atlassian
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <Label>Community:</Label> Build and maintain a strong computing community at
            UofG
          </li>
          <li>
            <Label>Innovation:</Label> Foster technical innovation and learning
          </li>
          <li>
            <Label>Leadership:</Label> Provide technical leadership and guidance
          </li>
          <li>
            <Label>Development:</Label> Create and maintain essential technical
            infrastructure
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
