import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function FiservDNAAPI() {
  return (
    <DetailList>
      <DetailCard title="Summary">
        <ul>
          <li>
            I co-led the work on our API for Fiserv DNA, YNCU&apos;s core banking system.
          </li>
          <li>
            I added 10 endpoints, and set the standards for how routes and files are
            organized.
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Impact & stats">
        <ul>
          <li>
            <Label>Connections:</Label> Three major systems now get their data through it
          </li>
          <li>
            <Label>Growth:</Label> The 10 new endpoints are there for future projects too
          </li>
          <li>
            <Label>Security:</Label> Access controls and security checks on the API
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech stack">
        <ul>
          <li>
            <Label>Backend:</Label> Node.js, Express
          </li>
          <li>
            <Label>API:</Label> REST, OpenAPI
          </li>
          <li>
            <Label>Integration:</Label> Fiserv DNA Core Banking System
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="What I built">
        <ul>
          <li>10 new endpoints for different parts of the business</li>
          <li>Security protocols and access controls</li>
          <li>API docs and integration guides</li>
          <li>Monitoring and logging for performance and security</li>
        </ul>
      </DetailCard>

      <DetailCard title="Why we did it">
        <ul>
          <li>
            <Label>Onboarding:</Label> The Automatic Onboarding System needed secure,
            up-to-date routes
          </li>
          <li>
            <Label>Loans:</Label> The Commercial Loan Origination System needed endpoints
            it could rely on
          </li>
          <li>
            <Label>ID verification:</Label> This project needed tighter security
          </li>
          <li>
            <Label>Consistency:</Label> Every system should use the API the same way
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
