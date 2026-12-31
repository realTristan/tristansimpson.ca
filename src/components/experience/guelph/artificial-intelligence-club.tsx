import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function ArtificialIntelligenceClub() {
  return (
    <DetailList>
      <DetailCard title="Summary">
        <ul>
          <li>Contributed to AI initiatives and projects</li>
          <li>Participated in executive team activities</li>
          <li>Collaborated on GitHub projects</li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech Stack">
        <ul>
          <li>
            <Label>Tools:</Label> GitHub, AI/ML technologies
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
