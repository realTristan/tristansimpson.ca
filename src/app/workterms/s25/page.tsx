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
    "I spent four months as a Full Stack Developer at YNCU, building stuff that employees and members use every day.",
  introduction:
    "Before YNCU, I loved programming but I didn't really get how much software affects people's day-to-day. Then I started working with loan officers and watched our systems wipe out thousands of hours of manual work. That's when it clicked: the code I was writing was actually making people's jobs easier.",
  employer: {
    about: "YNCU is a credit union with members across Ontario.",
    overview: [
      "Owned by its members",
      "Focused on digital banking and member experience",
      "Uses tech to cut down on manual work",
    ],
    relevance:
      "It's a bit of everything: full-stack development, databases, security, and getting different systems to talk to each other. I got to take what I learned in class and use it on problems that affect thousands of people.",
  },
  roleSummary:
    "My projects saved the credit union over half a million dollars, made banking easier for thousands of members, and made the workday better for hundreds of employees.",
  built: [
    {
      title: "Commercial Loan Origination System (CLOS)",
      text: (
        <>
          I led this one through design, development, data modelling, DevOps, security,
          and user testing. It&apos;s hooked up to Fiserv DNA, so the banking data&apos;s
          in real time.{" "}
          <strong>It saved $500,000 at launch and saves another $80,000 a year.</strong>
        </>
      ),
    },
    {
      title: "Account Opening System & ID Verification",
      text: (
        <>
          I built the Account Opening System on Salesforce with our CRM team, and
          it&apos;s brought in <strong>1,000+ new memberships online.</strong> I also
          designed, built, and shipped our ID verification system in under two months.
          It&apos;s processed <strong>20,000+ IDs and saved 10,000+ hours</strong> of
          checking them by hand in branches.
        </>
      ),
    },
    {
      title: "YNCU Tools Refactor",
      text: (
        <>
          I led the redesign and refactor of the whole platform (20,000+ lines of code)
          with React Hook Form, Zod, and TanStack.{" "}
          <strong>
            It&apos;s 10x faster with a fifth of the code, plus dozens of accessibility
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
          Applicant Dashboard has handled <strong>1,000+ applications</strong>. Add in the
          Workspace Dashboard and the two of them <strong>save $12,000 a year.</strong>
        </>
      ),
    },
    {
      title: "Go Applications",
      text: "I also led some smaller apps in Go. They're faster and don't use as many resources.",
    },
  ],
  learned: [
    "Banking software has to be rock solid. It's people's money and personal info, so you can't really afford to mess up. I learned how to build secure systems that don't fall over when thousands of people are using them.",
    "I also got a lot better at big, messy problems. The YNCU Tools codebase was 20,000 lines and looked impossible at first, so I just went through it piece by piece. Now I'm fine jumping into pretty much any project, even if it looks complicated.",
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
    "Algorithms and databases felt pretty abstract in school. Now when I'm fixing a slow query or designing something new, I get why they matter.",
    "This term also got me into fintech and how people manage their money. I've now worked with loan applications and sensitive financial data, so I feel ready for the bigger, high-stakes projects I want to work on after I graduate.",
  ],
  thanks: [
    "Thanks to the whole YNCU tech team for the mentorship, and for trusting me with bigger projects as the term went on.",
    "Thanks to my supervisors and every team we worked with for being so patient, and to the University of Guelph co-op program for making it happen.",
    "And thanks Matt, Jeremy, Alex, and Rabo for all your help this term.",
  ],
};

export default function WorkTermReport() {
  return <ReportPage report={report} />;
}
