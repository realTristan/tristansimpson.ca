import { ClipboardList, FileText, Layers, TrendingUp, Zap } from "lucide-react";
import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function FiservDNAAPI() {
  return (
    <DetailList>
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Co-led the development and enhancement of our Fiserv DNA API integration
          </li>
          <li>Implemented 10 new API endpoints for various business processes</li>
          <li>Established route & file organization standards and security protocols</li>
        </ul>
      </DetailCard>

      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <Label>Integration:</Label> Successfully connected three major systems to DNA
            API
          </li>
          <li>
            <Label>Security:</Label> Integrated appropriate security standards
          </li>
          <li>
            <Label>Scalability:</Label> Added 10 new API endpoints for future growth
          </li>
          <li>
            <Label>Maintainability:</Label>
            Established clear organization standards
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech Stack" icon={Layers}>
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

      <DetailCard title="Project Scope" icon={ClipboardList}>
        <ul>
          <li>
            Developed and implemented 10 new API endpoints for various business processes
          </li>
          <li>Established appropriate route and file organization standards</li>
          <li>Implemented robust security protocols and access controls</li>
          <li>Created detailed API documentation and integration guides</li>
          <li>Set up monitoring and logging for API performance and security</li>
        </ul>
      </DetailCard>

      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <Label>Integration Needs:</Label>
            Required updated and secure API routes for our Automatic Onboarding System
          </li>
          <li>
            <Label>System Requirements:</Label>
            Needed reliable endpoints for Commercial Loan Origination System
          </li>
          <li>
            <Label>Security:</Label> Required enhanced security for ID Verification
            project
          </li>
          <li>
            <Label>Standardization:</Label> Needed consistent API structure across all
            systems
          </li>
          <li>
            <Label>Future Growth:</Label> Required scalable API infrastructure for
            upcoming projects
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
