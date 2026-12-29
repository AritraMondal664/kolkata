import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Map, ShieldCheck } from "lucide-react";
import { PRACTICAL_GUIDE } from "@/data/kolkata";

export const metadata: Metadata = {
  title: "Travel Essentials — First-Timer's Guide to Kolkata",
  description:
    "Airport transfers, Kolkata Metro, taxis and ferries, cash/UPI reality, best season, temple etiquette, safety, and emergency numbers.",
};

export default function GuidePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
      <header className="max-w-2xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
          First-Timer Essentials
        </p>
        <h1 className="font-serif text-5xl font-semibold tracking-tight text-ink">
          Practical Kolkata Guide
        </h1>
        <p className="text-base leading-relaxed text-ink-muted">
          Everything a newcomer actually needs before stepping outside Netaji
          Subhas Chandra Bose Airport or Howrah Station — calm, honest, and free
          of guesswork.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PRACTICAL_GUIDE.map((item) => (
          <section
            key={item.title}
            className="rounded-2xl border border-line bg-ivory p-6 space-y-2.5"
          >
            <h2 className="font-serif text-2xl font-semibold text-ink">
              {item.title}
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted">
              {item.detail}
            </p>
          </section>
        ))}
      </div>

      {/* Closed-day cheat sheet */}
      <section className="rounded-3xl border border-tram/35 bg-tram/10 p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="h-5 w-5 text-terracotta shrink-0 mt-1" />
          <div className="space-y-2">
            <h2 className="font-serif text-3xl font-semibold text-ink">
              Quick closed-day cheat sheet
            </h2>
            <p className="text-sm leading-relaxed text-ink/90">
              Don&apos;t lose a morning to locked gates. Remember these before
              ordering a cab:
            </p>
            <ul className="grid gap-2 sm:grid-cols-2 text-sm text-ink/90 pt-1">
              <li>
                <strong>Mondays:</strong> Victoria Memorial galleries, Indian
                Museum, Jorasanko Thakurbari, Marble Palace.
              </li>
              <li>
                <strong>Thursdays:</strong> Marble Palace Mansion (advance WB
                Tourism permit also required).
              </li>
              <li>
                <strong>Sundays:</strong> Most College Street second-hand book
                stalls &amp; Allen Kitchen.
              </li>
              <li>
                <strong>Before 8 AM:</strong> Tiretta Bazar Chinese breakfast
                sells out fast; Mullick Ghat glows best before 7:30 AM.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/plan"
          className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-ivory hover:bg-terracotta-dark transition-colors"
        >
          <Compass className="h-4 w-4" /> Build my Kolkata plan
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/map"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-ivory px-6 py-3 text-sm font-semibold text-ink hover:border-ink transition-colors"
        >
          <Map className="h-4 w-4" /> Open The Kolkata Map
        </Link>
      </div>
    </div>
  );
}
