import type { ReactNode } from "react";

export interface Goal {
  area: string;
  title: string;
  plan: string;
  reflection: string;
}

export interface Employer {
  about: string;
  overview: string[];
  relevance: string;
}

export interface BuiltItem {
  title: string;
  text: ReactNode;
}

export interface Report {
  title: string;
  term: string;
  company: { label: string; href: string };
  facts: string[];
  tags?: string[];
  summary: string;
  introduction: string;
  employer: Employer;
  goals: Goal[];
  role: string;
  roleSummary: string;
  built: BuiltItem[];
  learned: string[];
  next: string[];
  thanks: string[];
}
