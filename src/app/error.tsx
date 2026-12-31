"use client";

interface ErrorPageProps {
  reset: () => void;
}

/** Shown when a page breaks. It avoids the shared layout, in case that is what broke. */
export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-3xl font-bold tracking-tight text-white">Something broke</h1>
      <p className="text-gray-400">That&apos;s on me. Try again, or come back later.</p>

      <button
        type="button"
        onClick={reset}
        className="min-h-11 cursor-pointer text-blue-400 transition-colors hover:text-blue-300"
      >
        Try again
      </button>
    </main>
  );
}
