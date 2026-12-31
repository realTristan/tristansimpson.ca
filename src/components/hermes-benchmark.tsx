// Figures from the README benchmarks at github.com/realTristan/hermes.
const results = [
  { label: "Search only, strict", time: 12.1 },
  { label: "Search only, fuzzy", time: 36.5 },
  { label: "With cache, strict", time: 40.8 },
  { label: "With cache, fuzzy", time: 263.7 },
];

const longest = Math.max(...results.map((r) => r.time));

export function HermesBenchmark() {
  return (
    <figure className="w-full text-left">
      <figcaption className="pb-3 text-sm text-gray-400">
        Microseconds per search, over 208,092 words
      </figcaption>
      <dl className="flex flex-col gap-3">
        {results.map(({ label, time }) => (
          <div
            key={label}
            className="grid grid-cols-1 items-center gap-x-4 gap-y-1 sm:grid-cols-[11rem_1fr]"
          >
            <dt className="text-sm text-gray-300">{label}</dt>
            <dd className="flex items-center gap-2 border-l border-white/20 text-sm text-white tabular-nums">
              <span
                aria-hidden="true"
                className="h-1.5 rounded-r-full bg-blue-500"
                style={{ width: `calc((100% - 3.5rem) * ${time / longest})` }}
              />
              {time}
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
