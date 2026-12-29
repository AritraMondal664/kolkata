import {
  pgTable,
  text,
  integer,
  doublePrecision,
  boolean,
  timestamp,
  jsonb,
  primaryKey,
} from "drizzle-orm/pg-core";

// ---------------------------------------------------------------------------
// 1. Neighborhoods — anchor entity linking places, food, trails, and stories
// ---------------------------------------------------------------------------
export const neighborhoods = pgTable("neighborhoods", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  tagline: text("tagline").notNull(),
  description: text("description").notNull(),
  zone: text("zone").notNull(), // "North" | "Central" | "South" | "East" | "Riverfront"
  lat: doublePrecision("lat").notNull(),
  lng: doublePrecision("lng").notNull(),
  bestTime: text("best_time").notNull(),
  metroStation: text("metro_station"),
  image: text("image").notNull(),
  verified: boolean("verified").notNull().default(true),
});

// ---------------------------------------------------------------------------
// 2. Places — Explore Kolkata (attractions, hidden gems, architecture, ghats…)
// ---------------------------------------------------------------------------
export const places = pgTable("places", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  shortDescription: text("short_description").notNull(),
  story: text("story").notNull(),
  neighborhoodId: text("neighborhood_id")
    .notNull()
    .references(() => neighborhoods.id),
  lat: doublePrecision("lat").notNull(),
  lng: doublePrecision("lng").notNull(),
  hours: text("hours").notNull(),
  closedOn: text("closed_on"),
  entryFee: text("entry_fee").notNull(),
  priceLevel: integer("price_level").notNull().default(0), // 0 = free, 1 = budget, 2 = mid, 3 = premium
  durationMinutes: integer("duration_minutes").notNull().default(60),
  bestTime: text("best_time").notNull(),
  isIndoor: boolean("is_indoor").notNull().default(false),
  isFree: boolean("is_free").notNull().default(false),
  isHiddenGem: boolean("is_hidden_gem").notNull().default(false),
  accessibility: text("accessibility").notNull(),
  intents: jsonb("intents").$type<string[]>().notNull().default([]),
  image: text("image").notNull(),
  verified: boolean("verified").notNull().default(true),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// ---------------------------------------------------------------------------
// 3. Dishes — Flagship Dish-First Discovery System
// ---------------------------------------------------------------------------
export const dishes = pgTable("dishes", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  bengaliName: text("bengali_name"),
  category: text("category").notNull(),
  shortDescription: text("short_description").notNull(),
  culturalSignificance: text("cultural_significance").notNull(),
  tasteProfile: text("taste_profile").notNull(),
  spiceLevel: integer("spice_level").notNull().default(2), // 1..5
  howToOrder: text("how_to_order").notNull(),
  priceRange: text("price_range").notNull(),
  avgPriceInr: integer("avg_price_inr").notNull(),
  isVegetarian: boolean("is_vegetarian").notNull().default(false),
  vegAlternative: text("veg_alternative"),
  hygieneNote: text("hygiene_note").notNull(),
  allergens: jsonb("allergens").$type<string[]>().notNull().default([]),
  intents: jsonb("intents").$type<string[]>().notNull().default([]),
  image: text("image").notNull(),
  verified: boolean("verified").notNull().default(true),
});

// ---------------------------------------------------------------------------
// 4. Eateries & Dish Spots (Many-to-Many with dish-specific notes)
// ---------------------------------------------------------------------------
export const eateries = pgTable("eateries", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  style: text("style").notNull(),
  neighborhoodId: text("neighborhood_id")
    .notNull()
    .references(() => neighborhoods.id),
  lat: doublePrecision("lat").notNull(),
  lng: doublePrecision("lng").notNull(),
  hours: text("hours").notNull(),
  priceRange: text("price_range").notNull(),
  whyGo: text("why_go").notNull(),
  isVegetarianFriendly: boolean("is_vegetarian_friendly").notNull().default(false),
  isHistoric: boolean("is_historic").notNull().default(false),
  verified: boolean("verified").notNull().default(true),
});

export const dishSpots = pgTable(
  "dish_spots",
  {
    dishId: text("dish_id")
      .notNull()
      .references(() => dishes.id, { onDelete: "cascade" }),
    eateryId: text("eatery_id")
      .notNull()
      .references(() => eateries.id, { onDelete: "cascade" }),
    priceInr: integer("price_inr").notNull(),
    orderTip: text("order_tip").notNull(),
    rank: integer("rank").notNull().default(1),
  },
  (t) => [primaryKey({ columns: [t.dishId, t.eateryId] })]
);

// ---------------------------------------------------------------------------
// 5. Themed Trails — The Kolkata Map signature routes
// ---------------------------------------------------------------------------
export const trails = pgTable("trails", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  theme: text("theme").notNull(),
  summary: text("summary").notNull(),
  duration: text("duration").notNull(),
  distanceKm: doublePrecision("distance_km").notNull(),
  color: text("color").notNull(),
  bestStartTime: text("best_start_time").notNull(),
  stops: jsonb("stops")
    .$type<{
      name: string;
      note: string;
      lat: number;
      lng: number;
      type: "heritage" | "food" | "photo" | "culture" | "ghat";
    }[]>()
    .notNull(),
  verified: boolean("verified").notNull().default(true),
});

// ---------------------------------------------------------------------------
// 6. Experiences — Future booking & commission core
// ---------------------------------------------------------------------------
export const experiences = pgTable("experiences", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  summary: text("summary").notNull(),
  duration: text("duration").notNull(),
  priceInr: integer("price_inr").notNull(),
  neighborhoodId: text("neighborhood_id")
    .notNull()
    .references(() => neighborhoods.id),
  hostType: text("host_type").notNull(),
  intents: jsonb("intents").$type<string[]>().notNull().default([]),
  image: text("image").notNull(),
  status: text("status").notNull().default("waitlist"), // "pilot" | "waitlist"
});

// ---------------------------------------------------------------------------
// 7. Events — What's On (repeat visits)
// ---------------------------------------------------------------------------
export const events = pgTable("events", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  timeframe: text("timeframe").notNull(), // "today" | "tomorrow" | "weekend" | "month"
  dateLabel: text("date_label").notNull(),
  venue: text("venue").notNull(),
  neighborhoodId: text("neighborhood_id")
    .notNull()
    .references(() => neighborhoods.id),
  priceLabel: text("price_label").notNull(),
  summary: text("summary").notNull(),
  lat: doublePrecision("lat").notNull(),
  lng: doublePrecision("lng").notNull(),
});

// ---------------------------------------------------------------------------
// 8. Beyond Kolkata — Day trips & weekend escapes
// ---------------------------------------------------------------------------
export const beyondDestinations = pgTable("beyond_destinations", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  tripType: text("trip_type").notNull(), // "half-day" | "full-day" | "weekend" | "extended"
  distanceLabel: text("distance_label").notNull(),
  travelTime: text("travel_time").notNull(),
  theme: text("theme").notNull(),
  summary: text("summary").notNull(),
  bestSeason: text("best_season").notNull(),
  image: text("image").notNull(),
});

// ---------------------------------------------------------------------------
// 9. Saved Plans & Newsletter (North Star Metric & Retention)
// ---------------------------------------------------------------------------
export const savedPlans = pgTable("saved_plans", {
  id: text("id").primaryKey(),
  clerkUserId: text("clerk_user_id"),
  title: text("title").notNull(),
  duration: text("duration").notNull(),
  groupType: text("group_type").notNull(),
  budget: text("budget").notNull(),
  interests: jsonb("interests").$type<string[]>().notNull(),
  stopsJson: jsonb("stops_json").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  source: text("source").notNull().default("homepage"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
