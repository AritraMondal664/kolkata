import type { Metadata } from "next";
import { KolkataMapClient } from "@/components/KolkataMapClient";

export const metadata: Metadata = {
  title: "The Kolkata Map & Walking Trails — kolkata.",
  description:
    "Interactive map of Kolkata landmarks, eateries, hidden gems, Metro hubs, events, and curated walking trails.",
};

export default async function MapPage({
  searchParams,
}: {
  searchParams: Promise<{
    trail?: string;
    focus?: string;
    eatery?: string;
    event?: string;
  }>;
}) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8 max-w-2xl space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
          Interactive Trails &amp; Metro Hubs
        </p>
        <h1 className="font-serif text-5xl font-semibold tracking-tight text-ink">
          The Kolkata Map
        </h1>
        <p className="text-sm sm:text-base text-ink-muted">
          Switch between landmarks, food spots, hidden gems, Metro stations, and
          cultural events. Open any curated trail in Google Maps for street-level
          walking directions.
        </p>
      </header>

      <KolkataMapClient
        initialTrailSlug={params.trail}
        initialFocusSlug={params.focus}
        initialEaterySlug={params.eatery}
        initialEventSlug={params.event}
      />
    </div>
  );
}
