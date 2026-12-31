import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function IDVerification() {
  return (
    <DetailList>
      <DetailCard title="Summary">
        <ul>
          <li>
            I built this with four teammates. It keeps track of every member&apos;s ID and
            whether it&apos;s been verified.
          </li>
          <li>
            It&apos;s connected to our DNA API, so IDs are verified and reported on in
            real time.
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Impact & stats">
        <ul>
          <li>
            <Label>Scale:</Label> Over 20,000 member IDs verified
          </li>
          <li>
            <Label>Time saved:</Label> Thousands of hours of phone calls and manual checks
          </li>
          <li>
            <Label>Branches:</Label> A lot less crowding, and shorter waits
          </li>
          <li>
            <Label>Compliance:</Label> We know the ID status of every single member
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech stack">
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

      <DetailCard title="What we built">
        <ul>
          <li>Automated ID verification, wherever a member deals with us</li>
          <li>One place to track and manage ID documents</li>
          <li>Secure document storage and verification</li>
          <li>
            Connections to the systems we already used to message members and manage
            documents
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Why we did it">
        <ul>
          <li>
            <Label>Compliance:</Label> The rules require us to identify our members
          </li>
          <li>
            <Label>Scale:</Label> Over 20,000 members had to verify or update their ID
          </li>
          <li>
            <Label>Staff:</Label> Tracking it by hand was slow and easy to get wrong
          </li>
          <li>
            <Label>Members:</Label> Verifying an ID took too long
          </li>
          <li>
            <Label>Reporting:</Label> We needed reports on ID status without putting them
            together by hand
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
