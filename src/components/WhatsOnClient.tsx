"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, Info, MapPin } from "lucide-react";
import { EVENTS, getNeighborhoodById } from "@/data/kolkata";

const TIMEFRAMES = [
  { id: "all", label: "All listings" },
  { id: "weekly", label: "Weekly programmes" },
  { id: "weekend", label: "Weekend highlights" },
  { id: "seasonal", label: "Seasonal" },
];

export function WhatsOnClient() {
  const [timeframe, setTimeframe] = useState("all");

  const filtered =
    timeframe === "all"
      ? EVENTS
      : EVENTS.filter((ev) => ev.timeframe === timeframe);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-tram/40 bg-tram/12 p-4 text-xs leading-relaxed text-ink">
        <strong>Editorial transparency:</strong> These listings represent
        typical recurring cultural rhythms across Kolkata rather than live
        confirmed ticketed events. Always confirm exact dates, films, and
        exhibition rosters directly with the venue before travelling.
      </div>

      <div className="flex flex-wrap gap-2">
        {TIMEFRAMES.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={timeframe === t.id}
            onClick={() => setTimeframe(t.id)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              timeframe === t.id
                ? "bg-sage text-ivory"
                : "border border-line bg-ivory text-ink hover:border-sage"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {filtered.map((ev) => {
          const nb = getNeighborhoodById(ev.neighborhoodId);
          return (
            <article
              key={ev.id}
              className="rounded-2xl border border-line bg-ivory p-6 space-y-3 flex flex-col"
            >
              <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider">
                <span className="text-sage">{ev.category}</span>
                <span className="text-terracotta">{ev.priceLabel}</span>
              </div>
              <h2 className="font-serif text-2xl font-semibold text-ink">
                {ev.title}
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted">
                {ev.summary}
              </p>
              <p className="inline-flex items-start gap-1.5 rounded-xl bg-parchment/60 px-3 py-2 text-[11px] text-ink-muted">
                <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-sage" />
                <span>{ev.verificationNote}</span>
              </p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-line/70 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-sage" />
                  {ev.dateLabel}
                </span>
                <Link
                  href={`/map?event=${ev.slug}`}
                  className="inline-flex items-center gap-1 font-medium text-ink hover:text-terracotta"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  {ev.venue} ({nb?.name})
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
