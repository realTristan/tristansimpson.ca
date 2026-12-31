import type { Metadata } from "next";
import { ReportPage } from "@/components/report/report-page";
import type { Report } from "@/components/report/types";

export const metadata: Metadata = {
  title: "Summer 2025 at YNCU",
  description: "Co-op work term report: Summer 2025 at YNCU.",
};

const report: Report = {
  title: "Summer 2025 at YNCU",
  term: "Summer 2025",
  company: { label: "YNCU", href: "/experience/yncu" },
  role: "Full Stack Developer Co-op",
  facts: ["Summer 2025", "Kitchener, Ontario"],

  summary:
    "Four months as a Full Stack Developer at a credit union, building systems that employees and members use every day.",
  introduction:
    "Before YNCU, I loved programming but had no real understanding of how software affects people's daily lives. It clicked when I worked alongside loan officers and saw our systems remove thousands of hours of manual work. The code was making people's jobs easier.",
  employer: {
    about: "A credit union that serves members across Ontario.",
    overview: [
      "Owned by its members",
      "Focused on digital banking and member experience",
      "Uses technology to run more efficiently",
    ],
    relevance:
      "The work covers full-stack development, databases, security and connecting different systems. It put what I learned in class to use on problems that affect thousands of people.",
  },
  roleSummary:
    "My projects saved the credit union over half a million dollars, made banking easier to reach for thousands of members, and improved the daily work of hundreds of employees.",
  built: [
    {
      title: "Commercial Loan Origination System (CLOS)",
      text: (
        <>
          Led design, development, data modelling, DevOps, security and user acceptance
          testing, and integrated Fiserv DNA for real-time banking data.{" "}
          <strong>Saved $500,000 at launch and $80,000 a year.</strong>
        </>
      ),
    },
    {
      title: "Account Opening System & ID Verification",
      text: (
        <>
          Built the Account Opening System with our CRM team on Salesforce, which brought
          in <strong>1,000+ new memberships online.</strong> Designed, built and deployed
          our ID verification system in under two months. It processed{" "}
          <strong>20,000+ IDs and removed 10,000+ hours</strong> of manual checks in
          branches.
        </>
      ),
    },
    {
      title: "YNCU Tools Refactor",
      text: (
        <>
          Led the redesign and refactor of a platform with 20,000+ lines of code, using
          React Hook Form, Zod and TanStack.{" "}
          <strong>
            It runs 10x faster in a fifth of the code, with dozens of accessibility
            improvements.
          </strong>
        </>
      ),
    },
    {
      title: "Three More Projects I Led",
      text: (
        <>
          The Mortgage Campaign brought in <strong>100+ leads and $30,000+.</strong> The
          Applicant Dashboard processed <strong>1,000+ applications</strong>, and together
          with the Workspace Dashboard it <strong>saves $22,000 a year.</strong>
        </>
      ),
    },
    {
      title: "Go Applications",
      text: "Led the development of smaller applications in Go, which run faster and use fewer resources.",
    },
  ],
  learned: [
    "Banking software needs to be rock solid. When you handle people's money and personal information, there's no room for mistakes. I learned to build secure systems that hold up under thousands of users.",
    "I also learned to break down big, messy problems. The 20,000-line YNCU Tools codebase seemed impossible at first, so I worked through it piece by piece. Now I'm comfortable jumping into a project no matter how complicated it looks.",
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
      title: "Improve Docker & Azure Skills",
      plan: "Pair with DevOps team for deployments and document processes in README",
      reflection:
        '"Pushing to Azure took a couple of tries, but once I got it right, I was able to pull the image and test without installing any Node dependencies. Writing the README cemented my understanding. Next, I want to optimize Docker images further."',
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
    "Algorithms and databases felt abstract in school. Now, when I'm optimizing a slow query or designing a new system, I understand why they matter.",
    "This term got me interested in fintech and how people manage their money. Handling loan applications and sensitive financial data prepared me for the complex, high-stakes projects I want to work on after graduation.",
  ],
  thanks: [
    "Thank you to the whole YNCU technology team for your mentorship, and for trusting me with bigger projects as the term went on.",
    "Thank you to my supervisors and every team we worked with for your patience, and to the University of Guelph co-op program for making this possible.",
    "And thank you Matt, Jeremy, Alex and Rabo for your support and guidance all term.",
  ],
};

export default function WorkTermReport() {
  return <ReportPage report={report} />;
}
