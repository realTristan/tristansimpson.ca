import Link from "next/link";
import { Code, ExternalLink } from "lucide-react";
import { externalLinks, projectLinks } from "./links";

const ITEM_STYLE =
  "flex min-h-11 flex-row items-center gap-2 rounded-lg px-4 py-2 text-white/90 transition-colors hover:bg-white/5 hover:text-blue-400";

type MenuWrapper = React.ElementType<{ asChild?: boolean; children: React.ReactNode }>;

interface MenuItemProps {
  href: string;
  label: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  /** Closes the menu when the link is used. */
  wrapper: MenuWrapper;
  /** Opens in a new tab. */
  external?: boolean;
}

export function MenuItem({
  href,
  label,
  icon: Icon,
  wrapper: Wrapper,
  external,
}: MenuItemProps) {
  const content = (
    <>
      <Icon aria-hidden="true" className="size-4" />
      {label}
    </>
  );

  if (external) {
    return (
      <Wrapper asChild>
        <a href={href} target="_blank" rel="noopener noreferrer" className={ITEM_STYLE}>
          {content}
        </a>
      </Wrapper>
    );
  }

  return (
    <Wrapper asChild>
      <Link href={href} className={ITEM_STYLE}>
        {content}
      </Link>
    </Wrapper>
  );
}

export function ProjectMenuItems({ wrapper }: { wrapper: MenuWrapper }) {
  return projectLinks.map((link) => (
    <MenuItem key={link.href} {...link} icon={Code} wrapper={wrapper} />
  ));
}

export function ExternalMenuItems({ wrapper }: { wrapper: MenuWrapper }) {
  return externalLinks.map((link) => (
    <MenuItem key={link.href} {...link} icon={ExternalLink} wrapper={wrapper} external />
  ));
}
