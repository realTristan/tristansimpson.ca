"use client";

import { DetailCard, DetailList } from "@/components/detail-card";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";
import { ProjectAccordion, type Project } from "@/components/project-accordion";
import {
  Banknote,
  Briefcase,
  ClipboardList,
  FileText,
  IdCard,
  Layers,
  LayoutDashboard,
  Link2,
  Rocket,
  TrendingUp,
  UserPlus,
  Users,
  Wrench,
  Zap,
} from "lucide-react";

const Roles = () => {
  return (
    <DetailList>
      {/* Full Stack Developer I, Full-time */}
      <DetailCard
        title="Full Stack Developer I, Full-time"
        icon={Briefcase}
        meta="May 2025 - September 2025"
      >
        <ul>
          <li>Continued development of our commercial loan origination system (CLOS)</li>
          <li>Co-led our Summer 2025 hiring process</li>
          <li>Led our Mortgage Renewal project</li>
          <li>Led our Mortgage Campaign project</li>
          <li>Led our workspace management dashboard project</li>
          <li>Led our application management dashboard project</li>
          <li>
            Started and maintained our &quot;YNCU Quickstart&quot; repo (templates,
            configs, docs, style guides, security best practices)
          </li>
        </ul>
      </DetailCard>

      {/* Full Stack Developer I, Part-time */}
      <DetailCard
        title="Full Stack Developer I, Part-time"
        icon={Briefcase}
        meta="September 2024 - May 2025"
      >
        <ul>
          <li>Continued development of our commercial loan origination system (CLOS)</li>
          <li>Developed the ID Verification project with Salesforce</li>
          <li>Developed the Automatic Onboarding System project with Salesforce</li>
          <li>Refactored and improved our DNA API</li>
        </ul>
      </DetailCard>

      {/* Full Stack Developer Intern, Full-time */}
      <DetailCard
        title="Full Stack Developer Intern, Full-time"
        icon={Briefcase}
        meta="June 2024 - September 2024"
      >
        <ul>
          <li>Started development for our commercial loan origination system (CLOS)</li>
          <li>Refactored and improved our YNCU Tools project</li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const Summer2025Hiring = () => {
  return (
    <DetailList>
      {/* Summer 2025 Hiring */}
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>Co-led hiring full stack developer interns for Summer 2025</li>
          <li>
            Developed our entire full stack developer hiring process and pitched it to our
            CIO
          </li>
          <li>
            Created the YNCU Quickstart repo with templates, configs, docs, style guides,
            and cybersecurity architecture
          </li>
          <li>This inspired me to build our applicant management dashboard</li>
          <li>Mentored the Summer 2025 intern cohort</li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const CommercialLoanOriginationSystem = () => {
  return (
    <DetailList>
      {/* Summary */}
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Led the development of our Commercial Loan Origination Software (CLOS);
            Designed and implemented the interface, user journey; and caching, security,
            backend, and data models.
          </li>
          <li>
            Led code reviews, team meetings, user acceptance testing & demos, API
            documentation (for future external use), and more.
          </li>
          <li>
            Integrated Fiserv DNA for real-time data and established the core tools,
            security checks, and testing routines that now power many of our projects.
          </li>
        </ul>
      </DetailCard>

      {/* Impact & Stats */}
      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <span className="font-semibold text-white">Cost savings:</span> ~$500 000
            saved at launch and ~$80 000 saved each year
          </li>
          <li>
            <span className="font-semibold text-white">Scale:</span> Over 100 000 lines of
            code
          </li>
          <li>
            <span className="font-semibold text-white">Legacy:</span> Established faster
            project starts, tighter security checks, and reliable testing across teams
          </li>
        </ul>
      </DetailCard>

      {/* Tech Stack */}
      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <span className="font-semibold text-white">Frontend:</span> Vite, React,
            shadcn, Tailwind CSS
          </li>
          <li>
            <span className="font-semibold text-white">Monorepo:</span> Turborepo
          </li>
          <li>
            <span className="font-semibold text-white">Backend:</span> Node.js, Express
          </li>
          <li>
            <span className="font-semibold text-white">Database:</span> Azure SQL, Prisma
          </li>
          <li>
            <span className="font-semibold text-white">Cloud & Storage:</span> Azure Web
            Apps, Azure Graph Client, Azure Blob Storage
          </li>
          <li>
            <span className="font-semibold text-white">Data Fetching & Routing:</span>{" "}
            TanStack Query, TanStack Router, OpenAPI
          </li>
          <li>
            <span className="font-semibold text-white">Other:</span> Python scripts for
            tooling and automation
          </li>
        </ul>
      </DetailCard>

      {/* Project Scope */}
      <DetailCard title="Project Scope" icon={ClipboardList}>
        <ul>
          <li>
            Built every piece of CLOS from UI components to backend services, data models,
            caching layer, and security framework
          </li>
          <li>Connected the system to Fiserv DNA for real-time data exchange</li>
          <li>
            Rolled out core development tools, coding standards, and security tests to
            support future initiatives
          </li>
          <li>
            Coordinated with commercial team members to gather requirements and ensure
            smooth user adoption
          </li>
        </ul>
      </DetailCard>

      {/* Why We Did It */}
      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <span className="font-semibold text-white">New rules:</span> FSRA introduced
            stricter data-capture standards
          </li>
          <li>
            <span className="font-semibold text-white">Old process:</span> Tracking
            applications in Excel led to duplicates and manual work
          </li>
          <li>
            <span className="font-semibold text-white">Goal:</span> Move to a relational
            database for one-time entry, data accuracy, and easier management
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const WorkspaceManagementDashboard = () => {
  return (
    <DetailList>
      {/* Summary */}
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Led the development of our Workspace Management Dashboard; Designed and
            implemented the interface, user journey; and caching, security, backend, and
            data models.
          </li>
          <li>
            Led code reviews, team meetings, user acceptance testing & demos, and more.
          </li>
          <li>Tailored facility, workspace, and reservation dashboards.</li>
          <li>Seamless authentication for YNCU employees and visitors.</li>
        </ul>
      </DetailCard>

      {/* Impact & Stats */}
      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <span className="font-semibold text-white">Cost savings:</span> ~$10,000 at
            launch and ~$6,000 per year
          </li>
          <li>
            <span className="font-semibold text-white">Scale:</span> Over 50,000 lines of
            code
          </li>
        </ul>
      </DetailCard>

      {/* Tech Stack */}
      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <span className="font-semibold text-white">Frontend:</span> Vite, React,
            shadcn, Tailwind CSS
          </li>
          <li>
            <span className="font-semibold text-white">Monorepo:</span> Turborepo
          </li>
          <li>
            <span className="font-semibold text-white">Backend:</span> Node.js, Express
          </li>
          <li>
            <span className="font-semibold text-white">Database:</span> Azure SQL, Prisma
          </li>
          <li>
            <span className="font-semibold text-white">Cloud & Storage:</span> Azure Web
            Apps, Azure Graph Client, Azure Blob Storage
          </li>
          <li>
            <span className="font-semibold text-white">Data Fetching & Routing:</span>{" "}
            TanStack Query, TanStack Router, OpenAPI
          </li>
          <li>
            <span className="font-semibold text-white">Other:</span> Python scripts for
            tooling and automation
          </li>
        </ul>
      </DetailCard>

      {/* Project Scope */}
      <DetailCard title="Project Scope" icon={ClipboardList}>
        <ul>
          <li>
            Designed and built the UI for facility, workspace, and reservation management.
          </li>
          <li>
            Created backend APIs with Node.js, Express, and Prisma for CRUD operations and
            real-time availability.
          </li>
          <li>Implemented role-based authentication and visitor access workflows.</li>
          <li>
            Optimized data fetching with caching and database indexes + efficient queries.
          </li>
          <li>
            Added analytics endpoints and dashboard visualizations for usage metrics.
          </li>
          <li>
            Documented components and on-boarded team members with guides and templates.
          </li>
        </ul>
      </DetailCard>

      {/* Why We Did It */}
      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <span className="font-semibold text-white">Affordability:</span> Other
            solutions weren&apos;t budget friendly
          </li>
          <li>
            <span className="font-semibold text-white">Flexibility:</span> Needed custom
            feature integration
          </li>
          <li>
            <span className="font-semibold text-white">Analytics:</span> Required custom
            visitor management metrics
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const ApplicantManagementDashboard = () => {
  return (
    <DetailList>
      {/* Summary */}
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Led the development of our Applicant Management Dashboard; Designed and
            implemented the interface, user journey; and caching, security, backend, and
            data models.
          </li>
          <li>
            Led code reviews, team meetings, user acceptance testing & demos, and more.
          </li>
          <li>
            Built an intuitive dashboard for tracking, reviewing, and managing
            applications across all stages.
          </li>
        </ul>
      </DetailCard>

      {/* Impact & Stats */}
      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <span className="font-semibold text-white">Cost savings:</span> ~$6,000 saved
            annually
          </li>
          <li>
            <span className="font-semibold text-white">Scale:</span> Over 50,000 lines of
            code
          </li>
          <li>
            <span className="font-semibold text-white">Efficiency:</span> Thousands of
            hours saved from manual applicant review.
          </li>
          <li>
            <span className="font-semibold text-white">Growth:</span> Significant increase
            in application volume and processing speed
          </li>
        </ul>
      </DetailCard>

      {/* Tech Stack */}
      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <span className="font-semibold text-white">Frontend:</span> Vite, React,
            shadcn, Tailwind CSS
          </li>
          <li>
            <span className="font-semibold text-white">Monorepo:</span> Turborepo
          </li>
          <li>
            <span className="font-semibold text-white">Backend:</span> Node.js, Express
          </li>
          <li>
            <span className="font-semibold text-white">Database:</span> Azure SQL, Prisma
          </li>
          <li>
            <span className="font-semibold text-white">Cloud & Storage:</span> Azure Web
            Apps, Azure Graph Client, Azure Blob Storage
          </li>
          <li>
            <span className="font-semibold text-white">Data Fetching & Routing:</span>{" "}
            TanStack Query, TanStack Router, OpenAPI
          </li>
          <li>
            <span className="font-semibold text-white">Other:</span> Python scripts for
            tooling and automation
          </li>
        </ul>
      </DetailCard>

      {/* Project Scope */}
      <DetailCard title="Project Scope" icon={ClipboardList}>
        <ul>
          <li>
            Designed and built an intuitive dashboard for tracking applications across all
            stages of the hiring process
          </li>
          <li>
            Implemented advanced filtering, sorting, and search capabilities for efficient
            applicant management
          </li>
          <li>
            Created automated workflows for application review, interview scheduling, and
            candidate communication
          </li>
          <li>
            Built real-time analytics and reporting features for tracking application
            metrics and team performance
          </li>
          <li>
            Integrated with existing HR systems and email platforms for seamless
            communication
          </li>
          <li>
            Developed role-based access controls and audit trails for secure applicant
            data management
          </li>
        </ul>
      </DetailCard>

      {/* Why We Did It */}
      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <span className="font-semibold text-white">Affordability:</span> Other
            solutions weren&apos;t budget friendly
          </li>
          <li>
            <span className="font-semibold text-white">Flexibility:</span> Required custom
            features to match our unique hiring process
          </li>
          <li>
            <span className="font-semibold text-white">Legacy System:</span> Excel-based
            tracking was error-prone and couldn&apos;t scale with our growing needs
          </li>
          <li>
            <span className="font-semibold text-white">Analytics:</span> Needed custom
            metrics and insights for optimizing our hiring process
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const MortgageRenewalSystem = () => {
  return (
    <DetailList>
      {/* Summary */}
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Led the development of our Mortgage Renewal System; Designed and implemented
            automated renewal workflows, member notifications, and employee dashboards.
          </li>
          <li>
            Built analytics and reporting features for tracking renewal rates and member
            engagement.
          </li>
          <li>
            Integrated with existing systems for seamless member communication and
            document management.
          </li>
        </ul>
      </DetailCard>

      {/* Tech Stack */}
      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <span className="font-semibold text-white">Platform:</span> Salesforce
          </li>
          <li>
            <span className="font-semibold text-white">Frontend:</span> HTML, CSS,
            JavaScript, Apex, Lightning Web Components
          </li>
          <li>
            <span className="font-semibold text-white">Database:</span> SOQL
          </li>
          <li>
            <span className="font-semibold text-white">Integration:</span> Salesforce
            APIs, Email Services
          </li>
        </ul>
      </DetailCard>

      {/* Why We Did It */}
      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <span className="font-semibold text-white">Member Experience:</span> Large
            number of members needing mortgage renewals required a streamlined process
          </li>
          <li>
            <span className="font-semibold text-white">Branch Efficiency:</span> Needed to
            reduce branch congestion and improve staff productivity
          </li>
          <li>
            <span className="font-semibold text-white">Digital Transformation:</span>
            Moving from manual processes to automated workflows for better tracking and
            management
          </li>
          <li>
            <span className="font-semibold text-white">Risk Management:</span> Ensuring
            timely renewals and reducing the risk of missed opportunities
          </li>
          <li>
            <span className="font-semibold text-white">Member Retention:</span>
            Proactive engagement to maintain member relationships during renewal periods
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const IDVerification = () => {
  return (
    <DetailList>
      {/* Summary */}
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Developed, alongside four other team members, our Automatic ID Verification
            System
          </li>
          <li>
            Built an intuitive system for tracking and managing member identification
            documents across all channels.
          </li>
          <li>
            Integrated with our DNA API backend for real-time verification and compliance
            reporting.
          </li>
        </ul>
      </DetailCard>

      {/* Impact & Stats */}
      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <span className="font-semibold text-white">Efficiency:</span> Thousands of
            hours saved in phone calls and manual verification
          </li>
          <li>
            <span className="font-semibold text-white">Branch Experience:</span>{" "}
            Significantly reduced branch congestion and wait times
          </li>
          <li>
            <span className="font-semibold text-white">Compliance:</span> 100% tracking of
            member identification status
          </li>
          <li>
            <span className="font-semibold text-white">Scale:</span> Successfully
            processed over 20,000 member ID verifications
          </li>
        </ul>
      </DetailCard>

      {/* Tech Stack */}
      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <span className="font-semibold text-white">Platform:</span> Salesforce
          </li>
          <li>
            <span className="font-semibold text-white">Frontend:</span> HTML, CSS,
            JavaScript, Apex, Lightning Web Components
          </li>
          <li>
            <span className="font-semibold text-white">Database:</span> SOQL
          </li>
          <li>
            <span className="font-semibold text-white">Integration:</span> Salesforce
            APIs, Email Services, DNA API Backend
          </li>
        </ul>
      </DetailCard>

      {/* Project Scope */}
      <DetailCard title="Project Scope" icon={ClipboardList}>
        <ul>
          <li>
            Designed and implemented automated ID verification workflows for all member
            touchpoints
          </li>
          <li>
            Built a centralized system for tracking and managing member identification
            documents
          </li>
          <li>
            Integrated with existing systems for seamless member communication and
            document management
          </li>
          <li>Implemented secure document storage and verification processes</li>
        </ul>
      </DetailCard>

      {/* Why We Did It */}
      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <span className="font-semibold text-white">Compliance:</span> Required to meet
            SEC regulations for member identification
          </li>
          <li>
            <span className="font-semibold text-white">Scale:</span> Over 20,000 members
            needed ID verification or updates
          </li>
          <li>
            <span className="font-semibold text-white">Efficiency:</span> Manual tracking
            of ID information was time-consuming and error-prone
          </li>
          <li>
            <span className="font-semibold text-white">Member Experience:</span> Needed to
            streamline the verification process and reduce wait times
          </li>
          <li>
            <span className="font-semibold text-white">Reporting:</span> Required
            automated system for tracking and reporting ID status
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const AutomaticOnboardingSystem = () => {
  return (
    <DetailList>
      {/* Summary */}
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Developed, alongside four other team members, our Automatic Onboarding System
          </li>
          <li>
            Built an intuitive system for automating member onboarding workflows and
            document collection
          </li>
          <li>
            Integrated with our DNA API backend for real-time account creation and
            verification
          </li>
        </ul>
      </DetailCard>

      {/* Impact & Stats */}
      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <span className="font-semibold text-white">Efficiency:</span> Reduced
            onboarding time from days to minutes
          </li>
          <li>
            <span className="font-semibold text-white">Branch Experience:</span>{" "}
            Significantly reduced branch congestion and wait times
          </li>
          <li>
            <span className="font-semibold text-white">Accuracy:</span> Eliminated manual
            data entry errors
          </li>
          <li>
            <span className="font-semibold text-white">Scale:</span> Successfully
            onboarded thousands of new members
          </li>
        </ul>
      </DetailCard>

      {/* Tech Stack */}
      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <span className="font-semibold text-white">Platform:</span> Salesforce
          </li>
          <li>
            <span className="font-semibold text-white">Frontend:</span> HTML, CSS,
            JavaScript, Apex, Lightning Web Components
          </li>
          <li>
            <span className="font-semibold text-white">Database:</span> SOQL
          </li>
          <li>
            <span className="font-semibold text-white">Integration:</span> Salesforce
            APIs, Email Services, DNA API Backend
          </li>
        </ul>
      </DetailCard>

      {/* Project Scope */}
      <DetailCard title="Project Scope" icon={ClipboardList}>
        <ul>
          <li>
            Designed and implemented automated onboarding workflows for all member
            touchpoints
          </li>
          <li>Built a centralized system for collecting and managing member documents</li>
          <li>
            Integrated with existing systems for seamless member communication and
            document management
          </li>
          <li>Implemented secure document storage and verification processes</li>
        </ul>
      </DetailCard>

      {/* Why We Did It */}
      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <span className="font-semibold text-white">Member Experience:</span> Long
            onboarding process was causing member frustration
          </li>
          <li>
            <span className="font-semibold text-white">Efficiency:</span> Manual
            onboarding was time-consuming and error-prone
          </li>
          <li>
            <span className="font-semibold text-white">Branch Experience:</span> Needed to
            reduce branch congestion during peak times
          </li>
          <li>
            <span className="font-semibold text-white">Compliance:</span> Required better
            tracking and verification of member information
          </li>
          <li>
            <span className="font-semibold text-white">Growth:</span> Needed to scale
            onboarding process for increasing member base
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const YNCUTools = () => {
  return (
    <DetailList>
      {/* Summary */}
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Led the complete redesign and refactoring of our internal tools platform
          </li>
          <li>
            Modernized the frontend with React Hook Form, Zod, TanStack Router, and
            TanStack Query
          </li>
          <li>
            Enhanced key workflows including Equifax Credit Check, Performance Calculator,
            and Vendor Management
          </li>
        </ul>
      </DetailCard>

      {/* Impact & Stats */}
      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <span className="font-semibold text-white">Optimizations:</span> Achieving
            significant performance & accessibility improvements
          </li>
          <li>
            <span className="font-semibold text-white">Code Quality:</span> Over 20,000
            lines of code updated and improved
          </li>
          <li>
            <span className="font-semibold text-white">Efficiency:</span> Streamlined
            workflows for credit checks and vendor management
          </li>
          <li>
            <span className="font-semibold text-white">Reliability:</span> Eliminated
            numerous bugs and improved system stability
          </li>
        </ul>
      </DetailCard>

      {/* Tech Stack */}
      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <span className="font-semibold text-white">Frontend:</span> React, React Hook
            Form, Zod
          </li>
          <li>
            <span className="font-semibold text-white">Routing & Data:</span> TanStack
            Router, TanStack Query
          </li>
          <li>
            <span className="font-semibold text-white">UI:</span> Tailwind CSS, shadcn/ui
          </li>
          <li>
            <span className="font-semibold text-white">Integration:</span> Equifax API,
            Vendor Management Systems
          </li>
        </ul>
      </DetailCard>

      {/* Project Scope */}
      <DetailCard title="Project Scope" icon={ClipboardList}>
        <ul>
          <li>Completely redesigned and modernized the frontend interface</li>
          <li>
            Implemented form validation and type safety with React Hook Form and Zod
          </li>
          <li>
            Enhanced Equifax Credit Check workflow with improved error handling and user
            feedback
          </li>
          <li>Fixed numerous bugs and improved overall system stability</li>
        </ul>
      </DetailCard>

      {/* Why We Did It */}
      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <span className="font-semibold text-white">Performance:</span> System was slow
            and inefficient, impacting daily operations
          </li>
          <li>
            <span className="font-semibold text-white">Modernization:</span> Needed to
            update to modern development practices and tools
          </li>
          <li>
            <span className="font-semibold text-white">Reliability:</span> Numerous bugs
            were affecting user experience and productivity
          </li>
          <li>
            <span className="font-semibold text-white">Efficiency:</span> Workflows needed
            optimization for better user experience
          </li>
          <li>
            <span className="font-semibold text-white">Maintenance:</span> Required better
            code organization and type safety
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const FiservDNAAPI = () => {
  return (
    <DetailList>
      {/* Summary */}
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>
            Co-led the development and enhancement of our Fiserv DNA API integration
          </li>
          <li>Implemented 10 new API endpoints for various business processes</li>
          <li>Established route & file organization standards and security protocols</li>
        </ul>
      </DetailCard>

      {/* Impact & Stats */}
      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <span className="font-semibold text-white">Integration:</span> Successfully
            connected three major systems to DNA API
          </li>
          <li>
            <span className="font-semibold text-white">Security:</span> Integrated
            appropriate security standards
          </li>
          <li>
            <span className="font-semibold text-white">Scalability:</span> Added 10 new
            API endpoints for future growth
          </li>
          <li>
            <span className="font-semibold text-white">Maintainability:</span>
            Established clear organization standards
          </li>
        </ul>
      </DetailCard>

      {/* Tech Stack */}
      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <span className="font-semibold text-white">Backend:</span> Node.js, Express
          </li>
          <li>
            <span className="font-semibold text-white">API:</span> REST, OpenAPI
          </li>
          <li>
            <span className="font-semibold text-white">Integration:</span> Fiserv DNA Core
            Banking System
          </li>
        </ul>
      </DetailCard>

      {/* Project Scope */}
      <DetailCard title="Project Scope" icon={ClipboardList}>
        <ul>
          <li>
            Developed and implemented 10 new API endpoints for various business processes
          </li>
          <li>Established appropriate route and file organization standards</li>
          <li>Implemented robust security protocols and access controls</li>
          <li>Created detailed API documentation and integration guides</li>
          <li>Set up monitoring and logging for API performance and security</li>
        </ul>
      </DetailCard>

      {/* Why We Did It */}
      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <span className="font-semibold text-white">Integration Needs:</span>
            Required updated and secure API routes for our Automatic Onboarding System
          </li>
          <li>
            <span className="font-semibold text-white">System Requirements:</span>
            Needed reliable endpoints for Commercial Loan Origination System
          </li>
          <li>
            <span className="font-semibold text-white">Security:</span> Required enhanced
            security for ID Verification project
          </li>
          <li>
            <span className="font-semibold text-white">Standardization:</span> Needed
            consistent API structure across all systems
          </li>
          <li>
            <span className="font-semibold text-white">Future Growth:</span> Required
            scalable API infrastructure for upcoming projects
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const MortgageCampaign = () => {
  return (
    <DetailList>
      {/* Summary */}
      <DetailCard title="Summary" icon={FileText}>
        <ul>
          <li>Led the development of five tailored websites for our mortgage campaign</li>
          <li>Integrated with Salesforce Marketing Cloud for campaign management</li>
          <li>Built custom components and workflows for each campaign website</li>
        </ul>
      </DetailCard>

      {/* Impact & Stats */}
      <DetailCard title="Impact & Stats" icon={TrendingUp}>
        <ul>
          <li>
            <span className="font-semibold text-white">Scale:</span> Successfully launched
            five unique campaign websites
          </li>
          <li>
            <span className="font-semibold text-white">Engagement:</span> Increased member
            interaction with mortgage products
          </li>
          <li>
            <span className="font-semibold text-white">Integration:</span> Seamless
            connection with marketing automation
          </li>
          <li>
            <span className="font-semibold text-white">Conversion:</span> Improved lead
            generation and application rates
          </li>
        </ul>
      </DetailCard>

      {/* Tech Stack */}
      <DetailCard title="Tech Stack" icon={Layers}>
        <ul>
          <li>
            <span className="font-semibold text-white">Platform:</span> Salesforce,
            Salesforce Marketing Cloud
          </li>
          <li>
            <span className="font-semibold text-white">Frontend:</span> HTML, CSS,
            JavaScript, Lightning Web Components
          </li>
          <li>
            <span className="font-semibold text-white">Backend:</span> Apex, SOQL
          </li>
          <li>
            <span className="font-semibold text-white">Integration:</span> Marketing Cloud
            APIs, Email Services
          </li>
        </ul>
      </DetailCard>

      {/* Project Scope */}
      <DetailCard title="Project Scope" icon={ClipboardList}>
        <ul>
          <li>Designed and developed five unique campaign websites</li>
          <li>Created custom Lightning Web Components for each campaign</li>
          <li>Implemented marketing automation workflows</li>
          <li>Built lead capture and tracking systems</li>
          <li>Integrated with Salesforce Marketing Cloud for campaign management</li>
        </ul>
      </DetailCard>

      {/* Why We Did It */}
      <DetailCard title="Why We Did It" icon={Zap}>
        <ul>
          <li>
            <span className="font-semibold text-white">Campaign Needs:</span> Required
            tailored web applications for our mortgage campaign
          </li>
          <li>
            <span className="font-semibold text-white">Member Experience:</span> Needed to
            provide targeted information for different member segments
          </li>
          <li>
            <span className="font-semibold text-white">Marketing:</span> Required better
            tracking and automation of campaign performance
          </li>
          <li>
            <span className="font-semibold text-white">Conversion:</span> Needed to
            improve lead generation and application rates
          </li>
          <li>
            <span className="font-semibold text-white">Integration:</span> Required
            seamless connection with our marketing automation platform
          </li>
        </ul>
      </DetailCard>
    </DetailList>
  );
};

const projects: Project[] = [
  {
    id: "clos",
    title: "Commercial Loan Origination System",
    icon: Banknote,
    Component: CommercialLoanOriginationSystem,
    result: "Saved $500,000 at launch and $80,000 a year",
    tags: ["Lead"],
  },
  {
    id: "id-verification",
    title: "ID Verification",
    icon: IdCard,
    Component: IDVerification,
    result: "Processed 20,000+ IDs and saved thousands of hours",
    tags: ["Salesforce"],
  },
  {
    id: "mortgage-campaign",
    title: "Mortgage Campaign",
    icon: Banknote,
    Component: MortgageCampaign,
    result: "Five websites that brought in 100+ leads and $30,000+",
    tags: ["Lead"],
  },
  {
    id: "roles",
    title: "Roles",
    icon: Users,
    Component: Roles,
    result: "Intern to full-time developer, 2024 to 2025",
    tags: [],
  },
  {
    id: "summer-2025",
    title: "Summer 2025 Hiring",
    icon: UserPlus,
    Component: Summer2025Hiring,
    tags: ["Co-Lead"],
  },
  {
    id: "workspace",
    title: "Workspace Management Dashboard",
    icon: LayoutDashboard,
    Component: WorkspaceManagementDashboard,
    tags: ["Lead"],
  },
  {
    id: "applicant",
    title: "Applicant Management Dashboard",
    icon: Users,
    Component: ApplicantManagementDashboard,
    tags: ["Lead"],
  },
  {
    id: "mortgage-renewal",
    title: "Mortgage Renewal System",
    icon: Banknote,
    Component: MortgageRenewalSystem,
    tags: ["Lead"],
  },
  {
    id: "fiserv",
    title: "Fiserv DNA API",
    icon: Link2,
    Component: FiservDNAAPI,
    tags: ["Co-Lead"],
  },
  {
    id: "onboarding",
    title: "Automatic Onboarding System",
    icon: Rocket,
    Component: AutomaticOnboardingSystem,
    tags: ["Salesforce"],
  },
  {
    id: "yncu-tools",
    title: "YNCU Tools",
    icon: Wrench,
    Component: YNCUTools,
    tags: ["Refactor"],
  },
];

export default function YNCUPage() {
  return (
    <PageShell
      breadcrumbs={[{ label: "Experience", href: "/experience" }, { label: "YNCU" }]}
    >
      <PageHeader
        title="Your Neighbourhood Credit Union"
        facts={["Full Stack Developer", "Jun 2024 - Sep 2025", "Kitchener, Ontario"]}
        tags={["TypeScript", "React", "Next.js", "tRPC", "Azure", "shadcn"]}
      />
      <ProjectAccordion projects={projects} />
    </PageShell>
  );
}
