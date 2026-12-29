"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  AlertCircle,
  Bookmark,
  Calendar,
  Check,
  Compass,
  ExternalLink,
  Info,
  Leaf,
  MapPin,
  Printer,
  Trash2,
  Umbrella,
  Utensils,
} from "lucide-react";
import {
  DISHES,
  PLACES,
  PRACTICAL_GUIDE,
  getEateryById,
  getNeighborhoodById,
  type Dish,
  type Place,
} from "@/data/kolkata";

type DurationOpt = "6h" | "1d" | "2d" | "3d" | "5d";
type GroupOpt = "Solo" | "Couple" | "Friends" | "Family";
type BudgetOpt = "Budget" | "Mid-range" | "Luxury";

interface GeneratedItem {
  slot: string;
  timeRange: string;
  title: string;
  kind: "Place" | "Meal" | "Snack";
  href: string;
  mapHref: string;
  directionsUrl: string;
  neighborhood: string;
  note: string;
  transferNote?: string;
  warning?: string | null;
  costCategory: "admission" | "food";
  costInr: number;
}

interface GeneratedDay {
  dayLabel: string;
  weekdayLabel: string;
  zoneFocus: string;
  transportEstInr: number;
  items: GeneratedItem[];
}

interface SavedPlan {
  id: string;
  title: string;
  duration: DurationOpt;
  group: GroupOpt;
  budget: BudgetOpt;
  createdAt: string;
  totalPerPersonInr: number;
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

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function formatMinutes(total: number): string {
  const h24 = Math.floor(total / 60) % 24;
  const m = total % 60;
  const suffix = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

function getInitialSavedPlans(): SavedPlan[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem("kolkata_saved_plans");
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SavedPlan[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function scorePlace(place: Place, interests: string[], group: GroupOpt): number {
  let score = 0;
  if (group === "Solo" && place.intents.includes("solo")) score += 3;
  if (group === "Couple" && place.intents.includes("romantic")) score += 4;
  if (group === "Friends" && (place.category === "Market & shopping" || place.category === "Photography spot")) score += 2;
  if (group === "Family" && (place.isIndoor || place.category === "Must-see" || place.category === "Museum & gallery")) score += 3;

  if (interests.includes("History & heritage") && ["Architecture", "Museum & gallery", "Religious landmark", "Must-see"].includes(place.category)) score += 3;
  if (interests.includes("Photography") && (place.category === "Photography spot" || place.category === "Hidden gem" || place.slug === "victoria-memorial")) score += 3;
  if (interests.includes("Art & culture") && (place.slug === "kumartuli-potters-quarter" || place.slug === "jorasanko-thakurbari" || place.category === "Museum & gallery")) score += 3;
  if (interests.includes("Shopping") && place.category === "Market & shopping") score += 4;
  if (interests.includes("Local life") && place.intents.includes("authentic")) score += 3;
  return score;
}

function scoreDish(dish: Dish, interests: string[], group: GroupOpt): number {
  let score = 0;
  if (interests.includes("Food")) score += 3;
  if (interests.includes("Local life") && dish.intents.includes("authentic")) score += 2;
  if (group === "Couple" && dish.intents.includes("romantic")) score += 3;
  if (group === "Solo" && dish.intents.includes("solo")) score += 2;
  if (group === "Family" && dish.spiceLevel <= 2) score += 2;
  if (group === "Friends" && (dish.category === "Street food" || dish.category === "Biryani & Mughlai")) score += 2;
  return score;
}

function distanceKmApprox(aLat: number, aLng: number, bLat: number, bLng: number) {
  const dx = (aLng - bLng) * 102;
  const dy = (aLat - bLat) * 111;
  return Math.sqrt(dx * dx + dy * dy);
}

function clampFeasibleStart(place: Place, preferredStartMin: number): number | null {
  const latestByClose = place.closeMinute - place.durationMinutes;
  const latestAllowed = place.lastEntryMinute
    ? Math.min(latestByClose, place.lastEntryMinute)
    : latestByClose;
  const start = Math.max(place.openMinute, preferredStartMin);
  if (start > latestAllowed) return null;
  return start;
}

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
  const [startDate, setStartDate] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [rainyDay, setRainyDay] = useState(false);
  const [skipMondays, setSkipMondays] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [savedPlans, setSavedPlans] = useState<SavedPlan[]>(getInitialSavedPlans);

  function toggleInterest(item: string) {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  }

  // Date-aware, opening-hour-feasible, meal-accurate, neighbourhood-clustered itinerary generator
  const itinerary: GeneratedDay[] = useMemo(() => {
    const baseDate = startDate ? new Date(`${startDate}T09:00:00`) : null;
    const baseWeekday = baseDate && !Number.isNaN(baseDate.getTime()) ? baseDate.getDay() : 2; // Default Tuesday

    const mainDishes = DISHES.filter((d) => {
      if (d.mealType !== "main") return false;
      if (vegOnly && !d.isVegetarian) return false;
      return true;
    }).sort((a, b) => scoreDish(b, interests, group) - scoreDish(a, interests, group));

    const snackDishes = DISHES.filter((d) => {
      if (d.mealType !== "snack" && d.mealType !== "dessert" && d.mealType !== "drink") {
        return false;
      }
      if (vegOnly && !d.isVegetarian) return false;
      return true;
    }).sort((a, b) => scoreDish(b, interests, group) - scoreDish(a, interests, group));

    const fallbackMains = mainDishes.length > 0 ? mainDishes : DISHES.filter((d) => d.mealType === "main");
    const fallbackSnacks = snackDishes.length > 0 ? snackDishes : DISHES.filter((d) => d.isVegetarian);

    const numDays =
      duration === "6h" ? 1 : duration === "1d" ? 1 : duration === "2d" ? 2 : duration === "3d" ? 3 : 5;

    const usedPlaceIds = new Set<string>();
    const usedMainIds = new Set<string>();
    const usedSnackIds = new Set<string>();

    const pickPlaceForSlot = (
      weekday: number,
      preferredStart: number,
      anchor?: Place
    ): { place: Place; startMin: number } => {
      const openCandidates = PLACES.filter((p) => {
        if (rainyDay && !p.isIndoor) return false;
        if (skipMondays && p.closedDays.includes(1)) return false;
        if (p.closedDays.includes(weekday)) return false;
        if (budget === "Budget" && p.priceLevel > 1) return false;
        return clampFeasibleStart(p, preferredStart) !== null;
      }).sort((a, b) => scorePlace(b, interests, group) - scorePlace(a, interests, group));

      const pool =
        openCandidates.length > 0
          ? openCandidates
          : PLACES.filter((p) => !p.closedDays.includes(weekday) && clampFeasibleStart(p, preferredStart) !== null);
      const finalPool = pool.length > 0 ? pool : PLACES;

      const remaining = finalPool.filter((p) => !usedPlaceIds.has(p.id));
      const source = remaining.length > 0 ? remaining : finalPool;

      let chosen: Place;
      if (!anchor) {
        chosen = source[0];
      } else {
        chosen = [...source].sort(
          (a, b) =>
            distanceKmApprox(anchor.lat, anchor.lng, a.lat, a.lng) -
            distanceKmApprox(anchor.lat, anchor.lng, b.lat, b.lng)
        )[0];
      }

      usedPlaceIds.add(chosen.id);
      const feasibleStart = clampFeasibleStart(chosen, preferredStart) ?? chosen.openMinute;
      return { place: chosen, startMin: feasibleStart };
    };

    const pickDishFromPool = (pool: Dish[], used: Set<string>, anchor: Place): Dish => {
      const remaining = pool.filter((d) => !used.has(d.id));
      const source = remaining.length > 0 ? remaining : pool;
      const chosen = [...source].sort((a, b) => {
        const spotA = getEateryById(a.spots[0]?.eateryId || "");
        const spotB = getEateryById(b.spots[0]?.eateryId || "");
        const dA = spotA ? distanceKmApprox(anchor.lat, anchor.lng, spotA.lat, spotA.lng) : 99;
        const dB = spotB ? distanceKmApprox(anchor.lat, anchor.lng, spotB.lat, spotB.lng) : 99;
        return dA - dB;
      })[0];
      used.add(chosen.id);
      return chosen;
    };

    const days: GeneratedDay[] = [];
    for (let d = 0; d < numDays; d++) {
      const weekday = (baseWeekday + d) % 7;
      const weekdayLabel = startDate
        ? WEEKDAYS[weekday]
        : `Sample ${WEEKDAYS[weekday]} schedule`;

      // Morning slot respects actual opening time (e.g. Victoria galleries = 10:00 AM, Indian Museum = 10:00 AM)
      const morningPick = pickPlaceForSlot(weekday, 540);
      const pMorning = morningPick.place;
      const morningStart = morningPick.startMin;
      const morningEnd = morningStart + pMorning.durationMinutes;
      const morningNb = getNeighborhoodById(pMorning.neighborhoodId);

      // Proper main lunch dish
      const lunchDish = pickDishFromPool(fallbackMains, usedMainIds, pMorning);
      const lunchEatery = getEateryById(lunchDish.spots[0]?.eateryId || "");
      const lunchStart = Math.max(780, morningEnd + 30); // At least 1:00 PM or 30m after morning
      const lunchDist = lunchEatery
        ? distanceKmApprox(pMorning.lat, pMorning.lng, lunchEatery.lat, lunchEatery.lng)
        : 2;

      const items: GeneratedItem[] = [
        {
          slot: duration === "6h" ? "Stop 1" : "Morning",
          timeRange: `${formatMinutes(morningStart)} – ${formatMinutes(morningEnd)}`,
          title: pMorning.name,
          kind: "Place",
          href: `/places/${pMorning.slug}`,
          mapHref: `/map?focus=${pMorning.slug}`,
          directionsUrl: pMorning.googleMapsUrl,
          neighborhood: morningNb?.name || "Central Kolkata",
          note: pMorning.shortDescription,
          warning: pMorning.closedOn ? `Closed: ${pMorning.closedOn}` : null,
          costCategory: "admission",
          costInr: pMorning.feeInrIndianAdult,
        },
        {
          slot: "Lunch (Main Meal)",
          timeRange: `${formatMinutes(lunchStart)} – ${formatMinutes(lunchStart + 60)}`,
          title: lunchEatery ? `${lunchDish.name} at ${lunchEatery.name}` : lunchDish.name,
          kind: "Meal",
          href: `/eat/${lunchDish.slug}`,
          mapHref: lunchEatery ? `/map?eatery=${lunchEatery.slug}` : "/map",
          directionsUrl:
            lunchEatery?.googleMapsUrl ||
            `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${lunchDish.name}, Kolkata`
            )}`,
          neighborhood:
            (lunchEatery && getNeighborhoodById(lunchEatery.neighborhoodId)?.name) ||
            "Kolkata",
          note: lunchDish.spots[0]?.orderTip || lunchDish.shortDescription,
          transferNote: `~${Math.max(5, Math.round(lunchDist * 6))} min cab/Metro (~${lunchDist.toFixed(1)} km)`,
          costCategory: "food",
          costInr:
            budget === "Luxury"
              ? Math.round(lunchDish.avgPriceInr * 1.4)
              : lunchDish.avgPriceInr,
        },
      ];

      let lastAnchor: Place = pMorning;
      let totalKm = lunchDist;

      if (duration !== "6h") {
        // Afternoon slot starts after lunch (2:30 PM+) and MUST finish before closing & last ticket
        const afternoonPick = pickPlaceForSlot(weekday, Math.max(870, lunchStart + 90), pMorning);
        const pAfternoon = afternoonPick.place;
        const aftStart = afternoonPick.startMin;
        const aftEnd = aftStart + pAfternoon.durationMinutes;
        const aftDist = lunchEatery
          ? distanceKmApprox(lunchEatery.lat, lunchEatery.lng, pAfternoon.lat, pAfternoon.lng)
          : distanceKmApprox(pMorning.lat, pMorning.lng, pAfternoon.lat, pAfternoon.lng);
        totalKm += aftDist;
        lastAnchor = pAfternoon;

        items.push({
          slot: "Afternoon",
          timeRange: `${formatMinutes(aftStart)} – ${formatMinutes(aftEnd)}`,
          title: pAfternoon.name,
          kind: "Place",
          href: `/places/${pAfternoon.slug}`,
          mapHref: `/map?focus=${pAfternoon.slug}`,
          directionsUrl: pAfternoon.googleMapsUrl,
          neighborhood: getNeighborhoodById(pAfternoon.neighborhoodId)?.name || "Central Kolkata",
          note: pAfternoon.shortDescription,
          transferNote: `~${Math.max(5, Math.round(aftDist * 6))} min cab/Metro (~${aftDist.toFixed(1)} km)`,
          warning: pAfternoon.lastEntryMinute
            ? `Last ticket: ${formatMinutes(pAfternoon.lastEntryMinute)}`
            : pAfternoon.closedOn
            ? `Closed: ${pAfternoon.closedOn}`
            : null,
          costCategory: "admission",
          costInr: pAfternoon.feeInrIndianAdult,
        });

        // Optional Chai / Snack break (snacks stay snacks — never replacing meals!)
        const snackDish = pickDishFromPool(fallbackSnacks, usedSnackIds, pAfternoon);
        const snackEatery = getEateryById(snackDish.spots[0]?.eateryId || "");
        items.push({
          slot: "Evening Chai / Snack",
          timeRange: "5:45 PM – 6:30 PM",
          title: snackEatery ? `${snackDish.name} at ${snackEatery.name}` : snackDish.name,
          kind: "Snack",
          href: `/eat/${snackDish.slug}`,
          mapHref: snackEatery ? `/map?eatery=${snackEatery.slug}` : "/map",
          directionsUrl:
            snackEatery?.googleMapsUrl ||
            `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${snackDish.name}, Kolkata`
            )}`,
          neighborhood:
            (snackEatery && getNeighborhoodById(snackEatery.neighborhoodId)?.name) ||
            "Kolkata",
          note: snackDish.howToOrder,
          costCategory: "food",
          costInr: snackDish.avgPriceInr,
        });
      }

      // Proper main dinner dish
      const dinnerDish = pickDishFromPool(fallbackMains, usedMainIds, lastAnchor);
      const dinnerEatery = getEateryById(dinnerDish.spots[0]?.eateryId || "");
      const dinnerDist = dinnerEatery
        ? distanceKmApprox(lastAnchor.lat, lastAnchor.lng, dinnerEatery.lat, dinnerEatery.lng)
        : 2;
      totalKm += dinnerDist;

      items.push({
        slot: duration === "6h" ? "Evening Meal" : "Dinner (Main Meal)",
        timeRange: "7:45 PM – 9:00 PM",
        title: dinnerEatery ? `${dinnerDish.name} at ${dinnerEatery.name}` : dinnerDish.name,
        kind: "Meal",
        href: `/eat/${dinnerDish.slug}`,
        mapHref: dinnerEatery ? `/map?eatery=${dinnerEatery.slug}` : "/map",
        directionsUrl:
          dinnerEatery?.googleMapsUrl ||
          `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            `${dinnerDish.name}, Kolkata`
          )}`,
        neighborhood:
          (dinnerEatery && getNeighborhoodById(dinnerEatery.neighborhoodId)?.name) ||
          "Kolkata",
        note: dinnerDish.spots[0]?.orderTip || dinnerDish.shortDescription,
        transferNote: `~${Math.max(8, Math.round(dinnerDist * 6))} min cab/Metro (~${dinnerDist.toFixed(1)} km)`,
        costCategory: "food",
        costInr:
          budget === "Luxury"
            ? Math.round(dinnerDish.avgPriceInr * 1.4)
            : dinnerDish.avgPriceInr,
      });

      const transportBase = budget === "Budget" ? 120 : budget === "Mid-range" ? 300 : 650;
      const transportEstInr = Math.round(transportBase + totalKm * (budget === "Budget" ? 8 : 18));

      days.push({
        dayLabel: duration === "6h" ? "6-Hour Express Loop" : `Day ${d + 1}`,
        weekdayLabel,
        zoneFocus: morningNb?.name || "Central Kolkata",
        transportEstInr,
        items,
      });
    }

    return days;
  }, [duration, group, budget, interests, startDate, vegOnly, rainyDay, skipMondays]);

  // Transparent itemized budget (single source of truth)
  const budgetBreakdown = useMemo(() => {
    let admissions = 0;
    let meals = 0;
    let transport = 0;
    for (const day of itinerary) {
      transport += day.transportEstInr;
      for (const item of day.items) {
        if (item.costCategory === "admission") admissions += item.costInr;
        else meals += item.costInr;
      }
    }
    const total = admissions + meals + transport;
    const perDay = Math.round(total / itinerary.length);
    return { admissions, meals, transport, total, perDay };
  }, [itinerary]);

  function saveCurrentPlan() {
    const newPlan: SavedPlan = {
      id: `plan-${Date.now()}`,
      title: `${duration === "6h" ? "6 Hours" : duration.toUpperCase()} · ${group} · ${budget}`,
      duration,
      group,
      budget,
      createdAt: new Date().toLocaleDateString("en-IN"),
      totalPerPersonInr: budgetBreakdown.total,
      days: itinerary,
    };
    const next = [newPlan, ...savedPlans];
    setSavedPlans(next);
    try {
      window.localStorage.setItem("kolkata_saved_plans", JSON.stringify(next));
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
      window.localStorage.setItem("kolkata_saved_plans", JSON.stringify(next));
    } catch {
      // ignore storage issues
    }
  }

  return (
    <div className="space-y-8">
      {/* Tabs */}
      <div className="no-print flex flex-wrap gap-2 border-b border-line pb-4">
        {[
          { id: "builder", label: "Trip Builder", icon: Compass },
          { id: "saved", label: `Saved Plans (${savedPlans.length})`, icon: Bookmark },
          { id: "practical", label: "Essential Tips", icon: Info },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            aria-pressed={tab === id}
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
          <div className="no-print lg:col-span-5 rounded-3xl border border-line bg-ivory p-6 space-y-5 h-fit">
            <div>
              <label htmlFor="plan-start-date" className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">
                <Calendar className="h-3.5 w-3.5" /> Start date (checks weekday closures)
              </label>
              <input
                id="plan-start-date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-xl border border-line bg-cream px-3.5 py-2 text-xs font-medium text-ink outline-none focus:border-terracotta"
              />
            </div>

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
                    aria-pressed={duration === d.id}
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
                    aria-pressed={group === g}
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
                    aria-pressed={budget === b}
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
                      aria-pressed={on}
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
                aria-pressed={vegOnly}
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
                aria-pressed={rainyDay}
                onClick={() => setRainyDay((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                  rainyDay
                    ? "border-sage bg-sage text-ivory"
                    : "border-line bg-cream text-ink"
                }`}
              >
                <Umbrella className="h-3.5 w-3.5" /> Rainy-day / Indoor
              </button>
              <button
                type="button"
                aria-pressed={skipMondays}
                onClick={() => setSkipMondays((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                  skipMondays
                    ? "border-terracotta bg-terracotta text-ivory"
                    : "border-line bg-cream text-ink"
                }`}
              >
                <AlertCircle className="h-3.5 w-3.5" /> Skip Monday closures
              </button>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={saveCurrentPlan}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-ivory hover:bg-terracotta-dark transition-colors"
              >
                {justSaved ? (
                  <>
                    <Check className="h-4 w-4" /> Saved
                  </>
                ) : (
                  <>
                    <Bookmark className="h-4 w-4" /> Save plan
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-line bg-cream px-4 py-3 text-xs font-semibold text-ink hover:border-ink transition-colors"
                title="Print or save as PDF"
              >
                <Printer className="h-4 w-4" /> PDF
              </button>
            </div>
            <p className="text-[11px] text-center text-ink-muted">
              Saved locally in this browser. Print/PDF creates a reliable copy with no signal needed.
            </p>
          </div>

          {/* Generated Output */}
          <div className="lg:col-span-7 space-y-6">
            {/* Transparent itemized budget header */}
            <div className="rounded-2xl bg-parchment/80 p-5 border border-line space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
                    {startDate ? "Date-checked schedule" : "Standard Tue–Sat assumption"} · {group}
                  </p>
                  <h2 className="font-serif text-3xl font-semibold text-ink">
                    Your {duration === "6h" ? "6-hour" : `${duration.replace("d", "-day")}`} Kolkata plan
                  </h2>
                </div>
                <div className="text-right">
                  <p className="text-xs text-ink-muted">Est. total / person</p>
                  <p className="font-serif text-2xl font-bold text-ink">
                    ₹{budgetBreakdown.total.toLocaleString("en-IN")}
                  </p>
                  <p className="text-[11px] text-ink-muted">
                    ~₹{budgetBreakdown.perDay.toLocaleString("en-IN")} / day
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-line pt-3 text-xs">
                <div className="rounded-xl bg-ivory px-3 py-2">
                  <span className="text-ink-muted block">Admissions (Indian adult)</span>
                  <strong className="text-ink">₹{budgetBreakdown.admissions.toLocaleString("en-IN")}</strong>
                </div>
                <div className="rounded-xl bg-ivory px-3 py-2">
                  <span className="text-ink-muted block">Meals &amp; snacks</span>
                  <strong className="text-ink">₹{budgetBreakdown.meals.toLocaleString("en-IN")}</strong>
                </div>
                <div className="rounded-xl bg-ivory px-3 py-2">
                  <span className="text-ink-muted block">Local cabs / Metro</span>
                  <strong className="text-ink">₹{budgetBreakdown.transport.toLocaleString("en-IN")}</strong>
                </div>
              </div>
              <p className="text-[11px] text-ink-muted">
                Excludes accommodation, intercity travel, foreign-national ticket differentials, and shopping. Confirm holiday closures before travelling.
              </p>
            </div>

            {itinerary.map((day) => (
              <div
                key={day.dayLabel}
                className="rounded-2xl border border-line bg-ivory p-6 space-y-4 break-inside-avoid"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-ink">
                      {day.dayLabel}{" "}
                      <span className="text-base font-normal text-ink-muted">
                        · {day.weekdayLabel}
                      </span>
                    </h3>
                    <p className="text-[11px] text-ink-muted">
                      Anchored around {day.zoneFocus} · Est. local transit ₹{day.transportEstInr}
                    </p>
                  </div>
                  <Link
                    href={day.items[0]?.mapHref || "/map"}
                    className="no-print text-xs font-semibold text-terracotta hover:underline"
                  >
                    Open start pin →
                  </Link>
                </div>

                <div className="space-y-4">
                  {day.items.map((item, i) => (
                    <div key={`${item.slot}-${i}`} className="flex gap-4">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-parchment text-terracotta">
                        {item.kind === "Place" ? (
                          <MapPin className="h-4 w-4" />
                        ) : (
                          <Utensils className="h-4 w-4" />
                        )}
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                            {item.timeRange} · {item.slot} · {item.neighborhood}
                          </span>
                          <span className="text-xs font-medium text-ink">
                            {item.costInr === 0 ? "Free" : `~₹${item.costInr}`}
                          </span>
                        </div>
                        <h4 className="font-serif text-xl font-semibold text-ink">
                          <Link href={item.href} className="hover:text-terracotta transition-colors">
                            {item.title}
                          </Link>
                        </h4>
                        <p className="text-xs leading-relaxed text-ink-muted">
                          {item.note}
                        </p>
                        {item.transferNote && (
                          <p className="text-[11px] text-[#1D4E89]">
                            Transit from previous stop: {item.transferNote}
                          </p>
                        )}
                        {item.warning && (
                          <p className="text-[11px] font-medium text-terracotta">
                            ⚠ {item.warning}
                          </p>
                        )}
                        <div className="no-print flex items-center gap-3 pt-1 text-[11px]">
                          <Link href={item.mapHref} className="font-medium text-ink hover:text-terracotta">
                            View pin
                          </Link>
                          <a
                            href={item.directionsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-ink-muted hover:text-ink"
                          >
                            Google Maps <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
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
                Build an itinerary in the Trip Builder and click Save to keep it in this browser.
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
                        Saved {plan.createdAt} · Est. ₹{plan.totalPerPersonInr.toLocaleString("en-IN")} / person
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
                          • <strong>{it.title}</strong> ({it.timeRange})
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
        <div className="space-y-4">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PRACTICAL_GUIDE.slice(0, 6).map((item) => (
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
          <div className="text-center pt-2">
            <Link
              href="/guide"
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-ivory hover:bg-terracotta transition-colors"
            >
              Read full Travel Essentials guide →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
