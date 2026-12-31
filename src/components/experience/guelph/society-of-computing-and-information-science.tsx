import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function SocietyOfComputingAndInformationScience() {
  return (
    <DetailList>
      <DetailCard title="Summary">
        <ul>
          <li>
            I was the Vice President of Technology, so I ran our tech projects and
            sponsorships.
          </li>
          <li>
            I built and maintained all of{" "}
            <a
              href="https://socis.ca"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 transition-colors hover:text-blue-300"
            >
              socis.ca
            </a>{" "}
            as the lead website developer.
          </li>
          <li>
            I looked after our servers and infrastructure as the systems administrator.
          </li>
          <li>I kept projects on schedule as the project manager.</li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech stack">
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

      <DetailCard title="Why we did it">
        <ul>
          <li>
            <Label>Community:</Label> We wanted a strong computing community at UofG
          </li>
          <li>
            <Label>Learning:</Label> Students get to try new things and learn from each
            other
          </li>
          <li>
            <Label>Infrastructure:</Label> The society needs a website and systems that
            work
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
