import type { Metadata } from "next";
import { EatClient } from "@/components/EatClient";

export const metadata: Metadata = {
  title: "Eat & Drink — kolkata.",
  description:
    "Dish-first food guide to Kolkata: biryani, puchka, mishti doi, kosha mangsho, Old Chinatown breakfast, and trusted spots near the Metro.",
};

export default async function EatPage({
  searchParams,
}: {
  searchParams: Promise<{ intent?: string; dish?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="mb-10 max-w-2xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
          Dish-First Food Guide
        </p>
        <h1 className="font-serif text-5xl font-semibold tracking-tight text-ink">
          Eat &amp; Drink
        </h1>
        <p className="text-base leading-relaxed text-ink-muted">
          Star ratings rarely explain what to order. We tell you what each dish
          means, how to order it like a local, what to pay, and the trusted
          kitchens to visit first.
        </p>
      </header>

      <EatClient initialIntent={params.intent} initialDish={params.dish} />
    </div>
  );
}
