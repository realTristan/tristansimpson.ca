import type { Metadata } from "next";
import { ReportPage } from "@/components/report/report-page";
import type { Report } from "@/components/report/types";

export const metadata: Metadata = {
  title: "Summer 2026 at TextNow",
  description: "Co-op work term report: Summer 2026 at TextNow.",
};

const report: Report = {
  title: "Summer 2026 at TextNow",
  term: "Summer 2026",
  company: { label: "TextNow", href: "/experience/textnow" },
  role: "Software Developer Co-op",
  facts: ["Summer 2026", "Waterloo, Ontario"],
  tags: ["Ruby on Rails", "React", "SQL", "Snowflake", "Python", "n8n", "JavaScript"],
  summary:
    "I'm back at TextNow for my second co-op term. Last fall I was mostly building n8n workflows. This time it's full-stack dashboards.",
  introduction:
    "Fall 2025 was all workflow automation and n8n. This summer I'm building internal dashboards and analytics tools that teams use every day. I'm bouncing between Ruby on Rails, React, Snowflake, Python, and n8n, and it's moving a lot faster than last term. I shipped eight systems in the first month, and honestly, writing the code is usually the easy part. It's harder to figure out what people actually need and get something useful in front of them quickly.",
  employer: {
    about:
      "TextNow is a telecom company that gives millions of people free calling and texting.",
    overview: [
      "Millions of users around the world",
      "Builds its own dashboards, analytics tools, and AI integrations",
      "Hosts its own internal tools",
    ],
    relevance:
      "The internal tools here cover a lot of what you learn in comp sci: SQL and relational databases, Rails APIs, React frontends, Snowflake for data, and a bunch of third-party integrations. It's a good place to take what you learned in class and use it on stuff that teams rely on every day.",
  },
  roleSummary:
    "I'm leading full-stack dashboard work across the company. I'm about a month in and I've already shipped eight production systems for HR, Legal, Customer Care, and Engineering.",
  built: [
    {
      title: "AI Analytics Dashboard",
      text: "This is the biggest one so far. It pulls in AI usage from across the company, cleans it up, and shows it all in one dashboard. It's built with Snowflake, Rails, and React, and it's hooked up to dozens of APIs (Claude, OpenAI, Cursor, and others).",
    },
    {
      title: "Metrics Dashboard Builder",
      text: "It's basically Wix, but for metrics dashboards. Teams can build their own without writing any code, and it all runs on TextNow's infrastructure.",
    },
    {
      title: "HR Analytics Dashboard",
      text: "HR can now see turnover, terminations, hires, new co-ops, promotions, and other workforce metrics all in one spot.",
    },
    {
      title: "Paid Time Off Dashboard",
      text: "This one's fully integrated with Dayforce and shows upcoming PTO by org, user, and team. It also flags work that might not get done because someone's going on leave, so managers can plan around it.",
    },
    {
      title: "Full DPIA Dashboard",
      text: "DPIA stands for Data Protection Impact Assessment. I built the whole workflow and dashboard, so Legal can do everything in one place, from intake to review to approval.",
    },
    {
      title: "Care Copilot",
      text: "I hooked up Confluence vector search and an AI agent inside Zendesk, so Customer Care agents can pull up the right docs while they're talking to customers.",
    },
    {
      title: "Recognition Dashboard",
      text: "I built charts and metrics so teams can see how they're recognizing each other's work.",
    },
    {
      title: "Unit Testing Agent",
      text: "I built an agent that writes unit tests automatically whenever someone opens a GitHub pull request.",
    },
  ],
  learned: [
    "Coming back for a second term made a big difference. I already knew the team and the tools, so I could just get going. Shipping eight systems in a month also showed me what happens when you move fast and don't think about architecture first. The AI Analytics Dashboard really forced me to get serious about normalizing data, caching, and making complicated analytics easy to read.",
    "The big change from Fall 2025 is going from n8n automation to full-stack product work. The Metrics Dashboard Builder (basically a no-code site builder on our own infra) was the hardest frontend I've done. I'm way more comfortable now owning something from the database schema all the way to the deployed UI, and I've got a much better idea of how Rails, React, Snowflake, and n8n fit together in production.",
  ],
  goals: [
    {
      area: "Professional & Ethical Behaviour - Leadership",
      title: "Own End-to-End Project Delivery",
      plan: "Lead dashboard projects from requirements gathering through deployment, coordinating with stakeholders across HR, Legal, and Engineering",
      reflection:
        '"Coming back for a second term, I felt a lot more comfortable owning things right away. The AI Analytics Dashboard was a lot to juggle at once: Snowflake pipelines, Rails APIs, React charts. Breaking it into smaller milestones and demoing early helped a ton."',
    },
    {
      area: "Communicating - Oral Communication",
      title: "Present Technical Work to Non-Technical Stakeholders",
      plan: "Demo dashboards to HR, Legal, and leadership teams; translate data insights into actionable business language",
      reflection:
        "\"Demoing the HR Analytics Dashboard to our People team made me realize I was explaining SQL when I should've been talking about turnover and hiring trends. The demos that went well weren't the flashiest ones. They were the ones where someone said they could use it tomorrow.\"",
    },
    {
      area: "Critical & Creative Thinking - Problem Solving",
      title: "Design Scalable Data Architectures",
      plan: "Architect multi-source data pipelines, handle API rate limits, and design schemas that support evolving dashboard requirements",
      reflection:
        '"The AI Analytics Dashboard pulls from dozens of APIs (Claude, OpenAI, Cursor, etc.) and they all work differently. Different auth, rate limits, response formats. I learned pretty quickly that normalizing everything in Snowflake upfront saves you from patching messes in React later."',
    },
    {
      area: "Literacy - Technological Literacy",
      title: "Master Full-Stack Dashboard Development",
      plan: "Build production Rails + React applications, integrate with Snowflake and external APIs, and deploy on internal infrastructure",
      reflection:
        '"The Metrics Dashboard Builder is basically a Wix-style site builder running on our own infra. It forced me to figure out component architecture, drag-and-drop state, and rendering in ways I never dealt with in school. Easily the hardest frontend I\'ve shipped so far."',
    },
    {
      area: "Professional & Ethical Behaviour - Teamwork",
      title: "Collaborate Across Departments",
      plan: "Work closely with HR, Legal, Customer Care, and Engineering teams to gather requirements and iterate on dashboard features",
      reflection:
        '"The DPIA Dashboard meant sitting with Legal and mapping their whole privacy impact assessment process into software. I learned that you can\'t really guess what people need from a ticket. You have to talk to the people doing the work."',
    },
  ],
  next: [
    "In school, you learn databases and web frameworks separately. Here I'm wiring Snowflake into Rails into React charts and plugging into a bunch of external APIs at the same time. You don't really get that from assignments.",
    "The AI Analytics Dashboard got me curious about how companies actually keep track of their AI tools. I think that's going to matter more and more, and I learned a lot building it from scratch. I'm looking forward to shipping more this term and taking what I've learned back to Guelph for my last couple years.",
  ],
  thanks: [
    "Thanks to everyone at TextNow for having me back and letting me run with some pretty big projects. I've grown a lot from shipping eight systems in the first month and building the AI Analytics Dashboard from scratch.",
    "Thanks to the HR, Legal, and Customer Care teams for working with me on the dashboards they use, and to the University of Guelph co-op program for setting this up.",
    "And thanks to the whole TextNow team for all the support this term.",
  ],
};

export default function WorkTermReport() {
  return <ReportPage report={report} />;
}
