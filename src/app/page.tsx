import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Compass, Map, Sparkles, Utensils } from "lucide-react";
import {
  DISHES,
  EVENTS,
  INTENTS,
  NEIGHBORHOODS,
  STORIES,
  TRAILS,
} from "@/data/kolkata";

export default function HomePage() {
  const featuredDishes = DISHES.slice(0, 3);
  const featuredEvents = EVENTS.slice(0, 3);

  return (
    <div className="bg-cream">
      {/* 1. Editorial Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="relative min-h-[76vh] sm:min-h-[82vh] flex items-end">
          <Image
            src="/images/victoria-memorial.jpg"
            alt="Victoria Memorial Hall in Kolkata reflected in water at golden hour"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_42%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/10" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-ivory/30 bg-ink/45 px-3.5 py-1 text-xs font-medium tracking-wide text-ivory backdrop-blur-sm">
                <Sparkles className="h-3 w-3 text-tram" />
                An insider&apos;s guide to the City of Joy
              </p>

              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.03] tracking-tight text-ivory text-balance">
                A city you don&apos;t just see.{" "}
                <span className="italic text-tram whitespace-nowrap">You feel.</span>
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-ivory/85">
                Food, history, art, people and quiet morning lanes. Experience
                Kolkata like a local — without needing to know a local.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/explore"
                  className="inline-flex items-center gap-2 rounded-full bg-ivory px-6 py-3 text-sm font-semibold text-ink hover:bg-tram transition-colors"
                >
                  Explore Kolkata
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/plan"
                  className="inline-flex items-center gap-2 rounded-full border border-ivory/50 bg-ink/35 px-6 py-3 text-sm font-semibold text-ivory backdrop-blur-sm hover:bg-terracotta hover:border-terracotta transition-colors"
                >
                  Plan My Trip
                </Link>
                <Link
                  href="/map"
                  className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-ivory/90 underline underline-offset-4 hover:text-tram transition-colors"
                >
                  <Map className="h-4 w-4" />
                  Open The Kolkata Map
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intent-Based Discovery Strip */}
      <section className="border-b border-line bg-parchment/70">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                Start with how you feel today
              </p>
              <Link
                href="/search"
                className="text-xs font-medium text-terracotta hover:underline"
              >
                Search everything →
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {INTENTS.map((intent) => (
                <Link
                  key={intent.id}
                  href={intent.href}
                  className="rounded-full border border-line bg-ivory px-4 py-2 text-xs font-medium text-ink hover:border-terracotta hover:text-terracotta transition-colors"
                >
                  {intent.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Find Your Kind of Kolkata */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
              Curated entry points
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-ink">
              Find your kind of Kolkata
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ink-muted">
            Forget generic checklists. Choose the rhythm that brought you to Bengal.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Food lovers",
              subtitle: "Dish-first discovery from puchka lanes to slow-braised classics.",
              href: "/eat",
              image: "/images/kolkata-biryani.jpg",
              badge: "Food Guide",
            },
            {
              title: "History & culture lovers",
              subtitle: "Terracotta mansions, Tagore's courtyard, and living communities.",
              href: "/culture",
              image: "/images/north-kolkata.jpg",
              badge: "Living Heritage",
            },
            {
              title: "Explorers & photographers",
              subtitle: "Pre-dawn flower markets, quiet ghats, and self-guided walking trails.",
              href: "/map",
              image: "/images/howrah-ghat.jpg",
              badge: "Interactive Map",
            },
          ].map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group relative overflow-hidden rounded-2xl border border-line bg-ivory transition-transform hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-cream/92 px-3 py-1 text-[11px] font-semibold tracking-wide text-ink">
                  {card.badge}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-2xl font-semibold text-ink group-hover:text-terracotta transition-colors">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {card.subtitle}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta">
                  Start exploring <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. 48 Hours Feature (distinct Park Street evening photography) */}
      <section className="border-y border-line bg-parchment/60">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
              <Image
                src="/images/park-street-evening.jpg"
                alt="Park Street in Kolkata glowing warmly at dusk"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
                The perfect first visit
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight text-ink">
                48 hours in the City of Joy
              </h2>
              <p className="text-base leading-relaxed text-ink-muted">
                Dawn flowers under Howrah Bridge, coffee-house adda on College
                Street, golden light on Victoria Memorial, and Park Street after
                dusk — grouped geographically so you spend your time living, not
                sitting in traffic.
              </p>
              <div className="grid grid-cols-3 gap-4 border-y border-line py-4 text-center">
                <div>
                  <p className="font-serif text-2xl font-bold text-ink">2 Days</p>
                  <p className="text-xs text-ink-muted">Ideal pace</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-ink">8 Stops</p>
                  <p className="text-xs text-ink-muted">Clustered zones</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-ink">₹1.2–1.8k</p>
                  <p className="text-xs text-ink-muted">Est. / day*</p>
                </div>
              </div>
              <p className="text-[11px] text-ink-muted -mt-2">
                *Indian adult admissions + meals + local transit. Excludes accommodation.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/plan?duration=2d"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-ivory hover:bg-terracotta transition-colors"
                >
                  <Compass className="h-4 w-4" />
                  Build this 2-day plan
                </Link>
                <Link
                  href="/guide"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/25 bg-ivory px-6 py-3 text-sm font-semibold text-ink hover:border-ink transition-colors"
                >
                  First-timer essentials
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Taste the City (Dish-First Showcase) */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
              <Utensils className="h-3.5 w-3.5" />
              What to eat first
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-ink">
              Taste the city
            </h2>
          </div>
          <Link
            href="/eat"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta hover:underline"
          >
            Explore all dishes <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featuredDishes.map((dish) => (
            <Link
              key={dish.id}
              href={`/eat/${dish.slug}`}
              className="group overflow-hidden rounded-2xl border border-line bg-ivory transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-medium text-ivory">
                  {dish.priceRange}
                </span>
              </div>
              <div className="p-6 space-y-2">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-2xl font-semibold text-ink group-hover:text-terracotta transition-colors">
                    {dish.name}
                  </h3>
                  <span className="text-xs text-ink-muted">{dish.bengaliName}</span>
                </div>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {dish.shortDescription}
                </p>
                <div className="flex items-center gap-2 pt-2 text-[11px] font-medium">
                  <span className="rounded-full bg-parchment px-2.5 py-1 text-ink">
                    {dish.isVegetarian ? "Vegetarian" : "Veg alternative listed"}
                  </span>
                  <span className="rounded-full bg-parchment px-2.5 py-1 text-ink-muted">
                    Spice {dish.spiceLevel}/5
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. The Kolkata Map & Trails Spotlight */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-ink p-8 sm:p-12 text-ivory overflow-hidden relative">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tram">
                Interactive city guide
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
                The Kolkata Map &amp; Walking Trails
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-ivory/75">
                Explore landmarks, Metro hubs, food stops, and quiet corners on
                one map — then open any curated trail directly in Google Maps for
                turn-by-turn street directions.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {TRAILS.map((trail) => (
                  <Link
                    key={trail.id}
                    href={`/map?trail=${trail.slug}`}
                    className="rounded-full border border-ivory/25 bg-ivory/10 px-3.5 py-1.5 text-xs font-medium text-ivory hover:border-tram hover:text-tram transition-colors"
                  >
                    {trail.name}
                  </Link>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  href="/map"
                  className="inline-flex items-center gap-2 rounded-full bg-tram px-6 py-3 text-sm font-semibold text-ink hover:bg-ivory transition-colors"
                >
                  <Map className="h-4 w-4" />
                  Launch interactive map
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6 grid grid-cols-2 gap-3">
              {NEIGHBORHOODS.slice(0, 4).map((nb) => (
                <Link
                  key={nb.id}
                  href={`/explore?neighborhood=${nb.slug}`}
                  className="rounded-2xl border border-ivory/15 bg-ivory/5 p-4 hover:bg-ivory/10 transition-colors"
                >
                  <p className="text-[11px] uppercase tracking-wider text-tram">
                    {nb.zone}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-ivory">
                    {nb.name}
                  </h3>
                  <p className="mt-1 text-xs text-ivory/65 line-clamp-2">
                    {nb.tagline}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Stories & What's On */}
      <section className="border-t border-line bg-parchment/50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Stories */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
                    Essays &amp; field notes
                  </p>
                  <h2 className="mt-1 font-serif text-4xl font-semibold text-ink">
                    Stories from the streets
                  </h2>
                </div>
                <Link
                  href="/culture"
                  className="text-xs font-semibold text-terracotta hover:underline"
                >
                  All culture →
                </Link>
              </div>
              <div className="space-y-4">
                {STORIES.map((story) => (
                  <Link
                    key={story.id}
                    href={`/stories/${story.slug}`}
                    className="group flex flex-col sm:flex-row gap-4 rounded-2xl border border-line bg-ivory p-4 hover:border-terracotta/50 transition-colors"
                  >
                    <div className="relative h-28 sm:w-40 shrink-0 overflow-hidden rounded-xl">
                      <Image
                        src={story.image}
                        alt={story.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 160px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col justify-between">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-terracotta">
                          {story.series}
                        </p>
                        <h3 className="mt-1 font-serif text-xl font-semibold text-ink group-hover:text-terracotta transition-colors">
                          {story.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-ink-muted line-clamp-2">
                          {story.excerpt}
                        </p>
                      </div>
                      <p className="mt-2 text-[11px] text-ink-muted">
                        By {story.author} · {story.readTime}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* What's On */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-end justify-between">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-sage">
                    <Calendar className="h-3.5 w-3.5" />
                    Kolkata Now
                  </p>
                  <h2 className="mt-1 font-serif text-4xl font-semibold text-ink">
                    What&apos;s On
                  </h2>
                </div>
                <Link
                  href="/whats-on"
                  className="text-xs font-semibold text-sage hover:underline"
                >
                  Full calendar →
                </Link>
              </div>
              <div className="space-y-3">
                {featuredEvents.map((ev) => (
                  <Link
                    key={ev.id}
                    href={`/map?event=${ev.slug}`}
                    className="block rounded-2xl border border-line bg-ivory p-5 hover:border-sage transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider">
                      <span className="text-sage">{ev.category}</span>
                      <span className="text-ink-muted">{ev.dateLabel}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-ink">
                      {ev.title}
                    </h3>
                    <p className="mt-1 text-xs text-ink-muted">{ev.venue}</p>
                  </Link>
                ))}
              </div>

              {/* Durga Puja Special Card */}
              <Link
                href="/durga-puja"
                className="group relative block overflow-hidden rounded-2xl border border-line"
              >
                <div className="relative h-44">
                  <Image
                    src="/images/durga-puja.jpg"
                    alt="Illuminated Durga Puja pandal interior"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 text-ivory">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-tram">
                      Autumn in Kolkata
                    </p>
                    <h3 className="font-serif text-2xl font-semibold">
                      The Durga Puja Guide →
                    </h3>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Closing CTA */}
      <section className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
          Your Kolkata, your way
        </p>
        <h2 className="mt-3 font-serif text-5xl sm:text-6xl font-semibold tracking-tight text-ink">
          Ready to meet Kolkata?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
          Tell us how long you&apos;re staying, who you&apos;re with, and what you love
          to eat. We&apos;ll assemble a neighbourhood-smart itinerary you can
          print or save for your trip.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/plan"
            className="inline-flex items-center gap-2 rounded-full bg-terracotta px-8 py-3.5 text-sm font-semibold text-ivory hover:bg-terracotta-dark transition-colors"
          >
            Build my personalised trip
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/guide"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-ivory px-7 py-3.5 text-sm font-semibold text-ink hover:border-ink transition-colors"
          >
            Read first-timer essentials
          </Link>
        </div>
      </section>
    </div>
  );
}
