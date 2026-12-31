import { ClipboardList, FileText } from "lucide-react";
import { DetailCard, DetailList } from "@/components/detail-card";

export function STEMFellowship() {
  return (
    <DetailList>
      <DetailCard title="Summary" icon={FileText}>
        <p>
          Researched the Travelling Salesman Problem with four other students, focusing on
          combinatorial optimization, heuristic algorithms and approximation techniques.
        </p>
      </DetailCard>

      <DetailCard title="Project Scope" icon={ClipboardList}>
        <ul>
          <li>
            Built optimization algorithms and visualizations together, in a codebase of
            over 3,000 lines
          </li>
          <li>Presented our findings live to the Indicium research competition judges</li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
