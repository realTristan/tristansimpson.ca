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
    "I spent four months at TextNow automating things. I led 20+ projects and built 200+ n8n workflows for teams across the company.",
  introduction:
    "Before TextNow, I knew how to program but I hadn't done much automation. This term changed how I think about connecting systems. It clicked when I saw our workflows save hundreds of hours of manual work and whole teams got that time back.",
  employer: {
    about:
      "TextNow is a telecom company that gives millions of people free calling and texting.",
    overview: [
      "Millions of users around the world",
      "Big on automation, workflows, and data pipelines",
      "Uses tech to cut down on manual work",
    ],
    relevance:
      "It's workflow automation, data pipelines, and a lot of API integrations. I got to take what I learned in class and use it on problems that affect thousands of people.",
  },
  roleSummary:
    "I led 20+ projects from idea to deployment, mostly with n8n, Python, and PostgreSQL. Every one of them fixed a real problem for a team.",
  built: [
    {
      title: "Customer Support Copilot",
      text: (
        <>
          I built this with our Customer Care team using n8n and pgvector. It automates
          support work, gets customers answers faster, and{" "}
          <strong>saves $15,000+ a year.</strong>
        </>
      ),
    },
    {
      title: "Workflow Automation",
      text: (
        <>
          I built <strong>200+ n8n workflows</strong> for a bunch of departments and
          hooked them up to 20+ APIs like Salesforce, Slack, and Jira. They&apos;ve saved
          hundreds of hours of manual work, and they keep the data in sync between
          systems.
        </>
      ),
    },
    {
      title: "Automatic Documentation",
      text: "I built systems that write our technical docs and update them when the code changes.",
    },
    {
      title: "Snowflake Data Pipelines",
      text: "I designed and built pipelines that sync data in real time. They go through thousands of records and feed the company's analytics.",
    },
    {
      title: "MCP Servers & TestRail Automation",
      text: "I built MCP (Model Context Protocol) servers so AI tools can talk to our systems. I also automated our TestRail workflows, so it's easier to see what's tested and what isn't.",
    },
  ],
  learned: [
    "When you're connecting 20+ APIs, something's going to break. I learned how to build workflows that can handle that and recover on their own.",
    "I also got better at seeing the bigger picture, like how systems connect, where data gets stuck, and what would actually help a whole team. Now I'm comfortable designing a complex integration from scratch.",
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
    "APIs and databases felt pretty abstract in school. Now when I'm connecting a bunch of systems or speeding up a data pipeline, I get why they matter and how they fit together.",
    "After I graduate, I'd love to keep working on projects that connect a lot of systems. I'm most excited about mixing AI with automation, especially after building the Customer Support Copilot.",
  ],
  thanks: [
    "Thanks to the TextNow automation and integration team for the mentorship, and for trusting me to lead so many projects.",
    "Thanks to my supervisors and every team we worked with for being so patient, and to the University of Guelph co-op program for making it happen.",
  ],
};

export default function WorkTermReport() {
  return <ReportPage report={report} />;
}
