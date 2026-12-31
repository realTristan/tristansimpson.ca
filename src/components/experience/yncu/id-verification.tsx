import { ClipboardList, FileText, Layers, TrendingUp, Zap } from "lucide-react";
import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function IDVerification() {
  return (
    <DetailList>
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Developed, alongside four other team members, our Automatic ID Verification
            System
          </li>
          <li>
            Built an intuitive system for tracking and managing member identification
            documents across all channels.
          </li>
          <li>
            Integrated with our DNA API backend for real-time verification and compliance
            reporting.
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <Label>Efficiency:</Label> Thousands of hours saved in phone calls and manual
            verification
          </li>
          <li>
            <Label>Branch Experience:</Label> Significantly reduced branch congestion and
            wait times
          </li>
          <li>
            <Label>Compliance:</Label> 100% tracking of member identification status
          </li>
          <li>
            <Label>Scale:</Label> Successfully processed over 20,000 member ID
            verifications
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech Stack" icon={Layers}>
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

      <DetailCard title="Project Scope" icon={ClipboardList}>
        <ul>
          <li>
            Designed and implemented automated ID verification workflows for all member
            touchpoints
          </li>
          <li>
            Built a centralized system for tracking and managing member identification
            documents
          </li>
          <li>
            Integrated with existing systems for seamless member communication and
            document management
          </li>
          <li>Implemented secure document storage and verification processes</li>
        </ul>
      </DetailCard>

      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <Label>Compliance:</Label> Required to meet SEC regulations for member
            identification
          </li>
          <li>
            <Label>Scale:</Label> Over 20,000 members needed ID verification or updates
          </li>
          <li>
            <Label>Efficiency:</Label> Manual tracking of ID information was
            time-consuming and error-prone
          </li>
          <li>
            <Label>Member Experience:</Label> Needed to streamline the verification
            process and reduce wait times
          </li>
          <li>
            <Label>Reporting:</Label> Required automated system for tracking and reporting
            ID status
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
