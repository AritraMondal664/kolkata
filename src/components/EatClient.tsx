"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  Flame,
  Leaf,
  MapPin,
  ShieldCheck,
  TrainFront,
  UtensilsCrossed,
} from "lucide-react";
import { DISHES, getEateryById, getNeighborhoodById } from "@/data/kolkata";

const FOOD_CATS = [
  "All",
  "Bengali classic",
  "Street food",
  "Biryani & Mughlai",
  "Sweets & desserts",
  "Historic café",
  "Community cuisine",
];

export function EatClient({
  initialIntent = "",
  initialDish = "",
}: {
  initialIntent?: string;
  initialDish?: string;
}) {
  const [category, setCategory] = useState("All");
  const [vegOnly, setVegOnly] = useState(initialIntent === "vegetarian");
  const [under500, setUnder500] = useState(initialIntent === "budget-500");
  const [selectedSlug, setSelectedSlug] = useState(
    initialDish || DISHES[0].slug
  );

  const filtered = useMemo(() => {
    return DISHES.filter((d) => {
      if (category !== "All" && d.category !== category) return false;
      if (vegOnly && !d.isVegetarian) return false;
      if (under500 && d.avgPriceInr > 500) return false;
      return true;
    });
  }, [category, vegOnly, under500]);

  const activeDish =
    filtered.find((d) => d.slug === selectedSlug) || filtered[0] || DISHES[0];

  return (
    <div className="space-y-8">
      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-ivory p-4">
        <div className="flex flex-wrap gap-2">
          {FOOD_CATS.map((c) => (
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
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-pressed={vegOnly}
            onClick={() => setVegOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              vegOnly
                ? "border-sage bg-sage text-ivory"
                : "border-line bg-cream text-ink hover:border-sage"
            }`}
          >
            <Leaf className="h-3.5 w-3.5" />
            Vegetarian only
          </button>
          <button
            type="button"
            aria-pressed={under500}
            onClick={() => setUnder500((v) => !v)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              under500
                ? "border-terracotta bg-terracotta text-ivory"
                : "border-line bg-cream text-ink hover:border-terracotta"
            }`}
          >
            Under ₹500
          </button>
        </div>
      </div>

      {/* Dish-first split layout */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Dish List */}
        <div className="lg:col-span-5 space-y-3">
          {filtered.length === 0 && (
            <div className="rounded-2xl border border-line bg-ivory p-6 text-sm text-ink-muted">
              No dishes match these filters. Try turning off Vegetarian-only or
              Under ₹500.
            </div>
          )}
          {filtered.map((dish) => {
            const active = activeDish?.id === dish.id;
            return (
              <button
                key={dish.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedSlug(dish.slug)}
                className={`w-full text-left flex gap-4 rounded-2xl border p-3.5 transition-all ${
                  active
                    ? "border-terracotta bg-ivory shadow-sm"
                    : "border-line bg-ivory/60 hover:bg-ivory"
                }`}
              >
                <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-serif text-xl font-semibold text-ink truncate">
                      {dish.name}
                    </h2>
                    <span className="shrink-0 text-xs font-medium text-terracotta">
                      {dish.priceRange.split("–")[0]}
                    </span>
                  </div>
                  <p className="text-[11px] text-ink-muted">
                    {dish.category} · {dish.spots.length} curated spots
                  </p>
                  <p className="mt-1 text-xs text-ink/80 line-clamp-2">
                    {dish.shortDescription}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Dish Deep-Dive Card */}
        {activeDish && (
          <div className="lg:col-span-7">
            <div className="sticky top-24 overflow-hidden rounded-3xl border border-line bg-ivory">
              <div className="relative aspect-[16/9]">
                <Image
                  src={activeDish.image}
                  alt={activeDish.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-3 text-ivory">
                  <div>
                    <p className="text-xs font-medium text-tram">
                      {activeDish.category} · {activeDish.bengaliName}
                    </p>
                    <h2 className="font-serif text-4xl font-semibold">
                      {activeDish.name}
                    </h2>
                  </div>
                  <Link
                    href={`/eat/${activeDish.slug}`}
                    className="inline-flex items-center gap-1 rounded-full bg-ivory/92 px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-tram transition-colors"
                  >
                    Full dish guide <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full bg-parchment px-3 py-1 font-medium text-ink">
                    Typical price: {activeDish.priceRange}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-parchment px-3 py-1 font-medium text-ink">
                    <Flame className="h-3.5 w-3.5 text-terracotta" />
                    Spice {activeDish.spiceLevel}/5
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 font-medium ${
                      activeDish.isVegetarian
                        ? "bg-sage/15 text-sage"
                        : "bg-parchment text-ink-muted"
                    }`}
                  >
                    {activeDish.isVegetarian
                      ? "Vegetarian"
                      : "Non-veg (veg option below)"}
                  </span>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-terracotta">
                    Why it matters in Kolkata
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/90">
                    {activeDish.culturalSignificance}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-parchment/70 p-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-ink">
                      Taste profile
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                      {activeDish.tasteProfile}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-parchment/70 p-4">
                    <h4 className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-ink">
                      <UtensilsCrossed className="h-3.5 w-3.5" />
                      How to order &amp; eat
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                      {activeDish.howToOrder}
                    </p>
                  </div>
                </div>

                {/* Where to try it */}
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-terracotta mb-3">
                    Where to try it
                  </h3>
                  <div className="space-y-3">
                    {activeDish.spots.map((spot) => {
                      const eatery = getEateryById(spot.eateryId);
                      const nb = eatery
                        ? getNeighborhoodById(eatery.neighborhoodId)
                        : null;
                      if (!eatery) return null;
                      return (
                        <div
                          key={spot.eateryId}
                          className="rounded-2xl border border-line p-4 space-y-2.5"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <h4 className="font-serif text-xl font-semibold text-ink">
                                  {eatery.name}
                                </h4>
                                <span className="text-xs font-semibold text-terracotta">
                                  ~₹{spot.priceInr}
                                </span>
                              </div>
                              <p className="text-xs text-ink-muted">
                                {nb?.name} · {eatery.hours}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Link
                                href={`/map?eatery=${eatery.slug}`}
                                className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1 text-xs font-medium text-ink hover:border-ink"
                              >
                                <MapPin className="h-3.5 w-3.5" />
                                Map
                              </Link>
                              <a
                                href={eatery.googleMapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-full bg-parchment px-3 py-1 text-xs font-medium text-ink hover:bg-ink hover:text-ivory transition-colors"
                              >
                                Directions <ExternalLink className="h-3 w-3" />
                              </a>
                            </div>
                          </div>
                          <p className="text-xs text-ink/85">
                            <strong>Insider tip:</strong> {spot.orderTip}
                          </p>
                          <p className="inline-flex items-center gap-1.5 text-[11px] text-ink-muted">
                            <TrainFront className="h-3.5 w-3.5 text-[#1D4E89]" />
                            {eatery.nearestMetro}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Dietary & Hygiene */}
                <div className="grid gap-4 sm:grid-cols-2 border-t border-line pt-5 text-xs">
                  <div>
                    <p className="font-semibold text-sage">Vegetarian alternative</p>
                    <p className="mt-1 text-ink-muted">
                      {activeDish.vegAlternative || "Already vegetarian."}
                    </p>
                  </div>
                  <div>
                    <p className="inline-flex items-center gap-1 font-semibold text-ink">
                      <ShieldCheck className="h-3.5 w-3.5 text-sage" />
                      Hygiene &amp; allergens
                    </p>
                    <p className="mt-1 text-ink-muted">{activeDish.hygieneNote}</p>
                    <p className="mt-1 text-[11px] text-ink-muted">
                      Allergens: {activeDish.allergens.join(", ")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
