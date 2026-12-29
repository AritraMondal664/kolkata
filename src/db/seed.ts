import "dotenv/config";
import { getDb } from "./index";
import {
  neighborhoods,
  places,
  dishes,
  eateries,
  dishSpots,
  trails,
  experiences,
  events,
  beyondDestinations,
} from "./schema";
import {
  NEIGHBORHOODS,
  PLACES,
  DISHES,
  EATERIES,
  TRAILS,
  EXPERIENCES,
  EVENTS,
  BEYOND_DESTINATIONS,
} from "../data/kolkata";

async function seed() {
  const db = getDb();
  if (!db) {
    throw new Error(
      "DATABASE_URL is not set. Add your NeonDB connection string to .env.local."
    );
  }

  console.log("Seeding Kolkata Tourism Platform database...");

  for (const n of NEIGHBORHOODS) {
    await db.insert(neighborhoods).values(n).onConflictDoNothing();
  }

  for (const p of PLACES) {
    await db
      .insert(places)
      .values({
        id: p.id,
        slug: p.slug,
        name: p.name,
        category: p.category,
        shortDescription: p.shortDescription,
        story: p.story,
        neighborhoodId: p.neighborhoodId,
        lat: p.lat,
        lng: p.lng,
        hours: p.hours,
        closedOn: p.closedOn,
        entryFee: p.entryFee,
        priceLevel: p.priceLevel,
        durationMinutes: p.durationMinutes,
        bestTime: p.bestTime,
        isIndoor: p.isIndoor,
        isFree: p.isFree,
        isHiddenGem: p.isHiddenGem,
        accessibility: p.accessibility,
        intents: p.intents,
        image: p.image,
        verified: p.verified,
      })
      .onConflictDoNothing();
  }

  for (const e of EATERIES) {
    await db
      .insert(eateries)
      .values({
        id: e.id,
        slug: e.slug,
        name: e.name,
        style: e.style,
        neighborhoodId: e.neighborhoodId,
        lat: e.lat,
        lng: e.lng,
        hours: e.hours,
        priceRange: e.priceRange,
        whyGo: e.whyGo,
        isVegetarianFriendly: e.isVegetarianFriendly,
        isHistoric: e.isHistoric,
        verified: e.verified,
      })
      .onConflictDoNothing();
  }

  for (const d of DISHES) {
    await db
      .insert(dishes)
      .values({
        id: d.id,
        slug: d.slug,
        name: d.name,
        bengaliName: d.bengaliName,
        category: d.category,
        shortDescription: d.shortDescription,
        culturalSignificance: d.culturalSignificance,
        tasteProfile: d.tasteProfile,
        spiceLevel: d.spiceLevel,
        howToOrder: d.howToOrder,
        priceRange: d.priceRange,
        avgPriceInr: d.avgPriceInr,
        isVegetarian: d.isVegetarian,
        vegAlternative: d.vegAlternative,
        hygieneNote: d.hygieneNote,
        allergens: d.allergens,
        intents: d.intents,
        image: d.image,
        verified: d.verified,
      })
      .onConflictDoNothing();
    for (let i = 0; i < d.spots.length; i++) {
      const s = d.spots[i];
      await db
        .insert(dishSpots)
        .values({
          dishId: d.id,
          eateryId: s.eateryId,
          priceInr: s.priceInr,
          orderTip: s.orderTip,
          rank: i + 1,
        })
        .onConflictDoNothing();
    }
  }

  for (const t of TRAILS) {
    await db.insert(trails).values(t).onConflictDoNothing();
  }

  for (const ex of EXPERIENCES) {
    await db.insert(experiences).values(ex).onConflictDoNothing();
  }

  for (const ev of EVENTS) {
    await db
      .insert(events)
      .values({
        id: ev.id,
        slug: ev.slug,
        title: ev.title,
        category: ev.category,
        timeframe: ev.timeframe,
        dateLabel: ev.dateLabel,
        venue: ev.venue,
        neighborhoodId: ev.neighborhoodId,
        priceLabel: ev.priceLabel,
        summary: ev.summary,
        lat: ev.lat,
        lng: ev.lng,
      })
      .onConflictDoNothing();
  }

  for (const b of BEYOND_DESTINATIONS) {
    await db
      .insert(beyondDestinations)
      .values({
        id: b.id,
        slug: b.slug,
        name: b.name,
        tripType: b.tripType,
        distanceLabel: b.distanceLabel,
        travelTime: b.travelTime,
        theme: b.theme,
        summary: b.summary,
        bestSeason: b.bestSeason,
        image: b.image,
      })
      .onConflictDoNothing();
  }

  console.log("Seed complete.");
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
