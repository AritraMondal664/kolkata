import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { STORIES } from "@/data/kolkata";

export const metadata: Metadata = {
  title: "Culture & Stories — kolkata.",
  description:
    "Essays, field notes, communities, and useful Bengali phrases to understand Kolkata beyond the guidebook checklist.",
};

const PHRASES = [
  { bengali: "Nomoshkar", meaning: "Respectful hello / goodbye" },
  { bengali: "Bhalo achen?", meaning: "How are you?" },
  { bengali: "Khub bhalo", meaning: "Very good / delicious" },
  { bengali: "Ekta cha din", meaning: "One cup of tea, please" },
  { bengali: "Kom jhaal", meaning: "Less spicy (essential at puchka stalls!)" },
  { bengali: "Dhonyobad", meaning: "Thank you" },
];

const COMMUNITIES = [
  { name: "Bengali", note: "Literature, music, adda, and seasonal feasts." },
  { name: "Chinese (Hakka)", note: "India's oldest Chinatown — dawn breakfasts & Chinese New Year." },
  { name: "Armenian", note: "17th-century merchants, churches, and quiet courtyards." },
  { name: "Jewish (Baghdadi)", note: "Heritage synagogues and historic bakery legacies." },
  { name: "Anglo-Indian", note: "Park Street Christmas traditions, bakeries, and jazz." },
  { name: "Parsi & Marwari", note: "Fire temples, philanthropy, and commercial heritage." },
];

export default function CulturePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
      <header className="max-w-2xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
          Essays &amp; Field Notes
        </p>
        <h1 className="font-serif text-5xl font-semibold tracking-tight text-ink">
          Culture &amp; Stories
        </h1>
        <p className="text-base leading-relaxed text-ink-muted">
          Written with local historians, community voices, and photographers —
          because Kolkata is not a museum frozen in amber, it is a living
          conversation.
        </p>
      </header>

      {/* Stories */}
      <section className="grid gap-6 md:grid-cols-3">
        {STORIES.map((story) => (
          <Link
            key={story.id}
            href={`/stories/${story.slug}`}
            className="group overflow-hidden rounded-2xl border border-line bg-ivory flex flex-col hover:border-terracotta/60 transition-colors"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={story.image}
                alt={story.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6 flex flex-col flex-1 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-terracotta">
                {story.series}
              </p>
              <h2 className="font-serif text-2xl font-semibold text-ink group-hover:text-terracotta transition-colors">
                {story.title}
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted">
                {story.excerpt}
              </p>
              <div className="mt-auto pt-4 flex items-center justify-between text-xs text-ink-muted border-t border-line/70">
                <span>
                  {story.author} · {story.readTime}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-terracotta">
                  Read <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </section>

      {/* Communities */}
      <section className="space-y-6">
        <h2 className="font-serif text-4xl font-semibold text-ink">
          Many Kolkatas, one city
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COMMUNITIES.map((c) => (
            <div
              key={c.name}
              className="rounded-2xl border border-line bg-ivory p-5"
            >
              <h3 className="font-serif text-2xl font-semibold text-ink">
                {c.name}
              </h3>
              <p className="mt-1.5 text-sm text-ink-muted">{c.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Useful Bengali Phrases */}
      <section className="rounded-3xl bg-parchment/80 border border-line p-8 sm:p-10 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
              Pocket Language
            </p>
            <h2 className="font-serif text-4xl font-semibold text-ink">
              Useful Bengali phrases
            </h2>
          </div>
          <Link
            href="/eat"
            className="text-xs font-semibold text-terracotta hover:underline"
          >
            Try them on our food guide →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PHRASES.map((p) => (
            <div
              key={p.bengali}
              className="rounded-xl border border-line bg-ivory p-4"
            >
              <p className="font-serif text-xl font-semibold text-ink">
                {p.bengali}
              </p>
              <p className="text-xs text-ink-muted mt-0.5">{p.meaning}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
