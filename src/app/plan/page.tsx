import { PlanClient } from "@/components/PlanClient";

export default async function PlanPage({
  searchParams,
}: {
  searchParams: Promise<{ duration?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="mb-10 max-w-2xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
          Kolkata Planner
        </p>
        <h1 className="font-serif text-5xl font-semibold tracking-tight text-ink">
          Plan My Trip
        </h1>
        <p className="text-base leading-relaxed text-ink-muted">
          Build a grounded, neighbourhood-smart itinerary matched to your time,
          budget, dietary needs, and weather — saved offline on your device.
        </p>
      </header>

      <PlanClient initialDuration={params.duration} />
    </div>
  );
}
