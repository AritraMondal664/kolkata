import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ExternalLink,
  Flame,
  MapPin,
  ShieldCheck,
  TrainFront,
  UtensilsCrossed,
} from "lucide-react";
import {
  DISHES,
  getDishBySlug,
  getEateryById,
  getNeighborhoodById,
} from "@/data/kolkata";

export function generateStaticParams() {
  return DISHES.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dish = getDishBySlug(slug);
  if (!dish) return { title: "Dish not found — kolkata." };
  return {
    title: `${dish.name} — Where to Eat in Kolkata`,
    description: dish.shortDescription,
    openGraph: {
      title: `${dish.name} — kolkata. Food Guide`,
      description: dish.shortDescription,
      images: [dish.image],
    },
  };
}

export default async function DishDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dish = getDishBySlug(slug);
  if (!dish) notFound();

  const otherDishes = DISHES.filter((d) => d.id !== dish.id).slice(0, 3);

  return (
    <article className="bg-cream">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
        <Link
          href="/eat"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-terracotta transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Eat &amp; Drink
        </Link>

        <header className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
            {dish.category} · {dish.bengaliName}
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl font-semibold tracking-tight text-ink">
            {dish.name}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-ink-muted">
            {dish.shortDescription}
          </p>
          <div className="flex flex-wrap gap-2 pt-2 text-xs">
            <span className="rounded-full bg-parchment px-3 py-1 font-medium text-ink">
              Typical price: {dish.priceRange}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-parchment px-3 py-1 font-medium text-ink">
              <Flame className="h-3.5 w-3.5 text-terracotta" />
              Spice {dish.spiceLevel}/5
            </span>
            <span
              className={`rounded-full px-3 py-1 font-medium ${
                dish.isVegetarian
                  ? "bg-sage/15 text-sage"
                  : "bg-parchment text-ink-muted"
              }`}
            >
              {dish.isVegetarian ? "Vegetarian" : "Non-veg (veg option listed below)"}
            </span>
          </div>
        </header>

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-line">
          <Image
            src={dish.image}
            alt={dish.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-line bg-ivory p-6 space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-terracotta">
              Why it matters in Kolkata
            </h2>
            <p className="text-sm leading-relaxed text-ink/90">
              {dish.culturalSignificance}
            </p>
          </section>
          <section className="rounded-2xl border border-line bg-ivory p-6 space-y-3">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-ink">
                Taste profile
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                {dish.tasteProfile}
              </p>
            </div>
            <div>
              <h2 className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-ink">
                <UtensilsCrossed className="h-3.5 w-3.5" /> How to order
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                {dish.howToOrder}
              </p>
            </div>
          </section>
        </div>

        <section className="space-y-4">
          <h2 className="font-serif text-3xl font-semibold text-ink">
            Trusted places to try it
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {dish.spots.map((spot) => {
              const eatery = getEateryById(spot.eateryId);
              const nb = eatery ? getNeighborhoodById(eatery.neighborhoodId) : null;
              if (!eatery) return null;
              return (
                <div
                  key={spot.eateryId}
                  className="rounded-2xl border border-line bg-ivory p-6 space-y-3 flex flex-col"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-terracotta">
                        {nb?.name}
                      </p>
                      <h3 className="font-serif text-2xl font-semibold text-ink">
                        {eatery.name}
                      </h3>
                    </div>
                    <span className="font-serif text-xl font-bold text-terracotta">
                      ~₹{spot.priceInr}
                    </span>
                  </div>
                  <p className="text-xs text-ink-muted">{eatery.hours}</p>
                  <p className="text-sm leading-relaxed text-ink/90">
                    {eatery.whyGo}
                  </p>
                  <p className="rounded-xl bg-parchment/70 p-3 text-xs text-ink">
                    <strong>What to order:</strong> {spot.orderTip}
                  </p>
                  <div className="text-xs text-ink-muted space-y-1">
                    <p className="inline-flex items-center gap-1.5">
                      <TrainFront className="h-3.5 w-3.5 text-[#1D4E89]" />
                      {eatery.nearestMetro}
                    </p>
                    <p>{eatery.address}</p>
                  </div>
                  <div className="mt-auto pt-3 flex flex-wrap gap-2">
                    <Link
                      href={`/map?eatery=${eatery.slug}`}
                      className="inline-flex items-center gap-1 rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-ink"
                    >
                      <MapPin className="h-3.5 w-3.5" /> View on map
                    </Link>
                    <a
                      href={eatery.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-ivory hover:bg-terracotta transition-colors"
                    >
                      Directions <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="grid gap-5 sm:grid-cols-2 rounded-2xl border border-line bg-parchment/60 p-6 text-sm">
          <div>
            <h2 className="font-semibold text-sage">Vegetarian alternative</h2>
            <p className="mt-1 text-ink-muted">
              {dish.vegAlternative || "Already vegetarian."}
            </p>
          </div>
          <div>
            <h2 className="inline-flex items-center gap-1.5 font-semibold text-ink">
              <ShieldCheck className="h-4 w-4 text-sage" /> Hygiene &amp; allergens
            </h2>
            <p className="mt-1 text-ink-muted">{dish.hygieneNote}</p>
            <p className="mt-1 text-xs text-ink-muted">
              Allergens: {dish.allergens.join(", ")}
            </p>
          </div>
        </section>

        <section className="border-t border-line pt-10 space-y-5">
          <h2 className="font-serif text-3xl font-semibold text-ink">
            Keep tasting Kolkata
          </h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {otherDishes.map((other) => (
              <Link
                key={other.id}
                href={`/eat/${other.slug}`}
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
                  <p className="mt-1 text-xs text-ink-muted">{other.priceRange}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
