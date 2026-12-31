import { ClipboardList, FileText, Layers, TrendingUp, Zap } from "lucide-react";
import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function AutomaticOnboardingSystem() {
  return (
    <DetailList>
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Developed, alongside four other team members, our Automatic Onboarding System
          </li>
          <li>
            Built an intuitive system for automating member onboarding workflows and
            document collection
          </li>
          <li>
            Integrated with our DNA API backend for real-time account creation and
            verification
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <Label>Efficiency:</Label> Reduced onboarding time from days to minutes
          </li>
          <li>
            <Label>Branch Experience:</Label> Significantly reduced branch congestion and
            wait times
          </li>
          <li>
            <Label>Accuracy:</Label> Eliminated manual data entry errors
          </li>
          <li>
            <Label>Scale:</Label> Successfully onboarded thousands of new members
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
            Designed and implemented automated onboarding workflows for all member
            touchpoints
          </li>
          <li>Built a centralized system for collecting and managing member documents</li>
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
            <Label>Member Experience:</Label> Long onboarding process was causing member
            frustration
          </li>
          <li>
            <Label>Efficiency:</Label> Manual onboarding was time-consuming and
            error-prone
          </li>
          <li>
            <Label>Branch Experience:</Label> Needed to reduce branch congestion during
            peak times
          </li>
          <li>
            <Label>Compliance:</Label> Required better tracking and verification of member
            information
          </li>
          <li>
            <Label>Growth:</Label> Needed to scale onboarding process for increasing
            member base
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
