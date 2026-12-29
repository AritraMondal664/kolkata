"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Clock,
  ExternalLink,
  MapPin,
  TrainFront,
  Umbrella,
  Wallet,
} from "lucide-react";
import { INTENTS, NEIGHBORHOODS, PLACES, getNeighborhoodById } from "@/data/kolkata";

const CATEGORIES = [
  "All",
  "Must-see",
  "Hidden gem",
  "Architecture",
  "Museum & gallery",
  "Park & waterfront",
  "Market & shopping",
  "Religious landmark",
  "Photography spot",
];

export function ExploreClient({
  initialIntent = "",
  initialNeighborhood = "",
}: {
  initialIntent?: string;
  initialNeighborhood?: string;
}) {
  const [category, setCategory] = useState("All");
  const [neighborhood, setNeighborhood] = useState(initialNeighborhood || "all");
  const [intent, setIntent] = useState(initialIntent || "");

  const filtered = useMemo(() => {
    return PLACES.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (neighborhood !== "all") {
        const nb = getNeighborhoodById(p.neighborhoodId);
        if (nb?.slug !== neighborhood) return false;
      }
      if (intent && !p.intents.includes(intent)) return false;
      return true;
    });
  }, [category, neighborhood, intent]);

  return (
    <div className="space-y-10">
      {/* Filter Controls */}
      <div className="rounded-2xl border border-line bg-ivory p-5 space-y-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                category === c
                  ? "bg-ink text-ivory"
                  : "bg-parchment text-ink-muted hover:text-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-line/70">
          <label htmlFor="explore-nb-select" className="sr-only">
            Filter by neighbourhood
          </label>
          <select
            id="explore-nb-select"
            value={neighborhood}
            onChange={(e) => setNeighborhood(e.target.value)}
            className="rounded-full border border-line bg-cream px-4 py-1.5 text-xs font-medium text-ink outline-none"
          >
            <option value="all">All neighbourhoods</option>
            {NEIGHBORHOODS.map((nb) => (
              <option key={nb.id} value={nb.slug}>
                {nb.name}
              </option>
            ))}
          </select>

          <label htmlFor="explore-intent-select" className="sr-only">
            Filter by traveller intent
          </label>
          <select
            id="explore-intent-select"
            value={intent}
            onChange={(e) => setIntent(e.target.value)}
            className="rounded-full border border-line bg-cream px-4 py-1.5 text-xs font-medium text-ink outline-none"
          >
            <option value="">Any traveller intent</option>
            {INTENTS.map((it) => (
              <option key={it.id} value={it.id}>
                {it.label}
              </option>
            ))}
          </select>

          {(category !== "All" || neighborhood !== "all" || intent) && (
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setNeighborhood("all");
                setIntent("");
              }}
              className="text-xs font-medium text-terracotta hover:underline"
            >
              Reset filters
            </button>
          )}

          <span className="ml-auto text-xs text-ink-muted">
            {filtered.length} curated places
          </span>
        </div>
      </div>

      {/* Places Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-line bg-ivory p-10 text-center space-y-2">
          <p className="font-serif text-2xl text-ink">No matching places</p>
          <p className="text-sm text-ink-muted">
            Try resetting one of the filters to explore more of Kolkata.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((place) => {
            const nb = getNeighborhoodById(place.neighborhoodId);
            return (
              <article
                key={place.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-ivory"
              >
                <Link href={`/places/${place.slug}`} className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={place.image}
                    alt={place.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-cream/92 px-2.5 py-1 text-[11px] font-semibold text-ink">
                    {place.category}
                  </span>
                  {place.isFree && (
                    <span className="absolute right-3 top-3 rounded-full bg-sage px-2.5 py-1 text-[11px] font-semibold text-ivory">
                      Free
                    </span>
                  )}
                </Link>

                <div className="flex flex-1 flex-col p-5 space-y-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-terracotta">
                      {nb?.name}
                    </p>
                    <h2 className="mt-1 font-serif text-2xl font-semibold text-ink">
                      <Link
                        href={`/places/${place.slug}`}
                        className="hover:text-terracotta transition-colors inline-flex items-baseline gap-1"
                      >
                        {place.name}
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted" />
                      </Link>
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {place.shortDescription}
                    </p>
                  </div>

                  {place.closedOn && (
                    <p className="inline-flex items-start gap-1.5 rounded-xl bg-tram/15 border border-tram/30 px-3 py-2 text-[11px] font-medium text-ink">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-terracotta" />
                      <span>Closed: {place.closedOn}</span>
                    </p>
                  )}

                  <div className="mt-auto space-y-1.5 pt-2 text-xs text-ink-muted border-t border-line/70">
                    <p className="flex items-start gap-2">
                      <Clock className="h-3.5 w-3.5 shrink-0 mt-0.5 text-terracotta" />
                      <span>{place.hours}</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <Wallet className="h-3.5 w-3.5 shrink-0 mt-0.5 text-terracotta" />
                      <span>{place.entryFee}</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <TrainFront className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#1D4E89]" />
                      <span>{place.nearestMetro}</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <Umbrella className="h-3.5 w-3.5 shrink-0 mt-0.5 text-sage" />
                      <span>
                        {place.isIndoor
                          ? "Indoor friendly (rain safe)"
                          : "Outdoor — best in dry weather"}
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-line/50">
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/map?focus=${place.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-terracotta"
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        Map
                      </Link>
                      <a
                        href={place.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink"
                      >
                        Directions <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                    <span className="text-[11px] text-ink-muted">
                      {place.verificationStatus === "official-source"
                        ? `Checked ${place.lastVerified}`
                        : "Estimate"}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Neighborhoods Overview */}
      <section className="pt-8 border-t border-line">
        <h2 className="font-serif text-3xl font-semibold text-ink mb-6">
          Explore by neighbourhood
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {NEIGHBORHOODS.map((nb) => (
            <button
              key={nb.id}
              type="button"
              onClick={() => {
                setNeighborhood(nb.slug);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="text-left rounded-2xl border border-line bg-ivory p-5 hover:border-terracotta transition-colors"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-terracotta">
                {nb.zone} Kolkata
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-ink">
                {nb.name}
              </h3>
              <p className="mt-1 text-xs text-ink-muted">{nb.tagline}</p>
              <p className="mt-3 text-[11px] text-ink/70">
                Metro: {nb.metroStation || "Bus / Ferry"}
              </p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
