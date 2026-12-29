"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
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

export function SearchClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);

  function updateQuery(val: string) {
    setQuery(val);
    const params = new URLSearchParams();
    if (val.trim()) params.set("q", val);
    router.replace(params.toString() ? `/search?${params.toString()}` : "/search", {
      scroll: false,
    });
  }

  const q = query.trim().toLowerCase();

  const results = useMemo(() => {
    const items = [
      ...PLACES.map((p) => ({
        type: "Place",
        title: p.name,
        subtitle: p.shortDescription,
        href: `/places/${p.slug}`,
        haystack: `${p.name} ${p.category} ${p.shortDescription} ${p.intents.join(" ")}`.toLowerCase(),
      })),
      ...DISHES.map((d) => ({
        type: "Dish",
        title: d.name,
        subtitle: d.shortDescription,
        href: `/eat/${d.slug}`,
        haystack: `${d.name} ${d.bengaliName} ${d.category} ${d.shortDescription} ${d.intents.join(" ")}`.toLowerCase(),
      })),
      ...TRAILS.map((t) => ({
        type: "Trail",
        title: t.name,
        subtitle: t.summary,
        href: `/map?trail=${t.slug}`,
        haystack: `${t.name} ${t.theme} ${t.summary}`.toLowerCase(),
      })),
      ...STORIES.map((s) => ({
        type: "Story",
        title: s.title,
        subtitle: s.excerpt,
        href: `/stories/${s.slug}`,
        haystack: `${s.title} ${s.series} ${s.excerpt}`.toLowerCase(),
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
        href: `/map?event=${ev.slug}`,
        haystack: `${ev.title} ${ev.category} ${ev.venue} ${ev.summary}`.toLowerCase(),
      })),
      ...BEYOND_DESTINATIONS.map((b) => ({
        type: "Beyond",
        title: b.name,
        subtitle: `${b.tripType} · ${b.theme}`,
        href: `/beyond/${b.slug}`,
        haystack: `${b.name} ${b.theme} ${b.summary}`.toLowerCase(),
      })),
    ];

    if (!q) return items.slice(0, 12);
    return items.filter((item) => item.haystack.includes(q));
  }, [q]);

  return (
    <div className="space-y-6">
      <div className="relative">
        <label htmlFor="site-search" className="sr-only">
          Search places, dishes, trails, or moods
        </label>
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
        <input
          id="site-search"
          type="search"
          value={query}
          onChange={(e) => updateQuery(e.target.value)}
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
