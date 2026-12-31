interface DetailCardProps {
  title: string;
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

/** The same sections in a card of their own, for pages without an accordion. */
export function DetailPanel({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-background/60 w-full divide-y divide-white/10 rounded-xl border border-white/10 px-5 sm:px-6">
      {children}
    </div>
  );
}

export function DetailCard({ title, meta, children }: DetailCardProps) {
  return (
    <section className="flex flex-col gap-3 py-6 text-base leading-relaxed text-gray-300 [&_li]:pl-1 [&_li]:marker:text-gray-500 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5">
      <div className="flex flex-col gap-x-4 gap-y-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="text-base font-semibold text-white">{title}</h3>
        {meta && <p className="text-sm text-gray-400 sm:shrink-0">{meta}</p>}
      </div>
      {children}
    </section>
  );
}

/** The bold start of a list item. */
export function Label({ children }: { children: React.ReactNode }) {
  return <span className="font-semibold text-white">{children}</span>;
}
