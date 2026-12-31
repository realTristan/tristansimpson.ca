import { Fragment } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbSegment {
  label: string;
  /** The current page has no link. */
  href?: string;
}

function Segment({ label, href }: BreadcrumbSegment) {
  if (!href) {
    return (
      <span aria-current="page" className="text-white/90">
        {label}
      </span>
    );
  }

  return (
    <Link href={href} className="text-white/60 transition-colors hover:text-white/80">
      {label}
    </Link>
  );
}

function Separator() {
  return (
    <li aria-hidden="true" className="text-gray-400">
      <ChevronRight className="size-3.5" />
    </li>
  );
}

export function PageBreadcrumb({ segments }: { segments: BreadcrumbSegment[] }) {
  return (
    // Lines up with where the round corner of the navbar ends
    <nav aria-label="Breadcrumb" className="w-full px-2">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm break-words sm:gap-2.5">
        {segments.map((segment, index) => (
          <Fragment key={segment.label}>
            {index > 0 && <Separator />}
            <li className="inline-flex items-center gap-1.5">
              <Segment {...segment} />
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
