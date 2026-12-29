import Image from "next/image";
import Link from "next/link";
import { Clock, User } from "lucide-react";
import { EXPERIENCES, getNeighborhoodById } from "@/data/kolkata";

export default function ExperiencesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
      <header className="max-w-2xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
          Kolkata Experiences · Future Booking Core
        </p>
        <h1 className="font-serif text-5xl font-semibold tracking-tight text-ink">
          Experiences
        </h1>
        <p className="text-base leading-relaxed text-ink-muted">
          Small-group walks, artisan studio mornings, and food trails led by
          verified Kolkatans — historians, photographers, cooks, and writers.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {EXPERIENCES.map((ex) => {
          const nb = getNeighborhoodById(ex.neighborhoodId);
          return (
            <article
              key={ex.id}
              className="overflow-hidden rounded-2xl border border-line bg-ivory flex flex-col"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={ex.image}
                  alt={ex.title}
                  fill
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-cream/92 px-3 py-1 text-[11px] font-semibold text-ink">
                  {ex.category}
                </span>
                <span
                  className={`absolute right-4 top-4 rounded-full px-3 py-1 text-[11px] font-semibold ${
                    ex.status === "pilot"
                      ? "bg-sage text-ivory"
                      : "bg-ink/80 text-ivory"
                  }`}
                >
                  {ex.status === "pilot" ? "Pilot opening" : "Waitlist"}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6 space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-terracotta">
                  {nb?.name}
                </p>
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  {ex.title}
                </h2>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {ex.summary}
                </p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
                  <div className="flex items-center gap-4 text-xs text-ink-muted">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {ex.duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <User className="h-3.5 w-3.5" /> {ex.hostType}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-xl font-bold text-ink">
                      ₹{ex.priceInr.toLocaleString("en-IN")}
                    </span>
                    <Link
                      href="/plan"
                      className="rounded-full bg-ink px-4 py-1.5 text-xs font-semibold text-ivory hover:bg-terracotta transition-colors"
                    >
                      Register interest
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
