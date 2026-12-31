import { ClipboardList, FileText, Layers, TrendingUp, Zap } from "lucide-react";
import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function MortgageCampaign() {
  return (
    <DetailList>
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>Led the development of five tailored websites for our mortgage campaign</li>
          <li>Integrated with Salesforce Marketing Cloud for campaign management</li>
          <li>Built custom components and workflows for each campaign website</li>
        </ul>
      </DetailCard>

      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <Label>Scale:</Label> Successfully launched five unique campaign websites
          </li>
          <li>
            <Label>Engagement:</Label> Increased member interaction with mortgage products
          </li>
          <li>
            <Label>Integration:</Label> Seamless connection with marketing automation
          </li>
          <li>
            <Label>Conversion:</Label> Improved lead generation and application rates
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech Stack" icon={Layers}>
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

      <DetailCard title="Project Scope" icon={ClipboardList}>
        <ul>
          <li>Designed and developed five unique campaign websites</li>
          <li>Created custom Lightning Web Components for each campaign</li>
          <li>Implemented marketing automation workflows</li>
          <li>Built lead capture and tracking systems</li>
          <li>Integrated with Salesforce Marketing Cloud for campaign management</li>
        </ul>
      </DetailCard>

      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <Label>Campaign Needs:</Label> Required tailored web applications for our
            mortgage campaign
          </li>
          <li>
            <Label>Member Experience:</Label> Needed to provide targeted information for
            different member segments
          </li>
          <li>
            <Label>Marketing:</Label> Required better tracking and automation of campaign
            performance
          </li>
          <li>
            <Label>Conversion:</Label> Needed to improve lead generation and application
            rates
          </li>
          <li>
            <Label>Integration:</Label> Required seamless connection with our marketing
            automation platform
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
