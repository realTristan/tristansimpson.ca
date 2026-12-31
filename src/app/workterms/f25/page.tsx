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
      title: "Take Projects from Idea to Deployment",
      plan: "Lead automation projects for different teams, agree on what each one should fix before building it, and see it through to deployment",
      reflection:
        '"Leading 20+ projects sounds like a lot because it was. I couldn\'t just build whatever sounded cool, I had to figure out what was actually costing a team time and start there. Next time, I want to hand more pieces off instead of trying to hold everything myself."',
    },
    {
      area: "Communicating - Written Communication",
      title: "Keep Documentation Up to Date",
      plan: "Document workflows as I build them, and automate the parts that go out of date",
      reflection:
        "\"I like writing code a lot more than writing docs, so I built something that updates them when the code changes. It also made me notice how often docs explain what something does but not why it's there. That part's still on me.\"",
    },
    {
      area: "Critical & Creative Thinking - Problem Solving",
      title: "Build Workflows That Recover on Their Own",
      plan: "Plan for failed requests before building a workflow, and test what happens when an API goes down",
      reflection:
        "\"With 20+ APIs, something's always broken somewhere. I used to build the version where everything works and fix the rest later. Now I start with what happens when a request fails, and it's saved me from a lot of messes.\"",
    },
    {
      area: "Literacy - Technological Literacy",
      title: "Master Workflow Automation & APIs",
      plan: "Build complex n8n workflows, integrate with 20+ external APIs, and document automation processes",
      reflection:
        '"My first big n8n workflow was rough, but once the patterns clicked I could automate entire processes. Every API does auth and errors its own way, so I got a lot of practice with both. Next, I want to get into more advanced workflow orchestration."',
    },
    {
      area: "Professional & Ethical Behaviour - Teamwork",
      title: "Learn How Other Teams Work",
      plan: "Work directly with the teams I'm building for, starting with Customer Care, and use their feedback to improve each project",
      reflection:
        '"Building the Customer Support Copilot with Customer Care taught me to ask more questions before I start. They know their work way better than I do, and the best ideas came from them. Next, I want to get feedback even earlier."',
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
