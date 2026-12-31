import type { Metadata } from "next";
import { ReportPage } from "@/components/report/report-page";
import type { Report } from "@/components/report/types";

export const metadata: Metadata = {
  title: "Fall 2025 at TextNow",
  description: "Co-op work term report: Fall 2025 at TextNow.",
};

const report: Report = {
  title: "Fall 2025 at TextNow",
  term: "Fall 2025",
  company: { label: "TextNow", href: "/experience/textnow" },
  role: "Software Developer Co-op",
  facts: ["Fall 2025", "Remote / Waterloo, Ontario"],

  summary:
    "Four months of automation as a Software Developer: 20+ projects led and 200+ n8n workflows built for teams across the company.",
  introduction:
    "Before TextNow, I knew how to program but had little experience with automation. This term changed how I think about connecting systems. It clicked when I saw our workflows remove hundreds of hours of manual work, and whole teams get that time back.",
  employer: {
    about:
      "A telecommunications company that gives millions of people free calling and messaging.",
    overview: [
      "Serves millions of users around the world",
      "Invests in automation, workflows and data pipelines",
      "Uses technology to run more efficiently",
    ],
    relevance:
      "The work covers workflow automation, data pipelines and API integrations. It put what I learned in class to use on problems that affect thousands of people.",
  },
  roleSummary:
    "I led 20+ projects from idea to deployment, working mainly with n8n, Python and PostgreSQL. Each one solved a real problem for a team.",
  built: [
    {
      title: "Customer Support Copilot",
      text: (
        <>
          Built with our Customer Care team, using n8n and pgvector. It automates support
          work, improves response times and{" "}
          <strong>saves more than $15,000 a year.</strong>
        </>
      ),
    },
    {
      title: "Workflow Automation",
      text: (
        <>
          Built <strong>200+ n8n workflows</strong> for several departments, connected to
          20+ external APIs including Salesforce, Slack and Jira. They removed hundreds of
          hours of manual work and keep data consistent between systems.
        </>
      ),
    },
    {
      title: "Automatic Documentation",
      text: "Built systems that write technical documentation and keep it current as the code changes.",
    },
    {
      title: "Snowflake Data Pipelines",
      text: "Designed and built pipelines that sync data in real time, process thousands of records and feed the company's analytics.",
    },
    {
      title: "MCP Servers & TestRail Automation",
      text: "Built MCP (Model Context Protocol) servers that connect AI tools to our systems, and automated TestRail workflows so test coverage is easier to track.",
    },
  ],
  learned: [
    "When a system connects 20+ APIs, there's no room for brittle integrations. I learned to build workflows that handle failures and recover on their own.",
    "I also learned to see the bigger picture: how systems connect, where data gets stuck, and what would help a whole team. Now I'm comfortable designing a complex integration from scratch.",
  ],
  goals: [
    {
      area: "Professional & Ethical Behaviour - Leadership",
      title: "Help Team Members Become More Involved",
      plan: "Lead projects/features each sprint, pair for code reviews, and offer support after stand-ups",
      reflection:
        "\"Taking the lead on features felt uncomfortable at first, but after pairing with the team to review and refactor code, I realized I enjoy explaining my decisions and design choices. Next time, I'll try to sketch an outline of the feature in advance so I'm even more prepared.\"",
    },
    {
      area: "Communicating - Oral Communication",
      title: "Be More Confident Explaining Technical Ideas",
      plan: "Practice explaining projects out loud and give tech talks to team developers",
      reflection:
        "\"Recording my demo was ego-crushing at first; however, hearing my own voice helped a lot. I noticed I say 'um' a lot when I'm not sure of the next step. After practicing a few times, I could explain our code structure without pausing.\"",
    },
    {
      area: "Critical & Creative Thinking - Problem Solving",
      title: "Tackle Tricky Bugs with Multiple Solutions",
      plan: "List three possible causes before coding and practice with LeetCode problems",
      reflection:
        '"I tried brainstorming three solutions before coding a recent pagination bug. It felt slower at first, but I avoided a dead-end fix I would\'ve wasted time on. Solving LeetCode problems helped me structure my thoughts. Next, I want to challenge myself with dynamic programming."',
    },
    {
      area: "Literacy - Technological Literacy",
      title: "Master Workflow Automation & APIs",
      plan: "Build complex n8n workflows, integrate with 20+ external APIs, and document automation processes",
      reflection:
        '"Building my first complex n8n workflow with multiple API integrations was challenging, but once I understood the flow patterns, I could automate entire processes. Integrating with 20+ external APIs taught me how to handle different authentication methods and error handling. Next, I want to explore more advanced workflow orchestration patterns."',
    },
    {
      area: "Professional & Ethical Behaviour - Teamwork",
      title: "Build Stronger Collaboration Habits",
      plan: "Leave constructive code review comments, practice active listening, and offer help to teammates",
      reflection:
        "\"Leaving thoughtful comments in code reviews forced me to slow down and really read the code, not just skim. Next, I want to focus on recognizing when I should step back and let someone else lead, not just jump in to 'help' right away.\"",
    },
  ],
  next: [
    "APIs and databases felt abstract in school. Now, when I'm connecting several systems or optimizing a data pipeline, I understand why they matter and how they fit together.",
    "I'd like to keep working on projects that connect many systems after graduation. I'm most excited about where AI and automation meet, especially after building the Customer Support Copilot.",
  ],
  thanks: [
    "Thank you to the TextNow automation and integration team for your mentorship, and for trusting me to lead so many projects.",
    "Thank you to my supervisors and every team we worked with for your patience, and to the University of Guelph co-op program for making this possible.",
  ],
};

export default function WorkTermReport() {
  return <ReportPage report={report} />;
}
