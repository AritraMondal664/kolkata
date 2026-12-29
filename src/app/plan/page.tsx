import type { Metadata } from "next";
import { PlanClient } from "@/components/PlanClient";

export const metadata: Metadata = {
  title: "Plan My Trip — kolkata.",
  description:
    "Build a neighbourhood-clustered Kolkata itinerary matched to your duration, group, budget, interests, dietary needs, weather, and Monday closures.",
};

export default async function PlanPage({
  searchParams,
}: {
  searchParams: Promise<{ duration?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="no-print mb-10 max-w-2xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
          Itinerary Builder
        </p>
        <h1 className="font-serif text-5xl font-semibold tracking-tight text-ink">
          Plan My Trip
        </h1>
        <p className="text-base leading-relaxed text-ink-muted">
          Build a neighbourhood-smart itinerary matched to your time, travel
          group, budget, interests, dietary needs, and weather — ready to save
          or print as PDF.
        </p>
      </header>

      <PlanClient initialDuration={params.duration} />
    </div>
  );
}
