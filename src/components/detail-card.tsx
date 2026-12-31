import type { LucideIcon } from "lucide-react";

interface DetailCardProps {
  title: string;
  icon: LucideIcon;
  meta?: string;
  children: React.ReactNode;
}

/** Stacks sections inside an accordion panel, separated by hairlines. */
export function DetailList({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full divide-y divide-white/10 border-t border-white/10">
      {children}
    </div>
  );
}

export function DetailCard({ title, icon: Icon, meta, children }: DetailCardProps) {
  return (
    <section className="flex flex-col gap-3 py-6 text-base leading-relaxed text-gray-300 [&_li]:pl-1 [&_li]:marker:text-gray-500 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5">
      <div className="flex flex-col gap-x-4 gap-y-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="flex items-start gap-2 text-base font-semibold text-white">
          <Icon aria-hidden="true" className="mt-1 size-4 shrink-0 text-blue-400" />
          {title}
        </h3>
        {meta && <p className="pl-6 text-sm text-gray-400 sm:shrink-0 sm:pl-0">{meta}</p>}
      </div>
      {children}
    </section>
  );
}

/** The bold start of a list item. */
export function Label({ children }: { children: React.ReactNode }) {
  return <span className="font-semibold text-white">{children}</span>;
}
