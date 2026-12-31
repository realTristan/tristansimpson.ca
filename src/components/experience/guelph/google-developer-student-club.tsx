import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function GoogleDeveloperStudentClub() {
  return (
    <DetailList>
      <DetailCard title="Summary">
        <ul>
          <li>
            I led the events team, which ran our workshops and the GDSC Hacks 2024
            hackathon.
          </li>
          <li>I built the backend for the hackathon&apos;s registration system.</li>
          <li>I hosted three workshops: React, OpenCV + ML and Gemini 101.</li>
          <li>I was also a judge at GDSC Hacks 2024.</li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech stack">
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

      <DetailCard title="Why we did it">
        <ul>
          <li>
            <Label>Learning:</Label> Students got to try Google&apos;s tools hands-on
          </li>
          <li>
            <Label>Community:</Label> We wanted a strong tech community at UofG
          </li>
          <li>
            <Label>Feedback:</Label> We talked to students to make the next events better
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
