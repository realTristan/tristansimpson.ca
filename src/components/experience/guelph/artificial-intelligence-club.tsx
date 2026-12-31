import { FileText, Layers } from "lucide-react";
import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function ArtificialIntelligenceClub() {
  return (
    <DetailList>
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>Contributed to AI initiatives and projects</li>
          <li>Participated in executive team activities</li>
          <li>Collaborated on GitHub projects</li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <Label>Tools:</Label> GitHub, AI/ML technologies
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
