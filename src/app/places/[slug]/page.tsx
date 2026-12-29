import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  Clock,
  ExternalLink,
  MapPin,
  TrainFront,
  Umbrella,
  Wallet,
} from "lucide-react";
import {
  PLACES,
  getNeighborhoodById,
  getPlaceBySlug,
} from "@/data/kolkata";

export function generateStaticParams() {
  return PLACES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const place = getPlaceBySlug(slug);
  if (!place) return { title: "Place not found — kolkata." };
  return {
    title: `${place.name} — kolkata.`,
    description: place.shortDescription,
    openGraph: {
      title: `${place.name} — Kolkata Insider Guide`,
      description: place.shortDescription,
      images: [place.image],
    },
  };
}

export default async function PlaceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const place = getPlaceBySlug(slug);
  if (!place) notFound();

  const nb = getNeighborhoodById(place.neighborhoodId);
  const nearby = PLACES.filter(
    (p) => p.id !== place.id && p.neighborhoodId === place.neighborhoodId
  ).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: place.name,
    description: place.shortDescription,
    address: {
      "@type": "PostalAddress",
      streetAddress: place.address,
      addressLocality: "Kolkata",
      addressRegion: "WB",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: place.lat,
      longitude: place.lng,
    },
    isAccessibleForFree: place.isFree,
  };

  return (
    <article className="bg-cream">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
        <Link
          href="/explore"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-terracotta transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Explore Kolkata
        </Link>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-terracotta/12 px-3 py-1 font-semibold text-terracotta">
              {place.category}
            </span>
            {nb && (
              <span className="rounded-full bg-parchment px-3 py-1 font-medium text-ink">
                {nb.name}
              </span>
            )}
            {place.isFree && (
              <span className="rounded-full bg-sage px-3 py-1 font-semibold text-ivory">
                Free entry
              </span>
            )}
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl font-semibold tracking-tight text-ink">
            {place.name}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-ink-muted">
            {place.shortDescription}
          </p>
        </header>

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-line">
          <Image
            src={place.image}
            alt={place.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>

        {place.closedOn && (
          <div className="rounded-2xl border border-tram/40 bg-tram/15 p-4 flex items-start gap-2.5 text-sm text-ink">
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-terracotta" />
            <div>
              <strong>Closure alert:</strong> {place.closedOn}. Always double-check
              national holiday timings before heading across town.
            </div>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <section className="space-y-3">
              <h2 className="font-serif text-3xl font-semibold text-ink">
                Why it belongs on your route
              </h2>
              <p className="text-base leading-relaxed text-ink/90">
                {place.story}
              </p>
            </section>

            <section className="rounded-2xl border border-line bg-ivory p-6 space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-terracotta">
                First-timer tips
              </h2>
              <ul className="space-y-2.5 text-sm leading-relaxed text-ink/90 list-disc pl-5">
                {place.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl bg-parchment/70 p-5 text-sm space-y-1">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-ink">
                Accessibility &amp; comfort
              </h2>
              <p className="text-ink-muted">{place.accessibility}</p>
            </section>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-line bg-ivory p-6 space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                Visit details
              </h2>
              <div className="space-y-3 text-sm text-ink-muted">
                <p className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 mt-1 text-terracotta" />
                  <span>
                    <strong className="text-ink block">Hours &amp; best time</strong>
                    {place.hours}
                    <br />
                    Best window: {place.bestTime} (~{place.durationMinutes} min)
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Wallet className="h-4 w-4 shrink-0 mt-1 text-terracotta" />
                  <span className="w-full">
                    <strong className="text-ink block">Entry fees</strong>
                    <span className="mt-1 block space-y-1">
                      {place.pricingTiers.map((tier) => (
                        <span
                          key={tier.label}
                          className="flex justify-between gap-3 text-xs border-b border-line/50 pb-1 last:border-b-0"
                        >
                          <span>
                            {tier.label}
                            {tier.note ? (
                              <span className="block text-[11px] text-ink-muted/80">
                                {tier.note}
                              </span>
                            ) : null}
                          </span>
                          <strong className="shrink-0 text-ink">{tier.amount}</strong>
                        </span>
                      ))}
                    </span>
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <TrainFront className="h-4 w-4 shrink-0 mt-1 text-[#1D4E89]" />
                  <span>
                    <strong className="text-ink block">Nearest Metro</strong>
                    {place.nearestMetro}
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 mt-1 text-terracotta" />
                  <span>
                    <strong className="text-ink block">Address</strong>
                    {place.address}
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Umbrella className="h-4 w-4 shrink-0 mt-1 text-sage" />
                  <span>
                    {place.isIndoor
                      ? "Indoor friendly (good rainy-day stop)"
                      : "Outdoor — bring water, hat, or umbrella"}
                  </span>
                </p>
              </div>

              <div className="border-t border-line pt-3 text-[11px] text-ink-muted space-y-1">
                <p>
                  <strong className="text-ink">
                    {place.verificationStatus === "official-source"
                      ? "Official source checked:"
                      : "Editorial estimate:"}
                  </strong>{" "}
                  {place.lastVerified}
                </p>
                <p>
                  {place.sourceUrl ? (
                    <a
                      href={place.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-terracotta"
                    >
                      {place.sourceName}
                    </a>
                  ) : (
                    place.sourceName
                  )}{" "}
                  ·{" "}
                  <Link href="/about#corrections" className="underline hover:text-terracotta">
                    Report a correction
                  </Link>
                </p>
              </div>
              <div className="flex flex-col gap-2.5 pt-1">
                <a
                  href={place.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-ivory hover:bg-terracotta-dark transition-colors"
                >
                  Open in Google Maps <ExternalLink className="h-4 w-4" />
                </a>
                <Link
                  href={`/map?focus=${place.slug}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-cream px-5 py-2.5 text-xs font-semibold text-ink hover:border-ink transition-colors"
                >
                  View pin on The Kolkata Map
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {nearby.length > 0 && (
          <section className="border-t border-line pt-10 space-y-5">
            <h2 className="font-serif text-3xl font-semibold text-ink">
              Nearby in {nb?.name}
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {nearby.map((other) => (
                <Link
                  key={other.id}
                  href={`/places/${other.slug}`}
                  className="group overflow-hidden rounded-2xl border border-line bg-ivory"
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={other.image}
                      alt={other.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-serif text-xl font-semibold text-ink group-hover:text-terracotta transition-colors">
                      {other.name}
                    </h3>
                    <p className="mt-1 text-xs text-ink-muted line-clamp-2">
                      {other.shortDescription}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
