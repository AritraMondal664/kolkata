import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchClient } from "@/components/SearchClient";

export const metadata: Metadata = {
  title: "Search Kolkata — kolkata.",
  description:
    "Search landmarks, dishes, walking trails, guided experiences, events, stories, and day trips across Kolkata.",
};

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
          Find anything in the city
        </p>
        <h1 className="font-serif text-5xl font-semibold text-ink">
          Search Kolkata
        </h1>
      </header>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-line bg-ivory p-8 text-sm text-ink-muted">
            Loading search…
          </div>
        }
      >
        <SearchClient />
      </Suspense>
    </div>
  );
}
