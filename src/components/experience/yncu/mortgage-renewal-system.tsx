import { FileText, Layers, Zap } from "lucide-react";
import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function MortgageRenewalSystem() {
  return (
    <DetailList>
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Led the development of our Mortgage Renewal System; Designed and implemented
            automated renewal workflows, member notifications, and employee dashboards.
          </li>
          <li>
            Built analytics and reporting features for tracking renewal rates and member
            engagement.
          </li>
          <li>
            Integrated with existing systems for seamless member communication and
            document management.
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
            <Label>Integration:</Label> Salesforce APIs, Email Services
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <Label>Member Experience:</Label> Large number of members needing mortgage
            renewals required a streamlined process
          </li>
          <li>
            <Label>Branch Efficiency:</Label> Needed to reduce branch congestion and
            improve staff productivity
          </li>
          <li>
            <Label>Digital Transformation:</Label>
            Moving from manual processes to automated workflows for better tracking and
            management
          </li>
          <li>
            <Label>Risk Management:</Label> Ensuring timely renewals and reducing the risk
            of missed opportunities
          </li>
          <li>
            <Label>Member Retention:</Label>
            Proactive engagement to maintain member relationships during renewal periods
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
