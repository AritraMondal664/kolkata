import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, TrainFront } from "lucide-react";
import { BEYOND_DESTINATIONS } from "@/data/kolkata";

export const metadata: Metadata = {
  title: "Beyond Kolkata — Day Trips & Weekend Escapes",
  description:
    "Explore Chandannagar, Santiniketan, Bishnupur, and the Sundarbans with honest travel times and how to reach each destination from Kolkata.",
};

const TRIP_BADGE: Record<string, string> = {
  "half-day": "Half-day trip",
  "full-day": "Full-day trip",
  weekend: "Weekend escape",
  extended: "Extended holiday (overnight)",
};

export default function BeyondPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
      <header className="max-w-2xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
          Day Trips &amp; Escapes
        </p>
        <h1 className="font-serif text-5xl font-semibold tracking-tight text-ink">
          Beyond Kolkata
        </h1>
        <p className="text-base leading-relaxed text-ink-muted">
          Stay a little longer in Bengal — French colonial riverside towns,
          terracotta temples, Tagore&apos;s red-earth campus, and tidal mangrove
          wilderness.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {BEYOND_DESTINATIONS.map((dest) => (
          <article
            key={dest.id}
            className="overflow-hidden rounded-2xl border border-line bg-ivory flex flex-col"
          >
            <div className="relative aspect-[16/10]">
              <Image
                src={dest.image}
                alt={dest.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <span className="absolute left-4 top-4 rounded-full bg-cream/92 px-3 py-1 text-[11px] font-semibold text-ink">
                {TRIP_BADGE[dest.tripType]}
              </span>
            </div>
            <div className="p-6 space-y-3 flex-1 flex flex-col">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-terracotta">
                {dest.theme}
              </p>
              <h2 className="font-serif text-3xl font-semibold text-ink">
                {dest.name}
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted">
                {dest.summary}
              </p>
              <p className="rounded-xl bg-parchment/70 p-3 text-xs leading-relaxed text-ink/85 flex items-start gap-2">
                <TrainFront className="h-4 w-4 shrink-0 mt-0.5 text-[#1D4E89]" />
                <span>
                  <strong>How to reach:</strong> {dest.howToReach}
                </span>
              </p>
              <div className="mt-auto pt-4 border-t border-line flex flex-wrap items-center justify-between gap-4 text-xs text-ink-muted">
                <div className="flex flex-wrap gap-4">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-terracotta" />
                    {dest.distanceLabel}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-terracotta" />
                    {dest.travelTime}
                  </span>
                </div>
                <Link
                  href={`/beyond/${dest.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-terracotta hover:underline"
                >
                  Full trip guide <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
