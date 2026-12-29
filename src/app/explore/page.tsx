import type { Metadata } from "next";
import { ExploreClient } from "@/components/ExploreClient";

export const metadata: Metadata = {
  title: "Explore Kolkata — kolkata.",
  description:
    "Curated landmarks, hidden gems, museums, ghats, and neighbourhoods across Kolkata with hours, closed days, Metro stations, and directions.",
};

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<{ intent?: string; neighborhood?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="mb-10 max-w-2xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
          Places &amp; Neighbourhoods
        </p>
        <h1 className="font-serif text-5xl font-semibold tracking-tight text-ink">
          Explore Kolkata
        </h1>
        <p className="text-base leading-relaxed text-ink-muted">
          Beyond the obvious landmarks — historical context, closed-day alerts,
          nearest Metro stops, rainy-day tags, and quieter alternatives across
          every corner of the city.
        </p>
      </header>

      <ExploreClient
        initialIntent={params.intent}
        initialNeighborhood={params.neighborhood}
      />
    </div>
  );
}
