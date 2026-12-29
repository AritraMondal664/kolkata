import { KolkataMapClient } from "@/components/KolkataMapClient";

export default async function MapPage({
  searchParams,
}: {
  searchParams: Promise<{ trail?: string; focus?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8 max-w-2xl space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
          Signature Product · Kolkata Trails
        </p>
        <h1 className="font-serif text-5xl font-semibold tracking-tight text-ink">
          The Kolkata Map
        </h1>
        <p className="text-sm sm:text-base text-ink-muted">
          Switch between heritage, food, hidden gems, and events. Select a themed
          walking trail and save it offline for seamless exploration.
        </p>
      </header>

      <KolkataMapClient
        initialTrailSlug={params.trail}
        initialFocusSlug={params.focus}
      />
    </div>
  );
}
