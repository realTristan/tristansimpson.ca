import { DetailCard, DetailList, Label } from "@/components/detail-card";

export function YNCUTools() {
  return (
    <DetailList>
      <DetailCard title="Summary">
        <ul>
          <li>I led the redesign and refactor of our whole internal tools platform.</li>
          <li>
            It covers things like Equifax credit checks, the performance calculator and
            vendor management.
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Impact & Stats">
        <ul>
          <li>
            <Label>Performance:</Label> It&apos;s a lot faster, and more accessible
          </li>
          <li>
            <Label>Reliability:</Label> Way fewer bugs, and it&apos;s more stable
          </li>
          <li>
            <Label>Workflows:</Label> Credit checks and vendor management take fewer steps
          </li>
          <li>
            <Label>Size:</Label> Over 20,000 lines of code reworked
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="Tech Stack">
        <ul>
          <li>
            <Label>Frontend:</Label> React, React Hook Form, Zod
          </li>
          <li>
            <Label>Routing & Data:</Label> TanStack Router, TanStack Query
          </li>
          <li>
            <Label>UI:</Label> Tailwind CSS, shadcn/ui
          </li>
          <li>
            <Label>Integration:</Label> Equifax API, Vendor Management Systems
          </li>
        </ul>
      </DetailCard>

      <DetailCard title="What I Built">
        <ul>
          <li>A completely new frontend</li>
          <li>Form validation and type safety with React Hook Form and Zod</li>
          <li>A better Equifax credit check, with clearer errors and feedback</li>
          <li>Fixes for a long list of bugs</li>
        </ul>
      </DetailCard>

      <DetailCard title="Why We Did It">
        <ul>
          <li>
            <Label>Performance:</Label> It was slow enough to get in the way of
            people&apos;s work
          </li>
          <li>
            <Label>Bugs:</Label> There were a lot of them, and people noticed
          </li>
          <li>
            <Label>Old code:</Label> It was hard to maintain, with outdated tools and no
            type safety
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
}
