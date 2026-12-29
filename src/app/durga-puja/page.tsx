import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Map, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Durga Puja Guide — kolkata.",
  description:
    "Navigate Kolkata's UNESCO-listed Durga Puja festival with Metro-grouped zones, bonedi bari notes, etiquette, and late-night food stops.",
};

const MODULES = [
  {
    title: "Pandal Discovery Zones",
    desc: "Curated North, Central & South zones grouped by Metro corridor so you walk less and see more.",
  },
  {
    title: "Bonedi Bari Guides",
    desc: "Respectful morning access notes for centuries-old traditional household pujas across North Kolkata.",
  },
  {
    title: "Festival Etiquette",
    desc: "Clear guidance for international visitors on photography, footwear, and local customs inside pandals.",
  },
  {
    title: "Seasonal Food Stops",
    desc: "Late-night rolls, khichuri bhog, and festive mishti trails mapped near major hopping routes.",
  },
];

export default function DurgaPujaPage() {
  return (
    <div className="bg-cream">
      <section className="relative min-h-[58vh] flex items-end overflow-hidden border-b border-line">
        <Image
          src="/images/durga-puja.jpg"
          alt="Illuminated Durga Puja pandal interior in Kolkata"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-24 sm:px-6 lg:px-8 text-ivory space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-tram">
            Autumn Festival Special
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl font-semibold">
            Durga Puja in Kolkata
          </h1>
          <p className="max-w-xl text-base text-ivory/85">
            The world&apos;s grandest open-air art festival — mapped with honesty,
            cultural context, and realistic walking routes.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/map?trail=durga-puja-north-zone"
              className="inline-flex items-center gap-2 rounded-full bg-tram px-6 py-3 text-sm font-semibold text-ink hover:bg-ivory transition-colors"
            >
              <Map className="h-4 w-4" /> Open North Puja zone map
            </Link>
            <Link
              href="/map?trail=durga-puja-south-zone"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/40 px-6 py-3 text-sm font-semibold text-ivory hover:bg-ivory hover:text-ink transition-colors"
            >
              <Compass className="h-4 w-4" /> South Art Zone map
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-10">
        <div className="grid gap-5 md:grid-cols-2">
          {MODULES.map((m) => (
            <div
              key={m.title}
              className="rounded-2xl border border-line bg-ivory p-6 space-y-2"
            >
              <h2 className="font-serif text-2xl font-semibold text-ink">
                {m.title}
              </h2>
              <p className="text-sm text-ink-muted leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-sage/30 bg-sage/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sage">
              <ShieldCheck className="h-4 w-4" /> Editorial honesty
            </p>
            <p className="text-sm text-ink">
              We do not display simulated live crowd density or road diversions.
              Follow Kolkata Police official advisories during festival nights.
            </p>
          </div>
          <Link
            href="/explore"
            className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-sage hover:underline"
          >
            Back to Explore <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
