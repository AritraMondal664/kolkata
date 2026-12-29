"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";
import { EVENTS, getNeighborhoodById } from "@/data/kolkata";

const TIMEFRAMES = [
  { id: "all", label: "All upcoming" },
  { id: "today", label: "Today" },
  { id: "tomorrow", label: "Tomorrow" },
  { id: "weekend", label: "This weekend" },
  { id: "month", label: "This month" },
];

export function WhatsOnClient() {
  const [timeframe, setTimeframe] = useState("all");

  const filtered =
    timeframe === "all"
      ? EVENTS
      : EVENTS.filter((ev) => ev.timeframe === timeframe);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {TIMEFRAMES.map((t) => (
          <button
            key={t.id}
            type="button"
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
              className="rounded-2xl border border-line bg-ivory p-6 space-y-3"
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
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-line/70 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-sage" />
                  {ev.dateLabel}
                </span>
                <Link
                  href="/map"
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
