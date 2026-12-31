interface DetailCardProps {
  title: string;
  children: React.ReactNode;
}

/** Stacks sections inside an accordion panel. */
export function DetailList({ children }: { children: React.ReactNode }) {
  return <div className="flex w-full flex-col gap-7">{children}</div>;
}

/** The same sections in a card of their own, for pages without an accordion. */
export function DetailPanel({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-background/60 flex w-full flex-col gap-7 rounded-xl border border-white/10 p-5 sm:p-6">
      {children}
    </div>
  );
}

export function DetailCard({ title, children }: DetailCardProps) {
  return (
    <section className="flex flex-col gap-3 text-base leading-relaxed text-gray-300 [&_li]:pl-1 [&_li]:marker:text-gray-500 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5">
      <h3 className="text-base font-semibold text-white">{title}</h3>
      {children}
    </section>
  );
}

/** The bold start of a list item. */
export function Label({ children }: { children: React.ReactNode }) {
  return <span className="font-semibold text-white">{children}</span>;
}
