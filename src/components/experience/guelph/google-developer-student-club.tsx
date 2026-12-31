import { ClipboardList, FileText, Layers, TrendingUp, Zap } from "lucide-react";
import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function GoogleDeveloperStudentClub() {
  return (
    <DetailList>
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Led the GDSC events team in organizing workshops and the GDSC Hacks 2024
            hackathon
          </li>
          <li>
            Developed the backend software for the GDSC Hacks 2024 event registration
            system
          </li>
          <li>Hosted workshops on React, OpenCV + ML, and Gemini 101</li>
        </ul>
      </DetailCard>

      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <Label>Events:</Label> Organized multiple workshops and hackathon
          </li>
          <li>
            <Label>Workshops:</Label> Hosted three major technical workshops
          </li>
          <li>
            <Label>Engagement:</Label> Connected with students to improve workshops and
            events
          </li>
          <li>
            <Label>Innovation:</Label> Created an engaging atmosphere for GDSC Hacks 2024
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <Label>Frontend:</Label> React, Angular, HTML/CSS, JavaScript
          </li>
          <li>
            <Label>Backend:</Label> TypeScript, Firebase
          </li>
          <li>
            <Label>Cloud:</Label> Google Cloud Platform (GCP)
          </li>
          <li>
            <Label>AI/ML:</Label> Gemini, OpenCV
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Project Scope" icon={ClipboardList}>
        <ul>
          <li>Organized and managed GDSC Hacks 2024 hackathon</li>
          <li>Developed event registration system</li>
          <li>Hosted technical workshops on various Google technologies</li>
          <li>Served as judge for GDSC Hacks 2024</li>
          <li>Connected with students to improve event quality</li>
        </ul>
      </DetailCard>

      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <Label>Learning:</Label> Expose students to Google technologies and
            development
          </li>
          <li>
            <Label>Community:</Label> Build a strong tech community at UofG
          </li>
          <li>
            <Label>Innovation:</Label> Foster creativity and technical skills
          </li>
          <li>
            <Label>Experience:</Label> Provide hands-on experience with modern
            technologies
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
