import Link from "next/link";
import { Code, ExternalLink } from "lucide-react";
import { externalLinks, projectLinks } from "./links";

const ITEM_STYLE =
  "flex min-h-11 flex-row items-center gap-2 rounded-lg px-4 py-2 text-white/90 transition-colors hover:bg-white/5 hover:text-blue-400";

interface MenuItemProps {
  href: string;
  label: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  onClick: () => void;
  /** Opens in a new tab. */
  external?: boolean;
}

export function MenuItem({ href, label, icon: Icon, onClick, external }: MenuItemProps) {
  const content = (
    <>
      <Icon aria-hidden="true" className="size-4" />
      {label}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={ITEM_STYLE}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={ITEM_STYLE}>
      {content}
    </Link>
  );
}

export function ProjectMenuItems({ onClick }: { onClick: () => void }) {
  return projectLinks.map((link) => (
    <MenuItem key={link.href} {...link} icon={Code} onClick={onClick} />
  ));
}

export function ExternalMenuItems({ onClick }: { onClick: () => void }) {
  return externalLinks.map((link) => (
    <MenuItem key={link.href} {...link} icon={ExternalLink} onClick={onClick} external />
  ));
}
