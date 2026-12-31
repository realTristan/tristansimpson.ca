import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function AutomaticOnboardingSystem() {
  return (
    <DetailList>
      <DetailCard title="Summary">
        <ul>
          <li>
            I built this with four teammates. It opens accounts for new members without
            the manual work.
          </li>
          <li>
            It&apos;s connected to our DNA API, so accounts are created and verified in
            real time.
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Impact & Stats">
        <ul>
          <li>
            <Label>Speed:</Label> Onboarding went from days to minutes
          </li>
          <li>
            <Label>Branches:</Label> A lot less crowding, and shorter waits
          </li>
          <li>
            <Label>Accuracy:</Label> No more mistakes from typing data in by hand
          </li>
          <li>
            <Label>Scale:</Label> Thousands of new members onboarded
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech Stack">
        <ul>
          <li>
            <Label>Platform:</Label> Salesforce
          </li>
          <li>
            <Label>Frontend:</Label> HTML, CSS, JavaScript, Apex, Lightning Web Components
          </li>
          <li>
            <Label>Database:</Label> SOQL
          </li>
          <li>
            <Label>Integration:</Label> Salesforce APIs, Email Services, DNA API Backend
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="What We Built">
        <ul>
          <li>Automated onboarding, wherever a member signs up</li>
          <li>One place to collect and manage member documents</li>
          <li>Secure document storage and verification</li>
          <li>
            Connections to the systems we already used to message members and manage
            documents
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Why We Did It">
        <ul>
          <li>
            <Label>Members:</Label> Onboarding took so long that people got frustrated
          </li>
          <li>
            <Label>Staff:</Label> Doing it by hand was slow and easy to get wrong
          </li>
          <li>
            <Label>Branches:</Label> They got really busy at peak times
          </li>
          <li>
            <Label>Compliance:</Label> We needed a better way to track and verify member
            information
          </li>
          <li>
            <Label>Growth:</Label> The old process couldn&apos;t keep up with new members
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
