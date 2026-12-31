import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function MortgageCampaign() {
  return (
    <DetailList>
      <DetailCard title="Summary">
        <ul>
          <li>
            I led the development of five websites for our mortgage campaign, each made
            for a different group of members.
          </li>
          <li>
            They&apos;re connected to Salesforce Marketing Cloud, which runs the campaign.
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Impact & Stats">
        <ul>
          <li>
            <Label>Results:</Label> More leads and more applications
          </li>
          <li>
            <Label>Members:</Label> More of them checked out our mortgages
          </li>
          <li>
            <Label>Automation:</Label> Leads go straight into our marketing tools
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech Stack">
        <ul>
          <li>
            <Label>Platform:</Label> Salesforce, Salesforce Marketing Cloud
          </li>
          <li>
            <Label>Frontend:</Label> HTML, CSS, JavaScript, Lightning Web Components
          </li>
          <li>
            <Label>Backend:</Label> Apex, SOQL
          </li>
          <li>
            <Label>Integration:</Label> Marketing Cloud APIs, Email Services
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="What I Built">
        <ul>
          <li>Five campaign websites, with custom components for each one</li>
          <li>Automated marketing workflows</li>
          <li>Lead capture and tracking</li>
        </ul>
      </DetailCard>

      <DetailCard title="Why We Did It">
        <ul>
          <li>
            <Label>Members:</Label> Different groups need different information
          </li>
          <li>
            <Label>Leads:</Label> We wanted more leads and applications
          </li>
          <li>
            <Label>Tracking:</Label> We needed a better way to see how the campaign was
            doing
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
