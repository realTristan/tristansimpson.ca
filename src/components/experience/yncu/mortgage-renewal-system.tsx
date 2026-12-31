import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function MortgageRenewalSystem() {
  return (
    <DetailList>
      <DetailCard title="Summary">
        <ul>
          <li>
            I led this one. It automates mortgage renewals, notifies members and gives
            employees a dashboard to manage it all.
          </li>
          <li>It has analytics for renewal rates and member engagement.</li>
          <li>
            It&apos;s connected to the systems we already used to message members and
            manage documents.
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
            <Label>Integration:</Label> Salesforce APIs, Email Services
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Why We Did It">
        <ul>
          <li>
            <Label>Members:</Label> A lot of mortgages were up for renewal, so it had to
            be easy
          </li>
          <li>
            <Label>Branches:</Label> Less crowding, and more time for staff to do other
            work
          </li>
          <li>
            <Label>Manual work:</Label> Automated renewals are easier to track and manage
          </li>
          <li>
            <Label>Risk:</Label> Renewals have to happen on time, and we didn&apos;t want
            to miss any
          </li>
          <li>
            <Label>Relationships:</Label> It gives us a reason to reach out before a
            renewal is due
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
