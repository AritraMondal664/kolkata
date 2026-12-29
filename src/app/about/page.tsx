import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "About, Editorial Standards & Privacy — kolkata.",
  description:
    "How kolkata. verifies opening hours and ticket prices, handles privacy and email preferences, and accepts factual corrections.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
          Transparency &amp; Provenance
        </p>
        <h1 className="font-serif text-5xl font-semibold tracking-tight text-ink">
          About &amp; Editorial Standards
        </h1>
        <p className="text-base leading-relaxed text-ink-muted">
          kolkata. is an independent cultural travel guide built to help
          first-time visitors navigate Kolkata calmly — without guesswork,
          sponsored listicles, or hidden bias.
        </p>
      </header>

      <section className="rounded-2xl border border-line bg-ivory p-6 sm:p-8 space-y-3">
        <h2 className="inline-flex items-center gap-2 font-serif text-2xl font-semibold text-ink">
          <ShieldCheck className="h-5 w-5 text-sage" /> How we verify facts
        </h2>
        <p className="text-sm leading-relaxed text-ink-muted">
          Major museum fees, hours, and weekly closures (Victoria Memorial Hall,
          Jorasanko Thakurbari, Indian Museum) are cross-checked against
          official institution schedules and stamped with a verification date.
          Places without an online official portal (small temples, heritage
          lanes, street markets, and nominal gate donations) are explicitly
          labelled <strong>editorial estimates</strong> rather than officially
          verified.
        </p>
        <p className="text-sm leading-relaxed text-ink-muted">
          Recurring cultural rhythms listed under{" "}
          <Link href="/whats-on" className="underline text-terracotta">
            What&apos;s On
          </Link>{" "}
          are labelled as sample/recurring guides until confirmed with a dated
          organizer announcement.
        </p>
      </section>

      <section id="corrections" className="rounded-2xl border border-line bg-ivory p-6 sm:p-8 space-y-3">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Spotted an outdated price or hour?
        </h2>
        <p className="text-sm leading-relaxed text-ink-muted">
          Admission schedules, holiday closures, and food prices change
          frequently. If you notice a discrepancy on the ground, please send the
          page URL and the updated notice (a ticket photo date helps) to our
          editorial team via our repository issue tracker or contact email once
          configured for public launch.
        </p>
      </section>

      <section id="privacy" className="rounded-2xl border border-line bg-ivory p-6 sm:p-8 space-y-3">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Privacy &amp; Data Handling
        </h2>
        <ul className="space-y-2 text-sm leading-relaxed text-ink-muted list-disc pl-5">
          <li>
            <strong>Saved itineraries &amp; trail bookmarks</strong> are stored
            locally in your browser (<code>localStorage</code>) only — nothing
            is uploaded to a remote server when you save or print a plan.
          </li>
          <li>
            <strong>Newsletter &amp; walk waitlists:</strong> when backend
            database storage is disabled (preview mode), submitted addresses are
            not stored on any server. When enabled in production, addresses are
            used solely for the requested dispatch or walk notification, with
            opt-out/unsubscribe support.
          </li>
          <li>
            <strong>Interactive maps:</strong> MapLibre GL JS requests open
            vector tiles from OpenFreeMap. Devices without WebGL2 automatically
            receive the non-GPU guided list with Google Maps links.
          </li>
          <li>
            <strong>Editorial independence:</strong> No restaurant, museum, or
            walk pays for placement or ratings on this guide.
          </li>
        </ul>
      </section>
    </div>
  );
}
