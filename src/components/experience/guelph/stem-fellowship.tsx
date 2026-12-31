import { DetailCard, DetailList } from "@/components/detail-card";

export function STEMFellowship() {
  return (
    <DetailList>
      <DetailCard title="Summary">
        <ul>
          <li>
            I researched the Travelling Salesman Problem with four other students. We
            focused on combinatorial optimization, heuristics and approximation.
          </li>
          <li>
            We built algorithms and visualizations together, in over 3,000 lines of code.
          </li>
          <li>
            We presented our findings live to the judges of the Indicium research
            competition.
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
