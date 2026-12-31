import { FileText, Layers } from "lucide-react";
import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function SolcoaTechnologies() {
  return (
    <DetailList>
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>Designed and developed web applications and software solutions</li>
          <li>Contributed to science and technology initiatives</li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <Label>Web Development:</Label> Full-stack development
          </li>
          <li>
            <Label>Software:</Label> Custom software solutions
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
