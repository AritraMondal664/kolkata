import { EatClient } from "@/components/EatClient";

export default async function EatPage({
  searchParams,
}: {
  searchParams: Promise<{ intent?: string; dish?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="mb-10 max-w-2xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
          Flagship Product · Dish-First Discovery
        </p>
        <h1 className="font-serif text-5xl font-semibold tracking-tight text-ink">
          Eat &amp; Drink
        </h1>
        <p className="text-base leading-relaxed text-ink-muted">
          Google Maps tells you a restaurant has 4.3 stars. We tell you what the
          dish is, why Kolkatans love it, how to order it, and where to eat it
          first.
        </p>
      </header>

      <EatClient initialIntent={params.intent} initialDish={params.dish} />
    </div>
  );
}
