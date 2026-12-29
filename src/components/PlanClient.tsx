"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Bookmark,
  Check,
  Compass,
  Info,
  Leaf,
  MapPin,
  Trash2,
  Umbrella,
  Utensils,
} from "lucide-react";
import {
  DISHES,
  PLACES,
  PRACTICAL_GUIDE,
  getNeighborhoodById,
} from "@/data/kolkata";

type DurationOpt = "6h" | "1d" | "2d" | "3d" | "5d";
type GroupOpt = "Solo" | "Couple" | "Friends" | "Family";
type BudgetOpt = "Budget" | "Mid-range" | "Luxury";

interface GeneratedDay {
  dayLabel: string;
  items: {
    slot: string;
    title: string;
    kind: "Place" | "Dish";
    neighborhood: string;
    note: string;
    costInr: number;
  }[];
}

interface SavedPlan {
  id: string;
  title: string;
  duration: DurationOpt;
  group: GroupOpt;
  budget: BudgetOpt;
  createdAt: string;
  days: GeneratedDay[];
}

const INTEREST_OPTIONS = [
  "Food",
  "History & heritage",
  "Photography",
  "Art & culture",
  "Shopping",
  "Local life",
];

export function PlanClient({ initialDuration = "2d" }: { initialDuration?: string }) {
  const validDurations: DurationOpt[] = ["6h", "1d", "2d", "3d", "5d"];
  const startDur = validDurations.includes(initialDuration as DurationOpt)
    ? (initialDuration as DurationOpt)
    : "2d";

  const [tab, setTab] = useState<"builder" | "saved" | "practical">("builder");
  const [duration, setDuration] = useState<DurationOpt>(startDur);
  const [group, setGroup] = useState<GroupOpt>("Couple");
  const [budget, setBudget] = useState<BudgetOpt>("Mid-range");
  const [interests, setInterests] = useState<string[]>([
    "Food",
    "History & heritage",
  ]);
  const [vegOnly, setVegOnly] = useState(false);
  const [rainyDay, setRainyDay] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [savedPlans, setSavedPlans] = useState<SavedPlan[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("kolkata_saved_plans");
      if (raw) setSavedPlans(JSON.parse(raw));
    } catch {
      // ignore storage issues
    }
  }, []);

  function toggleInterest(item: string) {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  }

  // Deterministic grounded itinerary generator (100% free, zero hallucinations)
  const itinerary: GeneratedDay[] = useMemo(() => {
    const candidatePlaces = PLACES.filter((p) => {
      if (rainyDay && !p.isIndoor) return false;
      if (budget === "Budget" && p.priceLevel > 1) return false;
      return true;
    });

    const candidateDishes = DISHES.filter((d) => {
      if (vegOnly && !d.isVegetarian) return false;
      if (budget === "Budget" && d.avgPriceInr > 400) return false;
      return true;
    });

    const poolPlaces = candidatePlaces.length >= 2 ? candidatePlaces : PLACES;
    const poolDishes = candidateDishes.length >= 2 ? candidateDishes : DISHES;

    const numDays =
      duration === "6h" ? 1 : duration === "1d" ? 1 : duration === "2d" ? 2 : duration === "3d" ? 3 : 5;

    const days: GeneratedDay[] = [];
    for (let d = 0; d < numDays; d++) {
      const pMorning = poolPlaces[(d * 2) % poolPlaces.length];
      const pAfternoon = poolPlaces[(d * 2 + 1) % poolPlaces.length];
      const dishLunch = poolDishes[(d * 2) % poolDishes.length];
      const dishEvening = poolDishes[(d * 2 + 1) % poolDishes.length];

      const items: GeneratedDay["items"] = [
        {
          slot: duration === "6h" ? "Hour 1–2" : "Morning · 8:30 AM",
          title: pMorning.name,
          kind: "Place",
          neighborhood: getNeighborhoodById(pMorning.neighborhoodId)?.name || "Central",
          note: pMorning.shortDescription,
          costInr: pMorning.isFree ? 0 : budget === "Luxury" ? 500 : 100,
        },
        {
          slot: duration === "6h" ? "Hour 3" : "Lunch · 1:00 PM",
          title: dishLunch.name,
          kind: "Dish",
          neighborhood: "Recommended spot nearby",
          note: dishLunch.shortDescription,
          costInr:
            budget === "Luxury"
              ? Math.round(dishLunch.avgPriceInr * 1.8)
              : dishLunch.avgPriceInr,
        },
      ];

      if (duration !== "6h") {
        items.push({
          slot: "Afternoon · 4:00 PM",
          title: pAfternoon.name,
          kind: "Place",
          neighborhood: getNeighborhoodById(pAfternoon.neighborhoodId)?.name || "Central",
          note: pAfternoon.shortDescription,
          costInr: pAfternoon.isFree ? 0 : budget === "Luxury" ? 500 : 80,
        });
      }

      items.push({
        slot: duration === "6h" ? "Hour 4–6" : "Evening · 7:00 PM",
        title: dishEvening.name,
        kind: "Dish",
        neighborhood: "Classic evening stop",
        note: dishEvening.howToOrder,
        costInr:
          budget === "Luxury"
            ? Math.round(dishEvening.avgPriceInr * 1.6)
            : dishEvening.avgPriceInr,
      });

      days.push({
        dayLabel: duration === "6h" ? "6-Hour Express Loop" : `Day ${d + 1}`,
        items,
      });
    }

    return days;
  }, [duration, budget, vegOnly, rainyDay]);

  const totalEstInr = itinerary.reduce(
    (sum, day) => sum + day.items.reduce((s, i) => s + i.costInr, 0),
    0
  );

  function saveCurrentPlan() {
    const newPlan: SavedPlan = {
      id: `plan-${Date.now()}`,
      title: `${duration === "6h" ? "6 Hours" : duration.toUpperCase()} · ${group} · ${budget}`,
      duration,
      group,
      budget,
      createdAt: new Date().toLocaleDateString("en-IN"),
      days: itinerary,
    };
    const next = [newPlan, ...savedPlans];
    setSavedPlans(next);
    try {
      localStorage.setItem("kolkata_saved_plans", JSON.stringify(next));
    } catch {
      // ignore storage issues
    }
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2500);
  }

  function deletePlan(id: string) {
    const next = savedPlans.filter((p) => p.id !== id);
    setSavedPlans(next);
    try {
      localStorage.setItem("kolkata_saved_plans", JSON.stringify(next));
    } catch {
      // ignore storage issues
    }
  }

  return (
    <div className="space-y-8">
      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-line pb-4">
        {[
          { id: "builder", label: "Trip Builder", icon: Compass },
          { id: "saved", label: `Saved Plans (${savedPlans.length})`, icon: Bookmark },
          { id: "practical", label: "Practical Travel Centre", icon: Info },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id as typeof tab)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              tab === id
                ? "bg-ink text-ivory"
                : "bg-ivory border border-line text-ink hover:border-ink"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </button>
        ))}
      </div>

      {/* Builder Tab */}
      {tab === "builder" && (
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Controls */}
          <div className="lg:col-span-5 rounded-3xl border border-line bg-ivory p-6 space-y-6 h-fit">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">
                How long are you staying?
              </p>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: "6h", label: "6 hours" },
                    { id: "1d", label: "1 day" },
                    { id: "2d", label: "2 days" },
                    { id: "3d", label: "3 days" },
                    { id: "5d", label: "5 days" },
                  ] as const
                ).map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDuration(d.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      duration === d.id
                        ? "bg-terracotta text-ivory"
                        : "bg-parchment text-ink hover:bg-line"
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">
                Who are you travelling with?
              </p>
              <div className="flex flex-wrap gap-2">
                {(["Solo", "Couple", "Friends", "Family"] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGroup(g)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      group === g
                        ? "bg-ink text-ivory"
                        : "bg-parchment text-ink hover:bg-line"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">
                Budget style
              </p>
              <div className="flex flex-wrap gap-2">
                {(["Budget", "Mid-range", "Luxury"] as const).map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBudget(b)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      budget === b
                        ? "bg-ink text-ivory"
                        : "bg-parchment text-ink hover:bg-line"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">
                What interests you?
              </p>
              <div className="flex flex-wrap gap-2">
                {INTEREST_OPTIONS.map((item) => {
                  const on = interests.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleInterest(item)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                        on
                          ? "border-terracotta bg-terracotta/10 text-terracotta"
                          : "border-line bg-cream text-ink-muted"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-line pt-4">
              <button
                type="button"
                onClick={() => setVegOnly((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                  vegOnly
                    ? "border-sage bg-sage text-ivory"
                    : "border-line bg-cream text-ink"
                }`}
              >
                <Leaf className="h-3.5 w-3.5" /> Vegetarian
              </button>
              <button
                type="button"
                onClick={() => setRainyDay((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                  rainyDay
                    ? "border-sage bg-sage text-ivory"
                    : "border-line bg-cream text-ink"
                }`}
              >
                <Umbrella className="h-3.5 w-3.5" /> Rainy-day / Indoor
              </button>
            </div>

            <button
              type="button"
              onClick={saveCurrentPlan}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-ivory hover:bg-terracotta-dark transition-colors"
            >
              {justSaved ? (
                <>
                  <Check className="h-4 w-4" /> Saved to your device
                </>
              ) : (
                <>
                  <Bookmark className="h-4 w-4" /> Save this Kolkata plan
                </>
              )}
            </button>
            <p className="text-[11px] text-center text-ink-muted">
              Works anonymously offline. Sign in with Clerk later to sync across devices.
            </p>
          </div>

          {/* Generated Output */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-parchment/80 p-5 border border-line">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
                  Grounded deterministic route
                </p>
                <h2 className="font-serif text-3xl font-semibold text-ink">
                  Your {duration === "6h" ? "6-hour" : `${duration.replace("d", "-day")}`} Kolkata plan
                </h2>
              </div>
              <div className="text-right">
                <p className="text-xs text-ink-muted">Estimated total / person</p>
                <p className="font-serif text-2xl font-bold text-ink">
                  ₹{totalEstInr.toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            {itinerary.map((day) => (
              <div
                key={day.dayLabel}
                className="rounded-2xl border border-line bg-ivory p-6 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <h3 className="font-serif text-2xl font-semibold text-ink">
                    {day.dayLabel}
                  </h3>
                  <Link
                    href="/map"
                    className="text-xs font-semibold text-terracotta hover:underline"
                  >
                    View on map →
                  </Link>
                </div>

                <div className="space-y-4">
                  {day.items.map((item, i) => (
                    <div key={`${item.slot}-${i}`} className="flex gap-4">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-parchment text-terracotta">
                        {item.kind === "Dish" ? (
                          <Utensils className="h-4 w-4" />
                        ) : (
                          <MapPin className="h-4 w-4" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                            {item.slot} · {item.neighborhood}
                          </span>
                          <span className="text-xs font-medium text-ink">
                            {item.costInr === 0 ? "Free" : `~₹${item.costInr}`}
                          </span>
                        </div>
                        <h4 className="font-serif text-xl font-semibold text-ink">
                          {item.title}
                        </h4>
                        <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                          {item.note}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Saved Tab */}
      {tab === "saved" && (
        <div className="space-y-4">
          {savedPlans.length === 0 ? (
            <div className="rounded-2xl border border-line bg-ivory p-10 text-center space-y-3">
              <p className="font-serif text-2xl text-ink">No saved plans yet</p>
              <p className="text-sm text-ink-muted">
                Build an itinerary in the Trip Builder and click Save to keep it
                available offline.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {savedPlans.map((plan) => (
                <div
                  key={plan.id}
                  className="rounded-2xl border border-line bg-ivory p-5 space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-ink">
                        {plan.title}
                      </h3>
                      <p className="text-xs text-ink-muted">
                        Saved {plan.createdAt} · {plan.days.length} day(s)
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deletePlan(plan.id)}
                      className="text-ink-muted hover:text-terracotta"
                      aria-label="Delete saved plan"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <ul className="text-xs text-ink/80 space-y-1">
                    {plan.days.flatMap((d) =>
                      d.items.slice(0, 2).map((it, i) => (
                        <li key={`${d.dayLabel}-${i}`}>
                          • <strong>{it.title}</strong> ({it.slot})
                        </li>
                      ))
                    )}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Practical Travel Centre */}
      {tab === "practical" && (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PRACTICAL_GUIDE.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-line bg-ivory p-6 space-y-2"
            >
              <h3 className="font-serif text-2xl font-semibold text-ink">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-muted">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
