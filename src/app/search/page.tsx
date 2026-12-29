"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  BEYOND_DESTINATIONS,
  DISHES,
  EVENTS,
  EXPERIENCES,
  PLACES,
  STORIES,
  TRAILS,
} from "@/data/kolkata";

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  const results = useMemo(() => {
    const items = [
      ...PLACES.map((p) => ({
        type: "Place",
        title: p.name,
        subtitle: p.shortDescription,
        href: "/explore",
        haystack: `${p.name} ${p.category} ${p.shortDescription} ${p.intents.join(" ")}`.toLowerCase(),
      })),
      ...DISHES.map((d) => ({
        type: "Dish",
        title: d.name,
        subtitle: d.shortDescription,
        href: `/eat?dish=${d.slug}`,
        haystack: `${d.name} ${d.bengaliName} ${d.category} ${d.shortDescription} ${d.intents.join(" ")}`.toLowerCase(),
      })),
      ...TRAILS.map((t) => ({
        type: "Trail",
        title: t.name,
        subtitle: t.summary,
        href: `/map?trail=${t.slug}`,
        haystack: `${t.name} ${t.theme} ${t.summary}`.toLowerCase(),
      })),
      ...EXPERIENCES.map((ex) => ({
        type: "Experience",
        title: ex.title,
        subtitle: ex.summary,
        href: "/experiences",
        haystack: `${ex.title} ${ex.category} ${ex.summary}`.toLowerCase(),
      })),
      ...EVENTS.map((ev) => ({
        type: "Event",
        title: ev.title,
        subtitle: `${ev.dateLabel} · ${ev.venue}`,
        href: "/whats-on",
        haystack: `${ev.title} ${ev.category} ${ev.venue} ${ev.summary}`.toLowerCase(),
      })),
      ...BEYOND_DESTINATIONS.map((b) => ({
        type: "Beyond",
        title: b.name,
        subtitle: `${b.tripType} · ${b.theme}`,
        href: "/beyond",
        haystack: `${b.name} ${b.theme} ${b.summary}`.toLowerCase(),
      })),
      ...STORIES.map((s) => ({
        type: "Story",
        title: s.title,
        subtitle: s.excerpt,
        href: "/culture",
        haystack: `${s.title} ${s.series} ${s.excerpt}`.toLowerCase(),
      })),
    ];

    if (!q) return items.slice(0, 12);
    return items.filter((item) => item.haystack.includes(q));
  }, [q]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
          Intent &amp; entity search
        </p>
        <h1 className="font-serif text-5xl font-semibold text-ink">
          Search Kolkata
        </h1>
      </header>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try 'biryani', 'rainy', 'tagore', 'vegetarian', 'ghat'..."
          className="w-full rounded-full border border-line bg-ivory py-3.5 pl-11 pr-5 text-sm text-ink outline-none focus:border-terracotta"
        />
      </div>

      <div className="space-y-3">
        {results.map((item, idx) => (
          <Link
            key={`${item.type}-${idx}`}
            href={item.href}
            className="flex items-start justify-between gap-4 rounded-2xl border border-line bg-ivory p-4 hover:border-terracotta transition-colors"
          >
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-terracotta">
                {item.type}
              </span>
              <h2 className="font-serif text-xl font-semibold text-ink">
                {item.title}
              </h2>
              <p className="mt-1 text-xs text-ink-muted line-clamp-2">
                {item.subtitle}
              </p>
            </div>
            <span className="shrink-0 text-xs font-medium text-ink-muted">→</span>
          </Link>
        ))}
        {results.length === 0 && (
          <p className="text-sm text-ink-muted py-6 text-center">
            No matches for &ldquo;{query}&rdquo;. Try searching for a dish,
            neighbourhood, or mood like &ldquo;quiet&rdquo;.
          </p>
        )}
      </div>
    </div>
  );
}
