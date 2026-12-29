import type { Metadata } from "next";
import { ExperiencesClient } from "@/components/ExperiencesClient";

export const metadata: Metadata = {
  title: "Guided Walks & Experiences — kolkata.",
  description:
    "Small-group walks, artisan studio mornings, and food trails led by Kolkata photographers, historians, and writers.",
};

export default function ExperiencesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
      <header className="max-w-2xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
          Hosted by Locals
        </p>
        <h1 className="font-serif text-5xl font-semibold tracking-tight text-ink">
          Experiences
        </h1>
        <p className="text-base leading-relaxed text-ink-muted">
          Small-group walks, artisan studio mornings, and food trails led by
          Kolkatans — historians, photographers, cooks, and writers.
        </p>
      </header>

      <ExperiencesClient />
    </div>
  );
}
