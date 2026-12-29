import type { Metadata } from "next";
import { WhatsOnClient } from "@/components/WhatsOnClient";

export const metadata: Metadata = {
  title: "What's On — kolkata.",
  description:
    "Curated cultural rhythms across Kolkata: riverside acoustic evenings, Nandan cinema programmes, gallery walks, and sketching mornings.",
};

export default function WhatsOnPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
      <header className="max-w-2xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage">
          Kolkata Now
        </p>
        <h1 className="font-serif text-5xl font-semibold tracking-tight text-ink">
          What&apos;s On
        </h1>
        <p className="text-base leading-relaxed text-ink-muted">
          Recurring cultural programmes, film screenings, gallery walks, and
          community sketching mornings across the city.
        </p>
      </header>

      <WhatsOnClient />
    </div>
  );
}
