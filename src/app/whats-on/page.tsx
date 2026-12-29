import { WhatsOnClient } from "@/components/WhatsOnClient";

export default function WhatsOnPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
      <header className="max-w-2xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage">
          Kolkata Now · Living Calendar
        </p>
        <h1 className="font-serif text-5xl font-semibold tracking-tight text-ink">
          What&apos;s On
        </h1>
        <p className="text-base leading-relaxed text-ink-muted">
          Concerts by the river, restored cinema screenings, sketching mornings,
          and independent book pop-ups happening across the city.
        </p>
      </header>

      <WhatsOnClient />
    </div>
  );
}
