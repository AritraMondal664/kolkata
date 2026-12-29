import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Compass, MapPin, TrainFront } from "lucide-react";
import { BEYOND_DESTINATIONS, getBeyondBySlug } from "@/data/kolkata";

export function generateStaticParams() {
  return BEYOND_DESTINATIONS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dest = getBeyondBySlug(slug);
  if (!dest) return { title: "Destination not found — kolkata." };
  return {
    title: `${dest.name} from Kolkata — Day Trip & Travel Guide`,
    description: dest.summary,
    alternates: { canonical: `/beyond/${dest.slug}` },
  };
}

export default async function BeyondDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dest = getBeyondBySlug(slug);
  if (!dest) notFound();

  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <Link
        href="/beyond"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-terracotta transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Beyond Kolkata
      </Link>

      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
          {dest.theme} · {dest.tripType}
        </p>
        <h1 className="font-serif text-5xl sm:text-6xl font-semibold text-ink">
          {dest.name}
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-ink-muted">
          {dest.summary}
        </p>
        <div className="flex flex-wrap gap-4 pt-2 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-terracotta" /> {dest.distanceLabel}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-terracotta" /> {dest.travelTime}
          </span>
          <span>Best season: {dest.bestSeason}</span>
        </div>
      </header>

      <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-line">
        <Image
          src={dest.image}
          alt={dest.name}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="object-cover"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-line bg-ivory p-6 space-y-3">
          <h2 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#1D4E89]">
            <TrainFront className="h-4 w-4" /> Getting there &amp; back
          </h2>
          <p className="text-sm text-ink">
            <strong>Departure hub:</strong> {dest.departureHub}
          </p>
          <p className="text-sm leading-relaxed text-ink-muted">{dest.howToReach}</p>
          <p className="rounded-xl bg-parchment/70 p-3 text-xs text-ink/85">
            <strong>Return trip note:</strong> {dest.returnGuidance}
          </p>
        </section>

        <section className="rounded-2xl border border-line bg-ivory p-6 space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-terracotta">
            What not to miss
          </h2>
          <ul className="space-y-2.5 text-sm leading-relaxed text-ink/90 list-disc pl-5">
            {dest.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="rounded-2xl border border-sage/30 bg-sage/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-sage">
            Shorter alternative
          </p>
          <p className="text-sm text-ink">{dest.alternativeNote}</p>
        </div>
        <Link
          href="/plan"
          className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-ivory hover:bg-terracotta transition-colors"
        >
          <Compass className="h-3.5 w-3.5" /> Plan your trip <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </section>
    </article>
  );
}
