import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  PLACES,
  STORIES,
  getNeighborhoodById,
  getStoryBySlug,
} from "@/data/kolkata";

export function generateStaticParams() {
  return STORIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  if (!story) return { title: "Story not found — kolkata." };
  return {
    title: `${story.title} — kolkata.`,
    description: story.excerpt,
    openGraph: {
      title: story.title,
      description: story.excerpt,
      images: [story.image],
    },
  };
}

export default async function StoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  if (!story) notFound();

  const nb = getNeighborhoodById(story.neighborhoodId);
  const relatedPlaces = PLACES.filter(
    (p) => p.neighborhoodId === story.neighborhoodId
  ).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: story.title,
    description: story.excerpt,
    author: { "@type": "Person", name: story.author },
    image: story.image,
  };

  return (
    <article className="bg-cream">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <Link
          href="/culture"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-terracotta transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Culture &amp; Stories
        </Link>

        <header className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            {story.series} · {story.readTime}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight tracking-tight text-ink">
            {story.title}
          </h1>
          <p className="text-lg leading-relaxed text-ink-muted">
            {story.excerpt}
          </p>
          <p className="text-xs text-ink-muted border-t border-line pt-4">
            By <strong className="text-ink">{story.author}</strong> · {story.role}
            {nb ? ` · Set in ${nb.name}` : ""}
          </p>
        </header>

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-line">
          <Image
            src={story.image}
            alt={story.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </div>

        <div className="space-y-5 text-base sm:text-lg leading-[1.8] text-ink/90">
          {story.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <blockquote className="rounded-2xl border-l-4 border-terracotta bg-parchment/75 p-6 space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-terracotta">
            Takeaway for your visit
          </p>
          <p className="font-serif text-2xl italic text-ink">{story.takeaway}</p>
        </blockquote>

        {relatedPlaces.length > 0 && (
          <section className="border-t border-line pt-8 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-ink">
              Walk this story in {nb?.name}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {relatedPlaces.map((p) => (
                <Link
                  key={p.id}
                  href={`/places/${p.slug}`}
                  className="rounded-2xl border border-line bg-ivory p-4 hover:border-terracotta transition-colors flex items-center justify-between gap-3"
                >
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-ink">
                      {p.name}
                    </h3>
                    <p className="text-xs text-ink-muted">{p.bestTime}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-terracotta" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
