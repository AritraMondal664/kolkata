import type { Metadata } from "next";
import { CheckCircle2, Database, KeyRound, Cloud } from "lucide-react";
import {
  BEYOND_DESTINATIONS,
  DISHES,
  EATERIES,
  EVENTS,
  EXPERIENCES,
  NEIGHBORHOODS,
  PLACES,
  STORIES,
  TRAILS,
} from "@/data/kolkata";

export const metadata: Metadata = {
  title: "Editorial Status — kolkata.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  const hasDb = Boolean(process.env.DATABASE_URL);
  const hasClerk = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);
  const hasR2 = Boolean(process.env.R2_BUCKET_NAME);

  const counts = [
    { label: "Neighbourhoods", count: NEIGHBORHOODS.length, target: "10+" },
    { label: "Places (Explore)", count: PLACES.length, target: "50 (Phase 1)" },
    { label: "Dishes (Dish-first)", count: DISHES.length, target: "40+" },
    { label: "Eateries", count: EATERIES.length, target: "100 (Phase 1)" },
    { label: "Themed Trails", count: TRAILS.length, target: "6" },
    { label: "Experiences", count: EXPERIENCES.length, target: "20 partners" },
    { label: "What's On Listings", count: EVENTS.length, target: "Weekly refresh" },
    { label: "Stories", count: STORIES.length, target: "20+" },
    { label: "Beyond Kolkata", count: BEYOND_DESTINATIONS.length, target: "10" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
          Internal Overview (noindex — add auth guard before production editing)
        </p>
        <h1 className="font-serif text-5xl font-semibold text-ink">
          Editorial &amp; Infrastructure Status
        </h1>
        <p className="text-sm text-ink-muted">
          Track curated content coverage and environment connections. Public
          footer links to this route have been removed.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          {
            icon: Database,
            title: "NeonDB (Postgres + Drizzle)",
            connected: hasDb,
            hint: "Set DATABASE_URL in .env.local to enable live newsletter/waitlist storage.",
          },
          {
            icon: KeyRound,
            title: "Auth Provider",
            connected: hasClerk,
            hint: "Configure authentication middleware to restrict /admin before enabling CMS edits.",
          },
          {
            icon: Cloud,
            title: "Cloudflare R2 Media",
            connected: hasR2,
            hint: "Serving curated local JPG assets from /public/images/.",
          },
        ].map(({ icon: Icon, title, connected, hint }) => (
          <div
            key={title}
            className="rounded-2xl border border-line bg-ivory p-5 space-y-2"
          >
            <div className="flex items-center justify-between">
              <Icon className="h-5 w-5 text-terracotta" />
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  connected
                    ? "bg-sage/15 text-sage"
                    : "bg-parchment text-ink-muted"
                }`}
              >
                {connected ? "Connected" : "Static mode"}
              </span>
            </div>
            <h2 className="font-serif text-xl font-semibold text-ink">{title}</h2>
            <p className="text-xs text-ink-muted leading-relaxed">{hint}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-line bg-ivory overflow-hidden">
        <div className="border-b border-line px-6 py-4 flex items-center justify-between">
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Content Coverage
          </h2>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-sage">
            <CheckCircle2 className="h-4 w-4" /> Seed records active
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-parchment/60 text-xs uppercase tracking-wider text-ink-muted">
              <tr>
                <th className="px-6 py-3">Entity Table</th>
                <th className="px-6 py-3">Loaded Count</th>
                <th className="px-6 py-3">Target</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {counts.map((row) => (
                <tr key={row.label}>
                  <td className="px-6 py-3.5 font-medium text-ink">{row.label}</td>
                  <td className="px-6 py-3.5 font-serif text-xl font-semibold text-terracotta">
                    {row.count}
                  </td>
                  <td className="px-6 py-3.5 text-xs text-ink-muted">{row.target}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
