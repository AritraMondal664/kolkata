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
    throw new Error("DATABASE_URL is not set. Add your NeonDB connection string to .env.local.");
  }

  console.log("Seeding Kolkata Tourism Platform database...");

  for (const n of NEIGHBORHOODS) {
    await db.insert(neighborhoods).values(n).onConflictDoNothing();
  }

  for (const p of PLACES) {
    await db.insert(places).values(p).onConflictDoNothing();
  }

  for (const e of EATERIES) {
    await db.insert(eateries).values(e).onConflictDoNothing();
  }

  for (const d of DISHES) {
    const { spots, ...dishRow } = d;
    await db.insert(dishes).values(dishRow).onConflictDoNothing();
    for (let i = 0; i < spots.length; i++) {
      const s = spots[i];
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
    await db.insert(events).values(ev).onConflictDoNothing();
  }

  for (const b of BEYOND_DESTINATIONS) {
    await db.insert(beyondDestinations).values(b).onConflictDoNothing();
  }

  console.log("Seed complete.");
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
