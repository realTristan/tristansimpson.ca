import Link from "next/link";
import { MagneticButton } from "@/components/magnetic-button";
import { ContactIcons } from "./contact-icons";
import { FadeIn } from "./fade-in";
import { RESUME } from "./links";
import { ProjectsDropdown } from "./projects-dropdown";

const LINK_STYLE =
  "font-medium text-white/90 drop-shadow transition-colors duration-200 ease-linear hover:text-blue-500";

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <MagneticButton className="transition-colors duration-200 ease-linear hover:text-blue-500">
      <Link href={href} className={LINK_STYLE}>
        {children}
      </Link>
    </MagneticButton>
  );
}

function ResumeLink() {
  return (
    <MagneticButton className="transition-colors duration-200 ease-linear hover:text-blue-500">
      <a href={RESUME} target="_blank" rel="noopener noreferrer" className={LINK_STYLE}>
        Resume
      </a>
    </MagneticButton>
  );
}

export function DesktopNav() {
  return (
    <div className="hidden items-center gap-8 text-sm md:flex">
      <FadeIn order={0}>
        <NavLink href="/experience">Experience</NavLink>
      </FadeIn>

      <FadeIn order={1}>
        <ProjectsDropdown />
      </FadeIn>

      <FadeIn order={2}>
        <NavLink href="/journey">Ask me</NavLink>
      </FadeIn>

      <FadeIn order={3}>
        <ResumeLink />
      </FadeIn>

      <FadeIn order={4}>
        <div className="ml-2 border-l border-white/10 pl-4">
          <ContactIcons />
        </div>
      </FadeIn>
    </div>
  );
}
