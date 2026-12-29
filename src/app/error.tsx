"use client";

import Link from "next/link";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-24 text-center space-y-5">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
        Something slipped
      </p>
      <h1 className="font-serif text-5xl font-semibold text-ink">
        We hit a brief pause.
      </h1>
      <p className="text-base text-ink-muted max-w-md">
        Please try refreshing this section or return to the homepage.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-ivory hover:bg-terracotta-dark transition-colors"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full border border-line bg-ivory px-6 py-3 text-sm font-semibold text-ink hover:border-ink transition-colors"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
