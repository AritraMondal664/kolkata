export interface Neighborhood {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  zone: "North" | "Central" | "South" | "East" | "Riverfront";
  lat: number;
  lng: number;
  bestTime: string;
  metroStation: string | null;
  image: string;
  verified: boolean;
}

export interface PricingTier {
  label: string;
  amount: string;
  note?: string;
}

export interface Place {
  id: string;
  slug: string;
  name: string;
  category:
    | "Must-see"
    | "Hidden gem"
    | "Architecture"
    | "Museum & gallery"
    | "Park & waterfront"
    | "Market & shopping"
    | "Religious landmark"
    | "Photography spot"
    | "Free to see";
  shortDescription: string;
  story: string;
  neighborhoodId: string;
  address: string;
  nearestMetro: string;
  googleMapsUrl: string;
  lat: number;
  lng: number;
  hours: string;
  openMinute: number; // minutes since midnight (e.g., 600 = 10:00 AM)
  closeMinute: number; // minutes since midnight (e.g., 1080 = 6:00 PM)
  lastEntryMinute?: number;
  closedDays: number[]; // 0 = Sun, 1 = Mon, ..., 6 = Sat
  closedOn: string | null;
  entryFee: string;
  feeInrIndianAdult: number;
  pricingTiers: PricingTier[];
  priceLevel: 0 | 1 | 2 | 3;
  durationMinutes: number;
  bestTime: string;
  isIndoor: boolean;
  isFree: boolean;
  isHiddenGem: boolean;
  accessibility: string;
  tips: string[];
  intents: string[];
  image: string;
  verified: boolean;
  verificationStatus: "official-source" | "editorial-estimate";
  sourceName: string;
  sourceUrl?: string;
  lastVerified: string;
}

export interface Eatery {
  id: string;
  slug: string;
  name: string;
  style: string;
  neighborhoodId: string;
  address: string;
  nearestMetro: string;
  googleMapsUrl: string;
  lat: number;
  lng: number;
  hours: string;
  priceRange: string;
  whyGo: string;
  isVegetarianFriendly: boolean;
  isHistoric: boolean;
  verified: boolean;
}

export interface DishSpotRef {
  eateryId: string;
  priceInr: number;
  orderTip: string;
}

export interface Dish {
  id: string;
  slug: string;
  name: string;
  bengaliName: string;
  category:
    | "Bengali classic"
    | "Street food"
    | "Biryani & Mughlai"
    | "Sweets & desserts"
    | "Historic café"
    | "Community cuisine";
  mealType: "main" | "breakfast" | "snack" | "dessert" | "drink";
  shortDescription: string;
  culturalSignificance: string;
  tasteProfile: string;
  spiceLevel: 1 | 2 | 3 | 4 | 5;
  howToOrder: string;
  priceRange: string;
  avgPriceInr: number;
  isVegetarian: boolean;
  vegAlternative: string | null;
  hygieneNote: string;
  allergens: string[];
  intents: string[];
  image: string;
  verified: boolean;
  spots: DishSpotRef[];
}

export interface TrailStop {
  name: string;
  note: string;
  lat: number;
  lng: number;
  type: "heritage" | "food" | "photo" | "culture" | "ghat";
}

export interface Trail {
  id: string;
  slug: string;
  name: string;
  theme: string;
  summary: string;
  duration: string;
  distanceKm: number;
  color: string;
  bestStartTime: string;
  stops: TrailStop[];
  verified: boolean;
}

export interface MetroStation {
  name: string;
  line: "Blue" | "Green";
  lat: number;
  lng: number;
  note: string;
}

export interface Experience {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  duration: string;
  priceInr: number;
  neighborhoodId: string;
  hostType: string;
  intents: string[];
  image: string;
  status: "pilot" | "waitlist";
}

export interface CityEvent {
  id: string;
  slug: string;
  title: string;
  category:
    | "Music & concerts"
    | "Art exhibitions"
    | "Theatre & cinema"
    | "Food festivals"
    | "Cultural festivals"
    | "Workshops";
  timeframe: "weekly" | "weekend" | "seasonal" | "month";
  dateLabel: string;
  venue: string;
  address: string;
  organizer: string;
  sourceUrl?: string;
  verificationStatus: "sample_guide" | "confirmed";
  lastVerified: string;
  neighborhoodId: string;
  priceLabel: string;
  summary: string;
  lat: number;
  lng: number;
  verificationNote: string;
}

export interface BeyondDestination {
  id: string;
  slug: string;
  name: string;
  tripType: "half-day" | "full-day" | "weekend" | "extended";
  distanceLabel: string;
  travelTime: string;
  theme: string;
  summary: string;
  howToReach: string;
  departureHub: string;
  returnGuidance: string;
  highlights: string[];
  alternativeNote: string;
  bestSeason: string;
  image: string;
}

export interface Story {
  id: string;
  slug: string;
  series: string;
  title: string;
  excerpt: string;
  readTime: string;
  author: string;
  role: string;
  neighborhoodId: string;
  image: string;
  body: string[];
  takeaway: string;
}

export interface IntentPill {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  href: string;
}

function mapsSearchUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${query}, Kolkata`
  )}`;
}

export const INTENTS: IntentPill[] = [
  {
    id: "6-hours",
    label: "I have only six hours",
    shortLabel: "6 hours in town",
    description: "Tight, geographically sensible loops from central or airport hubs.",
    href: "/plan?duration=6h",
  },
  {
    id: "authentic",
    label: "I want authentic Kolkata",
    shortLabel: "Authentic local",
    description: "Pice hotels, morning adda, courtyards, and lived-in lanes.",
    href: "/explore?intent=authentic",
  },
  {
    id: "rainy",
    label: "It is raining",
    shortLabel: "Rainy day",
    description: "Museums, historic cafés, book arcades, and indoor architecture.",
    href: "/explore?intent=rainy",
  },
  {
    id: "budget-500",
    label: "I have ₹500",
    shortLabel: "Under ₹500",
    description: "Legendary street food, free ghats, trams, and pocket-friendly classics.",
    href: "/eat?intent=budget-500",
  },
  {
    id: "vegetarian",
    label: "I am vegetarian",
    shortLabel: "Vegetarian",
    description: "Zero-compromise Bengali vegetarian plates, sweets, and street snacks.",
    href: "/eat?intent=vegetarian",
  },
  {
    id: "quiet",
    label: "I hate crowds",
    shortLabel: "Quieter spots",
    description: "Early-morning lanes, shaded cemeteries, and calm riverside corners.",
    href: "/explore?intent=quiet",
  },
  {
    id: "solo",
    label: "I am travelling alone",
    shortLabel: "Solo-friendly",
    description: "Safe, lively cafés, walkable trails, and welcoming group walks.",
    href: "/explore?intent=solo",
  },
  {
    id: "romantic",
    label: "I want romantic places",
    shortLabel: "Couple spots",
    description: "Sunset ferry rides, Park Street evenings, and heritage courtyards.",
    href: "/explore?intent=romantic",
  },
];

export const NEIGHBORHOODS: Neighborhood[] = [
  {
    id: "nb-north",
    slug: "north-kolkata",
    name: "North Kolkata",
    tagline: "Faded mansions, morning bells & old-world lanes",
    description:
      "The original Bengali core of Calcutta — a slow labyrinth of terracotta courtyards, wood-louvered balconies, sweet shops older than nations, and potter guilds along the Hooghly.",
    zone: "North",
    lat: 22.5958,
    lng: 88.3639,
    bestTime: "6:30 AM – 10:30 AM",
    metroStation: "Shobhabazar Sutanuti / Girish Park (Blue Line)",
    image: "/images/north-kolkata.jpg",
    verified: true,
  },
  {
    id: "nb-college-st",
    slug: "college-street",
    name: "College Street",
    tagline: "Asia's largest second-hand book market & intellectual adda",
    description:
      "Known locally as Boi Para. Students, retired professors, poets, and browsers spill from tiny wooden bookstalls into the vaulted hall of Indian Coffee House.",
    zone: "Central",
    lat: 22.5762,
    lng: 88.3634,
    bestTime: "10:30 AM – 5:30 PM",
    metroStation: "Mahatma Gandhi Road / Central (Blue Line)",
    image: "/images/college-street-adda.jpg",
    verified: true,
  },
  {
    id: "nb-park-st",
    slug: "park-street",
    name: "Park Street & Maidan",
    tagline: "Grand boulevards, brass-rail bars & evening nostalgia",
    description:
      "Where colonial Calcutta dressed up for jazz, bakeries, and dinner. Framed by the vast green lung of the Maidan and Victoria Memorial's white marble dome.",
    zone: "Central",
    lat: 22.5527,
    lng: 88.3526,
    bestTime: "4:00 PM – 10:00 PM",
    metroStation: "Park Street / Maidan (Blue Line)",
    image: "/images/park-street-evening.jpg",
    verified: true,
  },
  {
    id: "nb-tiretta",
    slug: "tiretta-bazar",
    name: "Bowbazar & Tiretta Bazar",
    tagline: "Dawn Chinese breakfasts & multi-faith heritage",
    description:
      "Old Chinatown wakes before sunrise with steaming momos, sui mai, and fish-ball soup, surrounded by Armenian churches, synagogues, and Parsi fire temples.",
    zone: "Central",
    lat: 22.5729,
    lng: 88.3547,
    bestTime: "6:00 AM – 9:30 AM",
    metroStation: "Central / Chandni Chowk (Blue Line)",
    image: "/images/chinatown-breakfast.jpg",
    verified: true,
  },
  {
    id: "nb-riverfront",
    slug: "riverfront-ghats",
    name: "Hooghly Riverfront",
    tagline: "Flower markets, stone ghats & iron bridge silhouettes",
    description:
      "From the pre-dawn riot of marigold garlands at Mullick Ghat to quiet sunset ferries drifting below Howrah Bridge, the river sets Kolkata's daily rhythm.",
    zone: "Riverfront",
    lat: 22.5839,
    lng: 88.3471,
    bestTime: "5:45 AM – 7:30 AM or 5:00 PM – 6:45 PM",
    metroStation: "Howrah / Mahakaran (Green Line)",
    image: "/images/howrah-ghat.jpg",
    verified: true,
  },
  {
    id: "nb-ballygunge",
    slug: "ballygunge-south",
    name: "Ballygunge & Southern Ave",
    tagline: "Tree-lined bungalows, refined Bengali kitchens & evening puchka",
    description:
      "Leafy residential South Kolkata — home to century-old dining rooms, artisan boutiques, Rabindra Sarobar's lakeside walkers, and Kolkata's most celebrated evening puchka lanes.",
    zone: "South",
    lat: 22.5215,
    lng: 88.3612,
    bestTime: "12:30 PM – 3:00 PM or 5:00 PM – 9:00 PM",
    metroStation: "Rabindra Sarobar / Kalighat (Blue Line)",
    image: "/images/kosha-mangsho-luchi.jpg",
    verified: true,
  },
  {
    id: "nb-bhawanipore",
    slug: "bhawanipore-park-circus",
    name: "Bhawanipore & Park Circus",
    tagline: "Heritage sweet shops, biryani handis & vibrant neighbourhood pride",
    description:
      "Where old Bengali and Mughlai culinary institutions sit minutes apart — from 1885 mishti counters in Bhawanipore to bustling biryani houses around Park Circus.",
    zone: "South",
    lat: 22.5365,
    lng: 88.3568,
    bestTime: "11:00 AM – 2:30 PM or 6:30 PM – 10:00 PM",
    metroStation: "Netaji Bhavan / Rabindra Sadan (Blue Line)",
    image: "/images/mishti-doi-sandesh.jpg",
    verified: true,
  },
];

export const METRO_STATIONS: MetroStation[] = [
  { name: "Shobhabazar Sutanuti Metro", line: "Blue", lat: 22.5964, lng: 88.3652, note: "Best stop for Kumartuli & Mitra Cafe" },
  { name: "Girish Park Metro", line: "Blue", lat: 22.5872, lng: 88.3627, note: "5 min walk to Jorasanko & Marble Palace" },
  { name: "Mahatma Gandhi Road Metro", line: "Blue", lat: 22.5795, lng: 88.3607, note: "Walk east to College Street book stalls" },
  { name: "Central Metro", line: "Blue", lat: 22.5726, lng: 88.3592, note: "Best stop for Tiretta Bazar dawn breakfast" },
  { name: "Park Street Metro", line: "Blue", lat: 22.5553, lng: 88.3514, note: "Hub for Peter Cat, Indian Museum & Maidan" },
  { name: "Maidan Metro", line: "Blue", lat: 22.5494, lng: 88.3489, note: "10 min walk across Maidan to Victoria Memorial" },
  { name: "Netaji Bhavan Metro", line: "Blue", lat: 22.5335, lng: 88.3458, note: "Steps from Balaram Mullick Sweets" },
  { name: "Rabindra Sarobar Metro", line: "Blue", lat: 22.5074, lng: 88.3458, note: "Closest Metro to Southern Ave & puchkas" },
  { name: "Mahakaran Metro", line: "Green", lat: 22.5718, lng: 88.3497, note: "Near BBD Bagh & St. John's Church" },
  { name: "Howrah Metro", line: "Green", lat: 22.5839, lng: 88.3426, note: "Crosses under the Hooghly River from Esplanade" },
];

export const PLACES: Place[] = [
  {
    id: "pl-victoria",
    slug: "victoria-memorial",
    name: "Victoria Memorial Hall",
    category: "Must-see",
    shortDescription:
      "Makrana marble monument reflecting in tranquil pools at the edge of the Maidan.",
    story:
      "Conceived as a grand imperial tribute in 1906, today its galleries hold rare miniature paintings, early Calcutta maps, and stories of the city's transformation. Go at dawn for morning walkers in the gardens or late afternoon when the dome turns warm ivory.",
    neighborhoodId: "nb-park-st",
    address: "Victoria Memorial Hall, 1 Queens Way, Maidan, Kolkata 700071",
    nearestMetro: "Maidan Metro (Blue Line) — 10 min walk",
    googleMapsUrl: mapsSearchUrl("Victoria Memorial Hall, Queens Way"),
    lat: 22.5448,
    lng: 88.3426,
    hours: "Galleries: 10:00 AM – 6:00 PM (Tue–Sun) · Gardens: 6:00 AM – 6:00 PM (daily)",
    openMinute: 600,
    closeMinute: 1080,
    lastEntryMinute: 1050,
    closedDays: [1],
    closedOn: "Mondays & national holidays (galleries only; gardens stay open daily)",
    entryFee: "Galleries: ₹50 Indian / ₹100 SAARC / ₹500 Foreign · Garden only: ₹30",
    feeInrIndianAdult: 50,
    pricingTiers: [
      { label: "Indian Adult (Galleries + Gardens)", amount: "₹50" },
      { label: "SAARC Nationals (Galleries + Gardens)", amount: "₹100" },
      { label: "Other Foreign Nationals (Galleries + Gardens)", amount: "₹500" },
      { label: "Garden Only (Daily Ticket)", amount: "₹30", note: "Open daily including Mondays, 6 AM – 6 PM" },
      { label: "Light & Sound Show", amount: "₹100", note: "Evening schedule varies by season" },
      { label: "School students in uniform / UDID card", amount: "Free" },
    ],
    priceLevel: 1,
    durationMinutes: 90,
    bestTime: "4:00 PM – 5:45 PM (or 6:30 AM for gardens only)",
    isIndoor: true,
    isFree: false,
    isHiddenGem: false,
    accessibility: "Flat garden paths and ramps at North Gate; elevator to upper galleries.",
    tips: [
      "Note the difference: gardens open at 6:00 AM (₹30 daily), while museum galleries open at 10:00 AM (₹50 includes gardens).",
      "Large backpacks and tripods are checked at the cloakroom outside.",
      "Stay outside by the western pond around 5:15 PM for the best reflection light.",
    ],
    intents: ["6-hours", "rainy", "solo", "romantic"],
    image: "/images/victoria-memorial.jpg",
    verified: true,
    verificationStatus: "official-source",
    sourceName: "Victoria Memorial Hall Visitor Info",
    sourceUrl: "https://victoriamemorial-cal.org",
    lastVerified: "2026-12-30",
  },
  {
    id: "pl-howrah-ghat",
    slug: "mullick-ghat-and-howrah-bridge",
    name: "Mullick Ghat & Howrah Bridge",
    category: "Photography spot",
    shortDescription:
      "Asia's largest wholesale flower market spilling directly beneath the iconic steel cantilever.",
    story:
      "Before the city fully wakes, thousands of woven baskets of saffron marigolds, jasmine, and lotus stems arrive by boat and train. Walk ten minutes down to the river steps for quiet ferries and unmistakable bridge frames.",
    neighborhoodId: "nb-riverfront",
    address: "Strand Road, beneath Howrah Bridge eastern approach, Kolkata 700001",
    nearestMetro: "Howrah / Mahakaran Metro (Green Line) — 12 min walk",
    googleMapsUrl: mapsSearchUrl("Mullick Ghat Flower Market"),
    lat: 22.5831,
    lng: 88.3477,
    hours: "4:30 AM – 8:00 PM",
    openMinute: 270,
    closeMinute: 1200,
    closedDays: [],
    closedOn: null,
    entryFee: "Free",
    feeInrIndianAdult: 0,
    pricingTiers: [{ label: "All visitors", amount: "Free" }],
    priceLevel: 0,
    durationMinutes: 60,
    bestTime: "6:00 AM – 7:30 AM",
    isIndoor: false,
    isFree: true,
    isHiddenGem: false,
    accessibility: "Uneven stone steps and crowded lanes; wear sturdy closed shoes.",
    tips: [
      "Wear washable closed shoes — petals and river water make the stairs slippery.",
      "Keep phones and bags zipped and tucked in front during peak morning rush.",
      "Politely ask vendors before taking close-up portraits; most welcome a quick smile.",
    ],
    intents: ["6-hours", "authentic", "budget-500", "solo"],
    image: "/images/howrah-ghat.jpg",
    verified: true,
    verificationStatus: "editorial-estimate",
    sourceName: "Public market area (unrestricted hours)",
    lastVerified: "2026-12-30",
  },
  {
    id: "pl-kumartuli",
    slug: "kumartuli-potters-quarter",
    name: "Kumartuli Potters' Quarter",
    category: "Hidden gem",
    shortDescription:
      "Generational artisans sculpting clay idols of Durga and Kali inside narrow terracotta lanes.",
    story:
      "Step gently past straw skeletons, bamboo armatures, and drying river-clay faces. While peak drama arrives in August–September before Durga Puja, artisans work quietly year-round on idols shipped across the globe.",
    neighborhoodId: "nb-north",
    address: "Kumartuli Street, Shobhabazar, North Kolkata 700005",
    nearestMetro: "Shobhabazar Sutanuti Metro (Blue Line) — 8 min walk",
    googleMapsUrl: mapsSearchUrl("Kumartuli Potters Quarter"),
    lat: 22.6004,
    lng: 88.3612,
    hours: "7:00 AM – 7:00 PM",
    openMinute: 420,
    closeMinute: 1140,
    closedDays: [],
    closedOn: null,
    entryFee: "Free (ask before close-up portraits; small fee during peak Puja)",
    feeInrIndianAdult: 0,
    pricingTiers: [
      { label: "Lane entry (year-round)", amount: "Free" },
      { label: "Peak pre-Puja camera pass (seasonal)", amount: "₹20–₹50 (approx.)" },
    ],
    priceLevel: 0,
    durationMinutes: 75,
    bestTime: "8:00 AM – 10:30 AM",
    isIndoor: false,
    isFree: true,
    isHiddenGem: true,
    accessibility: "Narrow lanes with occasional drainage grates; best explored on foot.",
    tips: [
      "Stay to the sides of the lane so artisans can carry wet bamboo frames past.",
      "Mid-August to early October is peak sculpting season — arrive before 9 AM.",
      "Walk 5 minutes west to Kumartuli Ghat afterward for a quiet river breeze.",
    ],
    intents: ["authentic", "budget-500", "quiet", "solo"],
    image: "/images/kumartuli-potters.jpg",
    verified: true,
    verificationStatus: "editorial-estimate",
    sourceName: "Public artisan neighbourhood",
    lastVerified: "2026-12-30",
  },
  {
    id: "pl-jorasanko",
    slug: "jorasanko-thakurbari",
    name: "Jorasanko Thakurbari",
    category: "Museum & gallery",
    shortDescription:
      "The ancestral red-brick courtyard mansion of Rabindranath Tagore and the Bengal Renaissance.",
    story:
      "Stand in the quiet ochre courtyard where Asia's first Nobel laureate was born, wrote poems, and staged experimental plays. The preserved rooms feel hushed, unhurried, and deeply personal compared to grand colonial halls.",
    neighborhoodId: "nb-north",
    address: "6/4 Dwarkanath Tagore Lane, Jorasanko, Kolkata 700007",
    nearestMetro: "Girish Park Metro (Blue Line) — 6 min walk",
    googleMapsUrl: mapsSearchUrl("Jorasanko Thakurbari"),
    lat: 22.5852,
    lng: 88.3592,
    hours: "10:30 AM – 5:00 PM (Tue–Sun · last ticket 4:30 PM)",
    openMinute: 630,
    closeMinute: 1020,
    lastEntryMinute: 990,
    closedDays: [1],
    closedOn: "Mondays & select university/national holidays",
    entryFee: "₹50 Adult · ₹20 Student (India/SAARC) · ₹500 Foreign (non-SAARC)",
    feeInrIndianAdult: 50,
    pricingTiers: [
      { label: "General / Adult (above 3 yrs)", amount: "₹50" },
      { label: "Students (India & SAARC with valid ID)", amount: "₹20" },
      { label: "Foreign Tourists (non-SAARC)", amount: "₹500" },
      { label: "Still Photography (courtyard only)", amount: "₹50", note: "Strictly prohibited inside galleries" },
    ],
    priceLevel: 1,
    durationMinutes: 75,
    bestTime: "10:30 AM – 12:30 PM (arrive before 3:45 PM)",
    isIndoor: true,
    isFree: false,
    isHiddenGem: false,
    accessibility: "Ground floor courtyard accessible; upper galleries via narrow stairs.",
    tips: [
      "Ticket counter closes at 4:30 PM sharp — do not arrive after 3:45 PM if you want to see the galleries properly.",
      "Footwear is removed before entering key preserved rooms; socks help in winter.",
      "Combine seamlessly with Marble Palace (a 7-minute walk south).",
    ],
    intents: ["authentic", "rainy", "quiet", "solo"],
    image: "/images/north-kolkata.jpg",
    verified: true,
    verificationStatus: "official-source",
    sourceName: "Rabindra Bharati University Museum",
    sourceUrl: "https://rbu.ac.in",
    lastVerified: "2026-12-30",
  },
  {
    id: "pl-college-st",
    slug: "college-street-boi-para",
    name: "College Street (Boi Para)",
    category: "Market & shopping",
    shortDescription:
      "Two kilometres of leaning bookstalls, rare Bengali editions, and academic history.",
    story:
      "If a book is out of print anywhere in India, someone on College Street probably has a clothbound copy tucked under a blue tarpaulin. Pair it with a slow afternoon table upstairs at Indian Coffee House.",
    neighborhoodId: "nb-college-st",
    address: "College Street, opposite Presidency University, Kolkata 700073",
    nearestMetro: "Mahatma Gandhi Road Metro (Blue Line) — 8 min walk",
    googleMapsUrl: mapsSearchUrl("College Street Book Market"),
    lat: 22.5764,
    lng: 88.3638,
    hours: "10:30 AM – 7:30 PM (Mon–Sat)",
    openMinute: 630,
    closeMinute: 1170,
    closedDays: [0],
    closedOn: "Sundays (most stalls closed)",
    entryFee: "Free to browse",
    feeInrIndianAdult: 0,
    pricingTiers: [{ label: "Browsing the market", amount: "Free" }],
    priceLevel: 0,
    durationMinutes: 90,
    bestTime: "3:00 PM – 5:30 PM",
    isIndoor: false,
    isFree: true,
    isHiddenGem: false,
    accessibility: "Busy pavements with tram tracks; take care crossing.",
    tips: [
      "Carry small cash notes — many tiny pavement stalls don't accept cards.",
      "Ask stalls for English translations of Tagore, Satyajit Ray, or Bibhutibhushan.",
      "Avoid Sunday visits if book shopping is your main goal.",
    ],
    intents: ["authentic", "budget-500", "solo", "6-hours"],
    image: "/images/college-street-adda.jpg",
    verified: true,
    verificationStatus: "editorial-estimate",
    sourceName: "Public market corridor",
    lastVerified: "2026-12-30",
  },
  {
    id: "pl-south-park-cemetery",
    slug: "south-park-street-cemetery",
    name: "South Park Street Cemetery",
    category: "Hidden gem",
    shortDescription:
      "Moss-draped 18th-century pyramids and obelisks sheltered beneath silent banyan canopies.",
    story:
      "Opened in 1767, this is one of the quietest, most atmospheric corners in central Kolkata. A five-minute walk from Park Street traffic brings you into birdsong, crumbling lime plaster, and dappled morning light.",
    neighborhoodId: "nb-park-st",
    address: "52 Park Street, Mullick Bazar, Kolkata 700016",
    nearestMetro: "Park Street Metro (Blue Line) — 15 min walk / 5 min cab",
    googleMapsUrl: mapsSearchUrl("South Park Street Cemetery"),
    lat: 22.5482,
    lng: 88.3596,
    hours: "10:00 AM – 5:00 PM",
    openMinute: 600,
    closeMinute: 1020,
    closedDays: [],
    closedOn: null,
    entryFee: "₹20 (nominal gate donation)",
    feeInrIndianAdult: 20,
    pricingTiers: [{ label: "Entry / upkeep donation", amount: "₹20 (verify at gate)" }],
    priceLevel: 1,
    durationMinutes: 45,
    bestTime: "10:00 AM – 11:30 AM",
    isIndoor: false,
    isFree: false,
    isHiddenGem: true,
    accessibility: "Mostly level brick paths with shaded seating.",
    tips: [
      "Bring mosquito repellent during monsoon and post-monsoon months (Jul–Oct).",
      "Keep voices low — it remains a protected heritage cemetery.",
      "Look for the obelisk of linguist Sir William Jones near the central path.",
    ],
    intents: ["quiet", "romantic", "budget-500", "solo"],
    image: "/images/south-park-cemetery.jpg",
    verified: false,
    verificationStatus: "editorial-estimate",
    sourceName: "Christian Burial Board — confirm gate fee on arrival",
    lastVerified: "2026-12-30",
  },
  {
    id: "pl-princep-ghat",
    slug: "princep-ghat",
    name: "Princep Ghat",
    category: "Park & waterfront",
    shortDescription:
      "Palladian white pavilion along the Hooghly overlooking the cables of Vidyasagar Setu.",
    story:
      "Built in 1843, Princep Ghat comes alive around golden hour with wooden rowboats, couples sharing ice cream, and cool river breezes. Hire a boat for 30 minutes at dusk to see the city glow from the water.",
    neighborhoodId: "nb-riverfront",
    address: "Strand Road, Fort William, Hastings, Kolkata 700021",
    nearestMetro: "Maidan Metro (Blue Line) — 10 min cab/auto",
    googleMapsUrl: mapsSearchUrl("Prinsep Ghat Kolkata"),
    lat: 22.5562,
    lng: 88.3324,
    hours: "Open 24 hours (best 5:00 PM – 7:30 PM)",
    openMinute: 360,
    closeMinute: 1200,
    closedDays: [],
    closedOn: null,
    entryFee: "Free (private rowboats ~₹300–500 negotiated before boarding)",
    feeInrIndianAdult: 0,
    pricingTiers: [
      { label: "Promenade entry", amount: "Free" },
      { label: "30-min wooden rowboat (optional)", amount: "₹300–₹500 (negotiated)" },
    ],
    priceLevel: 0,
    durationMinutes: 60,
    bestTime: "5:00 PM – 6:30 PM",
    isIndoor: false,
    isFree: true,
    isHiddenGem: false,
    accessibility: "Flat promenade; stone steps down to wooden boats.",
    tips: [
      "Always agree on boat price AND exact duration (usually 30 min) before stepping in.",
      "Weekdays around 5 PM are noticeably calmer than Sunday evenings.",
      "Pair directly with Victoria Memorial just 10 minutes east by cab.",
    ],
    intents: ["6-hours", "romantic", "budget-500", "solo"],
    image: "/images/howrah-ghat.jpg",
    verified: true,
    verificationStatus: "editorial-estimate",
    sourceName: "Public riverfront promenade",
    lastVerified: "2026-12-30",
  },
  {
    id: "pl-indian-museum",
    slug: "indian-museum-kolkata",
    name: "Indian Museum",
    category: "Museum & gallery",
    shortDescription:
      "India's oldest museum (1814), built around a grand colonnaded courtyard on Chowringhee.",
    story:
      "Known locally as Jadughar (House of Magic), it houses Bharhut Buddhist railings, fossils, textiles, and quiet galleries that make it the city's finest refuge during a sudden monsoon downpour.",
    neighborhoodId: "nb-park-st",
    address: "27 Jawaharlal Nehru Road, Park Street area, Kolkata 700016",
    nearestMetro: "Park Street Metro (Blue Line) — 3 min walk",
    googleMapsUrl: mapsSearchUrl("Indian Museum, 27 Jawaharlal Nehru Road"),
    lat: 22.5579,
    lng: 88.3511,
    hours: "10:00 AM – 6:00 PM (Tue–Sun)",
    openMinute: 600,
    closeMinute: 1080,
    lastEntryMinute: 1050,
    closedDays: [1],
    closedOn: "Mondays & national holidays",
    entryFee: "₹75 Indian Adult · ₹20 Under 18 · ₹500 Foreign",
    feeInrIndianAdult: 75,
    pricingTiers: [
      { label: "Indian Adults", amount: "₹75" },
      { label: "Visitors below 18 years", amount: "₹20" },
      { label: "Foreign Nationals", amount: "₹500" },
      { label: "Smartphone / DSLR Camera", amount: "₹50 / ₹100 + GST" },
      { label: "Organised School Groups", amount: "Free", note: "Prior institutional letter required" },
    ],
    priceLevel: 1,
    durationMinutes: 120,
    bestTime: "11:00 AM – 2:00 PM",
    isIndoor: true,
    isFree: false,
    isHiddenGem: false,
    accessibility: "Ramps and lifts across main wings.",
    tips: [
      "Don't miss the Bharhut Stupa gallery on the ground floor and the central courtyard.",
      "It is huge — pick 3–4 galleries so you don't rush or tire out.",
      "Steps away from Park Street cafés for lunch right after.",
    ],
    intents: ["rainy", "solo", "quiet"],
    image: "/images/indian-museum.jpg",
    verified: true,
    verificationStatus: "official-source",
    sourceName: "Indian Museum Kolkata Official Portal",
    sourceUrl: "https://indianmuseumkolkata.org",
    lastVerified: "2026-12-30",
  },
  {
    id: "pl-st-johns",
    slug: "st-johns-church",
    name: "St. John's Church",
    category: "Religious landmark",
    shortDescription:
      "Neoclassical stone church (1787) concealing Johann Zoffany's famous Last Supper painting.",
    story:
      "Surrounded by tall trees near BBD Bagh, this tranquil compound holds the mausoleum of Job Charnock and echoes of 18th-century Calcutta. Step out of the office rush into cool tiled silence.",
    neighborhoodId: "nb-tiretta",
    address: "2/2 Council House Street, BBD Bagh, Kolkata 700001",
    nearestMetro: "Mahakaran Metro (Green Line) — 5 min walk",
    googleMapsUrl: mapsSearchUrl("St. John's Church, Council House Street"),
    lat: 22.5706,
    lng: 88.3471,
    hours: "9:00 AM – 4:30 PM",
    openMinute: 540,
    closeMinute: 990,
    closedDays: [],
    closedOn: null,
    entryFee: "₹20 (nominal entry)",
    feeInrIndianAdult: 20,
    pricingTiers: [{ label: "Heritage compound entry", amount: "₹20 (verify at gate)" }],
    priceLevel: 1,
    durationMinutes: 40,
    bestTime: "9:30 AM – 11:00 AM",
    isIndoor: true,
    isFree: false,
    isHiddenGem: true,
    accessibility: "Level garden walkway and low entrance steps.",
    tips: [
      "Look at the altar painting — Zoffany modelled the apostles on 1780s Calcutta residents.",
      "Check the quiet garden monuments to the Rohilla War and Lady Canning.",
      "Easy walk from Tiretta Bazar breakfast before 10 AM.",
    ],
    intents: ["quiet", "rainy", "budget-500"],
    image: "/images/st-johns-church.jpg",
    verified: false,
    verificationStatus: "editorial-estimate",
    sourceName: "St. John's Church compound — confirm Sunday service hours",
    lastVerified: "2026-12-30",
  },
  {
    id: "pl-marble-palace",
    slug: "marble-palace",
    name: "Marble Palace Mansion",
    category: "Architecture",
    shortDescription:
      "Extravagant 1835 neoclassical residence filled with Belgian mirrors, chandeliers, and paintings.",
    story:
      "Still lived in by descendants of Raja Rajendra Mullick, Marble Palace feels suspended in time — a surreal private museum tucked behind a quiet residential lane in Chorbagan.",
    neighborhoodId: "nb-north",
    address: "46 Muktaram Babu Street, Chorbagan, Kolkata 700007",
    nearestMetro: "Girish Park Metro (Blue Line) — 7 min walk",
    googleMapsUrl: mapsSearchUrl("Marble Palace Mansion, Muktaram Babu Street"),
    lat: 22.5823,
    lng: 88.3602,
    hours: "10:00 AM – 4:00 PM (closed Mon & Thu)",
    openMinute: 600,
    closeMinute: 960,
    closedDays: [1, 4],
    closedOn: "Mondays & Thursdays",
    entryFee: "Free (advance permit from WB Tourism office recommended)",
    feeInrIndianAdult: 0,
    pricingTiers: [
      { label: "Entry with WB Tourism permit", amount: "Free", note: "Carry photo ID; photography prohibited inside" },
    ],
    priceLevel: 0,
    durationMinutes: 60,
    bestTime: "10:30 AM – 12:00 PM",
    isIndoor: true,
    isFree: true,
    isHiddenGem: true,
    accessibility: "Courtyard level; photography prohibited inside.",
    tips: [
      "Obtain the free entry permit a day ahead from the WB Tourism office at BBD Bagh (carry photo ID).",
      "Strictly no photography inside the mansion rooms.",
      "Do not plan this visit for Mondays or Thursdays — the gates stay shut.",
    ],
    intents: ["authentic", "quiet", "rainy", "budget-500"],
    image: "/images/north-kolkata.jpg",
    verified: false,
    verificationStatus: "editorial-estimate",
    sourceName: "WB Tourism permit guidance — confirm permit desk hours",
    lastVerified: "2026-12-30",
  },
];

export const EATERIES: Eatery[] = [
  {
    id: "ea-arsalan",
    slug: "arsalan-park-circus",
    name: "Arsalan (Park Circus)",
    style: "Mughlai & Biryani institution",
    neighborhoodId: "nb-bhawanipore",
    address: "191 Park Street, Park Circus 7-Point Crossing, Kolkata 700017",
    nearestMetro: "Park Street Metro (Blue Line) — 10 min cab",
    googleMapsUrl: mapsSearchUrl("Arsalan Restaurant, Park Circus 7 Point"),
    lat: 22.5419,
    lng: 88.3666,
    hours: "11:00 AM – 11:30 PM",
    priceRange: "₹350–₹650 per person",
    whyGo: "Consistent, fragrant Kolkata biryani with a velvety saffron potato and tender mutton.",
    isVegetarianFriendly: false,
    isHistoric: false,
    verified: true,
  },
  {
    id: "ea-royal-indian",
    slug: "royal-indian-hotel",
    name: "Royal Indian Hotel",
    style: "Legendary Mughlai house (est. 1905)",
    neighborhoodId: "nb-college-st",
    address: "147 Rabindra Sarani, Chitpur, Kolkata 700073",
    nearestMetro: "Mahatma Gandhi Road Metro (Blue Line) — 7 min walk",
    googleMapsUrl: mapsSearchUrl("Royal Indian Hotel, Rabindra Sarani"),
    lat: 22.5786,
    lng: 88.3568,
    hours: "12:00 PM – 11:00 PM",
    priceRange: "₹280–₹500 per person",
    whyGo: "Famous for ultra-rich slow-simmered Mutton Chaap and fragrant old-school biryani — note they traditionally serve biryani without potato.",
    isVegetarianFriendly: false,
    isHistoric: true,
    verified: true,
  },
  {
    id: "ea-indian-coffee-house",
    slug: "indian-coffee-house",
    name: "Indian Coffee House",
    style: "Historic literary café",
    neighborhoodId: "nb-college-st",
    address: "15 Bankim Chatterjee Street, College Street, Kolkata 700073",
    nearestMetro: "Mahatma Gandhi Road Metro (Blue Line) — 8 min walk",
    googleMapsUrl: mapsSearchUrl("Indian Coffee House, College Street"),
    lat: 22.5761,
    lng: 88.3636,
    hours: "9:00 AM – 9:00 PM",
    priceRange: "₹80–₹200 per person",
    whyGo: "Come for the high ceiling, white-turbaned waiters, ceiling fans, and unbroken intellectual chatter.",
    isVegetarianFriendly: true,
    isHistoric: true,
    verified: true,
  },
  {
    id: "ea-balwant-singh",
    slug: "balwant-singhs-eating-house",
    name: "Balwant Singh's Eating House",
    style: "Iconic late-evening chai & snack stop",
    neighborhoodId: "nb-bhawanipore",
    address: "10/B Harish Mukherjee Road, Bhawanipore, Kolkata 700025",
    nearestMetro: "Netaji Bhavan Metro (Blue Line) — 6 min walk",
    googleMapsUrl: mapsSearchUrl("Balwant Singh's Eating House, Bhawanipore"),
    lat: 22.5364,
    lng: 88.3447,
    hours: "6:00 AM – 2:00 AM",
    priceRange: "₹60–₹220 per person",
    whyGo: "Steaming clay-cup kesar chai and legendary doodh-cola served late into the night in Bhawanipore.",
    isVegetarianFriendly: true,
    isHistoric: true,
    verified: true,
  },
  {
    id: "ea-peter-cat",
    slug: "peter-cat-park-street",
    name: "Peter Cat",
    style: "Park Street classic dining",
    neighborhoodId: "nb-park-st",
    address: "18A Park Street, Park Street area, Kolkata 700016",
    nearestMetro: "Park Street Metro (Blue Line) — 2 min walk",
    googleMapsUrl: mapsSearchUrl("Peter Cat, 18A Park Street"),
    lat: 22.5535,
    lng: 88.3522,
    hours: "11:00 AM – 11:00 PM",
    priceRange: "₹600–₹1,200 per person",
    whyGo: "Home of the iconic Chelo Kebab — buttered rice, poached egg, and chargrilled skewers under dim red lamps.",
    isVegetarianFriendly: false,
    isHistoric: true,
    verified: true,
  },
  {
    id: "ea-mocambo",
    slug: "mocambo-park-street",
    name: "Mocambo",
    style: "Mid-century continental dining (est. 1956)",
    neighborhoodId: "nb-park-st",
    address: "25B Park Street, Park Street area, Kolkata 700016",
    nearestMetro: "Park Street Metro (Blue Line) — 4 min walk",
    googleMapsUrl: mapsSearchUrl("Mocambo Restaurant, Park Street"),
    lat: 22.5529,
    lng: 88.3536,
    hours: "11:00 AM – 11:00 PM",
    priceRange: "₹700–₹1,300 per person",
    whyGo: "Red vinyl booths, Devilled Crab, Chicken a la Kiev, and old-world Park Street charm.",
    isVegetarianFriendly: false,
    isHistoric: true,
    verified: true,
  },
  {
    id: "ea-balaram-mullick",
    slug: "balaram-mullick-radharaman-mullick",
    name: "Balaram Mullick & Radharaman Mullick",
    style: "Heritage mishti shop (est. 1885)",
    neighborhoodId: "nb-bhawanipore",
    address: "2 Paddapukur Road, Bhawanipore, Kolkata 700020",
    nearestMetro: "Netaji Bhavan Metro (Blue Line) — 5 min walk",
    googleMapsUrl: mapsSearchUrl("Balaram Mullick & Radharaman Mullick, Bhawanipore"),
    lat: 22.5332,
    lng: 88.3471,
    hours: "7:00 AM – 9:30 PM",
    priceRange: "₹60–₹250",
    whyGo: "Benchmark baked rosogolla, seasonal nolen gur sandesh, and silky mishti doi.",
    isVegetarianFriendly: true,
    isHistoric: true,
    verified: true,
  },
  {
    id: "ea-nakur-nandy",
    slug: "girish-chandra-dey-nakur-chandra-nandy",
    name: "Girish Chandra Dey & Nakur Chandra Nandy",
    style: "North Kolkata sandesh institution (est. 1844)",
    neighborhoodId: "nb-north",
    address: "56 Ramdulal Sarkar Street, Hedua, North Kolkata 700006",
    nearestMetro: "Girish Park Metro (Blue Line) — 10 min walk",
    googleMapsUrl: mapsSearchUrl("Girish Chandra Dey & Nakur Chandra Nandy"),
    lat: 22.5877,
    lng: 88.3688,
    hours: "7:00 AM – 9:30 PM",
    priceRange: "₹50–₹220",
    whyGo: "Revered for delicate hand-moulded Jolbhora, Kacha Golla, and winter nolen gur sandesh.",
    isVegetarianFriendly: true,
    isHistoric: true,
    verified: true,
  },
  {
    id: "ea-6-ballygunge",
    slug: "6-ballygunge-place",
    name: "6 Ballygunge Place",
    style: "Refined Bengali dining",
    neighborhoodId: "nb-ballygunge",
    address: "6 Ballygunge Place, Ballygunge, Kolkata 700019",
    nearestMetro: "Kalighat Metro (Blue Line) — 10 min cab",
    googleMapsUrl: mapsSearchUrl("6 Ballygunge Place, Kolkata"),
    lat: 22.5266,
    lng: 88.3658,
    hours: "12:30 PM – 3:30 PM, 7:00 PM – 10:30 PM",
    priceRange: "₹700–₹1,300 per person",
    whyGo: "Set in an old bungalow — ideal for first-timers wanting balanced, comforting Bengali flavours in a calm room.",
    isVegetarianFriendly: true,
    isHistoric: false,
    verified: true,
  },
  {
    id: "ea-kasturi",
    slug: "kasturi-ballygunge",
    name: "Kasturi Restaurant",
    style: "East Bengali homestyle kitchen",
    neighborhoodId: "nb-park-st",
    address: "7A Mustaque Ahmed Street, near New Market, Kolkata 700016",
    nearestMetro: "Esplanade / Park Street Metro (Blue Line) — 7 min walk",
    googleMapsUrl: mapsSearchUrl("Kasturi Restaurant, New Market Kolkata"),
    lat: 22.5593,
    lng: 88.3532,
    hours: "11:30 AM – 10:30 PM",
    priceRange: "₹300–₹550 per person",
    whyGo: "Robust, comforting Bengali classics — Kochupata Chingri, Kosha Mangsho, and Dhokar Dalna at friendly prices.",
    isVegetarianFriendly: true,
    isHistoric: false,
    verified: true,
  },
  {
    id: "ea-tiretta-stalls",
    slug: "tiretta-bazar-morning-stalls",
    name: "Tiretta Bazar Morning Stalls",
    style: "Community street breakfast",
    neighborhoodId: "nb-tiretta",
    address: "Sun Yat Sen Street, Tiretta Bazar, Kolkata 700012",
    nearestMetro: "Central Metro (Blue Line) — 5 min walk",
    googleMapsUrl: mapsSearchUrl("Tiretta Bazar, Sun Yat Sen Street"),
    lat: 22.5728,
    lng: 88.3549,
    hours: "5:45 AM – 8:30 AM",
    priceRange: "₹120–₹250",
    whyGo: "A vanishing pre-dawn ritual started by Kolkata's Hakka Chinese community.",
    isVegetarianFriendly: false,
    isHistoric: true,
    verified: true,
  },
  {
    id: "ea-tung-nam",
    slug: "tung-nam-eating-house",
    name: "Tung Nam Eating House",
    style: "Old Chinatown heritage eatery",
    neighborhoodId: "nb-tiretta",
    address: "24 Chattawala Gully, Tiretta Bazar, Kolkata 700012",
    nearestMetro: "Central Metro (Blue Line) — 6 min walk",
    googleMapsUrl: mapsSearchUrl("Tung Nam Eating House, Chattawala Gully"),
    lat: 22.5734,
    lng: 88.3556,
    hours: "12:00 PM – 3:30 PM, 6:00 PM – 10:30 PM",
    priceRange: "₹300–₹550 per person",
    whyGo: "No-frills Chinatown institution beloved for Hamchoi, soups, and classic Kolkata-Chinese noodles.",
    isVegetarianFriendly: true,
    isHistoric: true,
    verified: true,
  },
  {
    id: "ea-vivekananda-puchka",
    slug: "vivekananda-park-puchka",
    name: "Vivekananda Park Puchka Lane",
    style: "Street food cluster",
    neighborhoodId: "nb-ballygunge",
    address: "Southern Avenue / Vivekananda Park Gate, Kolkata 700029",
    nearestMetro: "Rabindra Sarobar Metro (Blue Line) — 12 min walk",
    googleMapsUrl: mapsSearchUrl("Vivekananda Park Puchka, Southern Avenue"),
    lat: 22.5159,
    lng: 88.3551,
    hours: "4:30 PM – 9:30 PM",
    priceRange: "₹40–₹100",
    whyGo: "Extra-crisp shells, roasted spice blend, and clean mineral-water options available on request.",
    isVegetarianFriendly: true,
    isHistoric: false,
    verified: true,
  },
  {
    id: "ea-maharaja-chaat",
    slug: "maharaja-chaat-centre",
    name: "Maharaja Chaat Centre",
    style: "South Kolkata snack stall",
    neighborhoodId: "nb-ballygunge",
    address: "Near Deshapriya Park, Sarat Bose Road, Kolkata 700029",
    nearestMetro: "Kalighat Metro (Blue Line) — 10 min walk",
    googleMapsUrl: mapsSearchUrl("Maharaja Chaat Centre, Deshapriya Park"),
    lat: 22.5186,
    lng: 88.3536,
    hours: "4:00 PM – 10:00 PM",
    priceRange: "₹60–₹150",
    whyGo: "Consistent crowd-favourite puchka, doi puchka, and papri chaat right beside Deshapriya Park.",
    isVegetarianFriendly: true,
    isHistoric: false,
    verified: true,
  },
  {
    id: "ea-mitra-cafe",
    slug: "mitra-cafe-shobhabazar",
    name: "Mitra Cafe (Shobhabazar)",
    style: "100-year-old cabin eatery",
    neighborhoodId: "nb-north",
    address: "47 Jatindra Mohan Avenue, Shobhabazar, Kolkata 700005",
    nearestMetro: "Shobhabazar Sutanuti Metro (Blue Line) — 2 min walk",
    googleMapsUrl: mapsSearchUrl("Mitra Cafe, Shobhabazar"),
    lat: 22.5964,
    lng: 88.3665,
    hours: "1:00 PM – 9:30 PM",
    priceRange: "₹180–₹400",
    whyGo: "Crisp laced Fish Kabiraji and fiery mutton cutlets served in nostalgic tiny booths.",
    isVegetarianFriendly: false,
    isHistoric: true,
    verified: true,
  },
  {
    id: "ea-allen-kitchen",
    slug: "allen-kitchen-shobhabazar",
    name: "Allen Kitchen",
    style: "19th-century heritage fry shop",
    neighborhoodId: "nb-north",
    address: "40/1 Jatindra Mohan Avenue, Shobhabazar, Kolkata 700005",
    nearestMetro: "Shobhabazar Sutanuti Metro (Blue Line) — 3 min walk",
    googleMapsUrl: mapsSearchUrl("Allen Kitchen, Shobhabazar"),
    lat: 22.5957,
    lng: 88.3662,
    hours: "4:00 PM – 9:30 PM (closed Sundays)",
    priceRange: "₹150–₹350",
    whyGo: "Ghee-fried Prawn Cutlets and crisp fish fries served unchanged for over a century.",
    isVegetarianFriendly: false,
    isHistoric: true,
    verified: true,
  },
];

export const DISHES: Dish[] = [
  {
    id: "ds-biryani",
    slug: "kolkata-biryani",
    name: "Kolkata Biryani",
    bengaliName: "কলকাতা বিরিয়ানি",
    category: "Biryani & Mughlai",
    mealType: "main",
    shortDescription:
      "Delicate, rose-and-kewra perfumed rice crowned with a melt-in-mouth spiced potato and boiled egg.",
    culturalSignificance:
      "Born in 1856 when Nawab Wajid Ali Shah arrived from Awadh in exile, royal cooks added humble golden potatoes to stretch meat rations — inadvertently inventing India's most subtly aromatic biryani.",
    tasteProfile: "Fragrant, buttery, gently spiced (not fiery) with floral notes of saffron, nutmeg, and kewra water.",
    spiceLevel: 2,
    howToOrder:
      "Ask for 'Mutton Biryani' with extra aloo if you love the potato. Pair it with a cooling bowl of raita or a rich mutton chaap on the side.",
    priceRange: "₹260 – ₹450",
    avgPriceInr: 350,
    isVegetarian: false,
    vegAlternative: "Aloo / Veg Biryani at Arsalan (still cooked with kewra & saffron rice).",
    hygieneNote: "Served piping hot directly from sealed brass handis; very safe for first-time travellers.",
    allergens: ["Dairy (ghee)", "Egg (optional)"],
    intents: ["6-hours", "authentic", "budget-500"],
    image: "/images/kolkata-biryani.jpg",
    verified: true,
    spots: [
      {
        eateryId: "ea-arsalan",
        priceInr: 360,
        orderTip: "Order the Special Mutton Biryani + Chicken Chaap to share.",
      },
      {
        eateryId: "ea-royal-indian",
        priceInr: 300,
        orderTip: "Pair their famous Mutton Chaap with a plate of fragrant saffron biryani.",
      },
    ],
  },
  {
    id: "ds-puchka",
    slug: "puchka",
    name: "Kolkata Puchka",
    bengaliName: "ফুচকা",
    category: "Street food",
    mealType: "snack",
    shortDescription:
      "Feather-light wheat crisp filled with smoky mashed potato, black chickpeas, and sharp tamarind water.",
    culturalSignificance:
      "Forget panipuri or golgappa debates — Kolkata puchka trades sweetness for pure crunch, roasted bhaja masala, green chilli heat, and tangy gondhoraj lime.",
    tasteProfile: "Explosively crisp, tart, salty, bright citrus, and warmly spicy.",
    spiceLevel: 4,
    howToOrder:
      "Stand in a small semicircle, hold a folded sal-leaf bowl, and eat one whole bite at a time. Say 'kom jhaal' for mild heat or 'beshi tok' for extra sour.",
    priceRange: "₹30 – ₹60 (for 5–6 pieces)",
    avgPriceInr: 40,
    isVegetarian: true,
    vegAlternative: "Naturally vegan and vegetarian.",
    hygieneNote: "Pick busy evening stalls with rapid turnover and ask if packaged drinking water is used for the tok jol.",
    allergens: ["Gluten (wheat/semolina)"],
    intents: ["budget-500", "vegetarian", "authentic", "6-hours"],
    image: "/images/puchka-streetfood.jpg",
    verified: true,
    spots: [
      {
        eateryId: "ea-vivekananda-puchka",
        priceInr: 50,
        orderTip: "Finish with a complimentary dry spiced 'fau' (extra crisp) or doi puchka.",
      },
      {
        eateryId: "ea-maharaja-chaat",
        priceInr: 60,
        orderTip: "Try their crisp doi puchka alongside classic tangy tamarind puchka.",
      },
    ],
  },
  {
    id: "ds-mishti",
    slug: "mishti-doi-and-sandesh",
    name: "Mishti Doi & Sandesh",
    bengaliName: "মিষ্টি দই ও সন্দেশ",
    category: "Sweets & desserts",
    mealType: "dessert",
    shortDescription:
      "Caramelised earthen-pot sweet yoghurt and delicate hand-moulded chhena (milk curd) confections.",
    culturalSignificance:
      "In Bengal, sweets mark every welcome, argument won, and season turned. From winter date-palm jaggery (nolen gur) sandesh to baked rosogolla, Kolkata treats dessert as quiet craft.",
    tasteProfile: "Silky, gently caramelised, floral, and lightly milky — rarely cloying.",
    spiceLevel: 1,
    howToOrder:
      "Ask for 'baked rosogolla' warm from the tray, or 'kacha golla' for the lightest, melt-away sandesh. In Dec–Feb, never skip nolen gur.",
    priceRange: "₹35 – ₹120 per serving",
    avgPriceInr: 70,
    isVegetarian: true,
    vegAlternative: "100% vegetarian (dairy-based).",
    hygieneNote: "Heritage shops turn over trays hourly; always refrigerate takeaways.",
    allergens: ["Dairy"],
    intents: ["vegetarian", "budget-500", "authentic", "solo", "rainy"],
    image: "/images/mishti-doi-sandesh.jpg",
    verified: true,
    spots: [
      {
        eateryId: "ea-balaram-mullick",
        priceInr: 65,
        orderTip: "Grab a warm baked rosogolla and a small clay pot of mishti doi.",
      },
      {
        eateryId: "ea-nakur-nandy",
        priceInr: 55,
        orderTip: "Ask for Jolbhora or fresh Kacha Golla sandesh — iconic since 1844.",
      },
    ],
  },
  {
    id: "ds-kosha-mangsho",
    slug: "kosha-mangsho",
    name: "Kosha Mangsho & Luchi",
    bengaliName: "কষা মাংস ও লুচি",
    category: "Bengali classic",
    mealType: "main",
    shortDescription:
      "Slow-braised dark mutton curry coated in caramelised onions, garlic, and whole spices alongside puffed fried bread.",
    culturalSignificance:
      "The centrepiece of Sunday Bengali family lunches. 'Kosha' means patiently sautéing spices until oil separates and the gravy clings darkly to tender meat.",
    tasteProfile: "Deep, velvety, savoury-sweet from browned onions, with warm clove and cinnamon finish.",
    spiceLevel: 3,
    howToOrder:
      "Best ordered with fluffy golden luchi (fried flatbread) or basanti pulao (sweet saffron rice) to mop up every spoonful.",
    priceRange: "₹450 – ₹750",
    avgPriceInr: 580,
    isVegetarian: false,
    vegAlternative: "Aloor Dum (slow-braised baby potatoes) or Chholar Dal with Luchi.",
    hygieneNote: "Served freshly cooked in sit-down heritage dining rooms.",
    allergens: ["Gluten (in luchi)", "Mustard oil"],
    intents: ["authentic", "romantic"],
    image: "/images/kosha-mangsho-luchi.jpg",
    verified: true,
    spots: [
      {
        eateryId: "ea-6-ballygunge",
        priceInr: 620,
        orderTip: "Pair with soft luchi and finish with aam panna or mishti doi.",
      },
      {
        eateryId: "ea-kasturi",
        priceInr: 480,
        orderTip: "Add Dhokar Dalna or Kochupata Chingri for a full Bengali spread.",
      },
    ],
  },
  {
    id: "ds-bhaar-chai",
    slug: "bhaar-chai-and-adda",
    name: "Bhaar Chai & Coffee House",
    bengaliName: "ভাঁড়ের চা ও আড্ডা",
    category: "Historic café",
    mealType: "drink",
    shortDescription:
      "Piping hot spiced milk tea poured into unglazed terracotta cups that lend an earthy monsoon perfume.",
    culturalSignificance:
      "Tea in Kolkata is never just caffeine — it is the excuse to pause, sit on a wooden bench, and practise 'adda' (unhurried, meandering conversation about films, cricket, and life).",
    tasteProfile: "Creamy, malty Assam tea with a hint of ginger, cardamom, and warm wet clay.",
    spiceLevel: 1,
    howToOrder:
      "Point at a clay cup and say 'ekta cha'. Toss the biodegradable clay bhaar into the woven basket when done.",
    priceRange: "₹15 – ₹50",
    avgPriceInr: 25,
    isVegetarian: true,
    vegAlternative: "Ask for 'lebu cha' (spiced black lemon tea) for a dairy-free option.",
    hygieneNote: "Boiled continuously and served in single-use earthen cups — one of the safest street experiences.",
    allergens: ["Dairy"],
    intents: ["budget-500", "vegetarian", "rainy", "solo", "authentic"],
    image: "/images/college-street-adda.jpg",
    verified: true,
    spots: [
      {
        eateryId: "ea-indian-coffee-house",
        priceInr: 45,
        orderTip: "Order Infusion coffee + Mutton Afghani cutlet (or veg pakora) upstairs.",
      },
      {
        eateryId: "ea-balwant-singh",
        priceInr: 50,
        orderTip: "Try their steaming saffron kesar chai late in the evening.",
      },
    ],
  },
  {
    id: "ds-chinese-breakfast",
    slug: "tiretta-chinese-breakfast",
    name: "Old Chinatown Breakfast",
    bengaliName: "টেরেটি বাজারের জলখাবার",
    category: "Community cuisine",
    mealType: "breakfast",
    shortDescription:
      "Steaming pork or veg sui mai, fish-ball soup, and stuffed bao sold off folding tables at sunrise.",
    culturalSignificance:
      "Kolkata is home to India's oldest Chinese community. For decades, families arrived in Tiretta Bazar at 6 AM for handmade dumplings before heading to work.",
    tasteProfile: "Light, savoury, peppery broth, ginger-scallion aroma, silky wrappers.",
    spiceLevel: 2,
    howToOrder:
      "Arrive before 7:30 AM — the best bamboo steamers empty quickly. Carry small cash notes (₹20/₹50/₹100).",
    priceRange: "₹100 – ₹220",
    avgPriceInr: 160,
    isVegetarian: false,
    vegAlternative: "Veg steamed bao and stir-fried noodles at selected morning carts.",
    hygieneNote: "Food is steamed hot to order; bring tissues and your own water bottle.",
    allergens: ["Gluten", "Soy", "Shellfish/Fish (in broth)"],
    intents: ["authentic", "budget-500", "solo"],
    image: "/images/chinatown-breakfast.jpg",
    verified: true,
    spots: [
      {
        eateryId: "ea-tiretta-stalls",
        priceInr: 150,
        orderTip: "Split a plate of steamed sui mai and a bowl of fish-ball soup.",
      },
      {
        eateryId: "ea-tung-nam",
        priceInr: 320,
        orderTip: "If you miss dawn, come for lunch or dinner and order Hamchoi pork or veg noodles.",
      },
    ],
  },
  {
    id: "ds-fish-kabiraji",
    slug: "fish-kabiraji",
    name: "Fish Kabiraji Cutlet",
    bengaliName: "ফিশ কবিরাজি",
    category: "Bengali classic",
    mealType: "snack",
    shortDescription:
      "Delicate bhetki fillet wrapped inside a lacy, crispy fried egg net — a playful Anglo-Bengali invention.",
    culturalSignificance:
      "Created inside early 20th-century 'cabin' eateries, 'Kabiraji' is Kolkata's affectionate bending of the English word 'coverage' — referring to the crisp web of whipped egg draped over the fillet.",
    tasteProfile: "Crisp golden lace outside, flaky mustard-hinted white fish inside, bright with kasundi.",
    spiceLevel: 2,
    howToOrder:
      "Dip straight into sharp Bengali mustard (kasundi) and thin slices of red onion and cucumber.",
    priceRange: "₹180 – ₹280",
    avgPriceInr: 220,
    isVegetarian: false,
    vegAlternative: "Mochar Chop (spiced banana-blossom croquette).",
    hygieneNote: "Deep-fried fresh to order; serve hot.",
    allergens: ["Fish", "Egg", "Gluten", "Mustard"],
    intents: ["authentic", "budget-500", "rainy"],
    image: "/images/fish-kabiraji.jpg",
    verified: true,
    spots: [
      {
        eateryId: "ea-mitra-cafe",
        priceInr: 210,
        orderTip: "Go mid-afternoon before the evening queue forms outside the tiny booths.",
      },
      {
        eateryId: "ea-allen-kitchen",
        priceInr: 200,
        orderTip: "Try their ghee-fried prawn cutlet right down the street afterward.",
      },
    ],
  },
  {
    id: "ds-chelo-kebab",
    slug: "chelo-kebab",
    name: "Park Street Chelo Kebab",
    bengaliName: "চেলো কাবাব",
    category: "Historic café",
    mealType: "main",
    shortDescription:
      "Sizzling platter of saffron buttered rice, poached egg, grilled tomato, and smoky lamb & chicken kebabs.",
    culturalSignificance:
      "Adapted from Persian tradition by Peter Cat in the 1970s, this nostalgic comfort platter defines a celebratory evening on Park Street for generations of Kolkatans.",
    tasteProfile: "Smoky, buttery, creamy yolk melting into warm cumin-kissed rice.",
    spiceLevel: 2,
    howToOrder:
      "Break the egg over the buttered rice right as the platter arrives sizzling. Expect a short wait on weekend evenings.",
    priceRange: "₹550 – ₹750",
    avgPriceInr: 650,
    isVegetarian: false,
    vegAlternative: "Veg Sizzler or Paneer Butter Masala on Park Street.",
    hygieneNote: "Full-service classic dining room.",
    allergens: ["Dairy (butter)", "Egg"],
    intents: ["romantic", "rainy", "6-hours"],
    image: "/images/chelo-kebab.jpg",
    verified: true,
    spots: [
      {
        eateryId: "ea-peter-cat",
        priceInr: 650,
        orderTip: "Arrive at 12:15 PM or 6:45 PM to beat the peak Park Street queue.",
      },
      {
        eateryId: "ea-mocambo",
        priceInr: 720,
        orderTip: "For another Park Street icon steps away, order Devilled Crab or Chicken a la Kiev.",
      },
    ],
  },
  {
    id: "ds-veg-thali",
    slug: "bengali-veg-thali",
    name: "Bengali Vegetarian Thali",
    bengaliName: "নিরামিষ বাঙালি থালি",
    category: "Bengali classic",
    mealType: "main",
    shortDescription:
      "A complete homestyle plate of steamed rice, yellow dal, bittersweet shukto, golden mochar ghonto, and crisp begun bhaja.",
    culturalSignificance:
      "Classic Bengali vegetarian cooking is remarkably refined — balancing bitter neem or karela in shukto with sweet coconut, ginger, and roasted cumin across multiple seasonal courses.",
    tasteProfile: "Balanced, aromatic, nutty, lightly sweet and earthy with zero heavy cream.",
    spiceLevel: 2,
    howToOrder:
      "Ask for the 'Niramish Thali' (traditional veg platter) or pair Shukto + Dhokar Dalna + Bhaja Moong Dal with steamed rice.",
    priceRange: "₹280 – ₹550",
    avgPriceInr: 390,
    isVegetarian: true,
    vegAlternative: "100% vegetarian (confirm onion/garlic preference if strictly niramish).",
    hygieneNote: "Freshly cooked in established sit-down Bengali dining rooms.",
    allergens: ["Mustard", "Dairy (ghee)", "Gluten (optional luchi)"],
    intents: ["vegetarian", "authentic", "budget-500", "rainy", "solo"],
    image: "/images/kosha-mangsho-luchi.jpg",
    verified: true,
    spots: [
      {
        eateryId: "ea-kasturi",
        priceInr: 320,
        orderTip: "Order Dhokar Dalna (lentil cakes), Shukto, and Bhaja Moong Dal with rice.",
      },
      {
        eateryId: "ea-6-ballygunge",
        priceInr: 520,
        orderTip: "Ask for their seasonal vegetarian thali in the quiet heritage bungalow.",
      },
    ],
  },
  {
    id: "ds-luchi-aloor-dum",
    slug: "luchi-chholar-dal-aloor-dum",
    name: "Luchi, Chholar Dal & Aloor Dum",
    bengaliName: "লুচি, ছোলার ডাল ও আলুর দম",
    category: "Bengali classic",
    mealType: "main",
    shortDescription:
      "Cloud-puffed golden flatbreads served with coconut-studded Bengal gram dal and gently spiced baby potatoes.",
    culturalSignificance:
      "The undisputed comfort meal of Bengali weekends, winter mornings, and festive Puja lunches across Kolkata — deeply satisfying and naturally vegetarian.",
    tasteProfile: "Warm, comforting, subtly sweet from coconut and cardamom, rich with toasted cumin.",
    spiceLevel: 2,
    howToOrder:
      "Tear a piece of puffed luchi while warm and scoop up thick chholar dal alongside spiced potato gravy.",
    priceRange: "₹140 – ₹320",
    avgPriceInr: 220,
    isVegetarian: true,
    vegAlternative: "100% vegetarian (ask if cooked without onion/garlic for strictly satvik style).",
    hygieneNote: "Fried fresh to order at heritage cafés and Bengali restaurants.",
    allergens: ["Gluten (wheat)", "Dairy (ghee optional)"],
    intents: ["vegetarian", "budget-500", "authentic", "solo"],
    image: "/images/kosha-mangsho-luchi.jpg",
    verified: true,
    spots: [
      {
        eateryId: "ea-balwant-singh",
        priceInr: 180,
        orderTip: "Pair warm Hing Kochuri or Luchi & Aloor Dum with a clay cup of kesar chai.",
      },
      {
        eateryId: "ea-kasturi",
        priceInr: 260,
        orderTip: "Order Luchi with Chholar Dal (with fried coconut slivers) for a hearty lunch or dinner.",
      },
    ],
  },
];

export const TRAILS: Trail[] = [
  {
    id: "tr-north-heritage",
    slug: "north-kolkata-heritage-trail",
    name: "North Kolkata Heritage Trail",
    theme: "Architecture, Artisans & Riverfront",
    summary:
      "A gentle morning walk linking Tagore's ancestral home, faded courtyard mansions, Kumartuli clay studios, and century-old cabin cutlets.",
    duration: "3.5 hours",
    distanceKm: 3.4,
    color: "#B84A2D",
    bestStartTime: "7:30 AM",
    verified: true,
    stops: [
      {
        name: "Kumartuli Potters' Quarter",
        note: "Begin while artisans shape wet Hooghly clay in quiet morning light.",
        lat: 22.6004,
        lng: 88.3612,
        type: "culture",
      },
      {
        name: "Mitra Cafe (Shobhabazar)",
        note: "Pause for a quick tea or landmark Fish Kabiraji cutlet later in the day.",
        lat: 22.5964,
        lng: 88.3665,
        type: "food",
      },
      {
        name: "Jorasanko Thakurbari",
        note: "Step inside Tagore's ochre courtyard mansion before noon crowds.",
        lat: 22.5852,
        lng: 88.3592,
        type: "heritage",
      },
      {
        name: "Marble Palace",
        note: "End amid chandeliers, Belgian glass, and shaded garden palms (closed Mon & Thu).",
        lat: 22.5823,
        lng: 88.3602,
        type: "photo",
      },
    ],
  },
  {
    id: "tr-biryani-sweet",
    slug: "kolkata-biryani-and-mishti-trail",
    name: "Kolkata Biryani & Mishti Trail",
    theme: "Food Discovery",
    summary:
      "Trace Kolkata's most delicious obsession — from fragrant Awadhi-Bengal rice and Park Street grills to baked rosogolla and evening puchka.",
    duration: "4 hours",
    distanceKm: 5.8,
    color: "#D9911E",
    bestStartTime: "12:30 PM",
    verified: true,
    stops: [
      {
        name: "Arsalan (Park Circus)",
        note: "Start with fragrant mutton biryani and its iconic golden aloo.",
        lat: 22.5419,
        lng: 88.3666,
        type: "food",
      },
      {
        name: "Peter Cat (Park Street)",
        note: "Walk off lunch on Park Street or drop in for an iconic Chelo Kebab.",
        lat: 22.5535,
        lng: 88.3522,
        type: "food",
      },
      {
        name: "Balaram Mullick Sweets",
        note: "Warm baked rosogolla and seasonal nolen gur sandesh.",
        lat: 22.5332,
        lng: 88.3471,
        type: "food",
      },
      {
        name: "Vivekananda Park Puchka",
        note: "Wrap up at sunset with crisp tangy puchkas.",
        lat: 22.5159,
        lng: 88.3551,
        type: "food",
      },
    ],
  },
  {
    id: "tr-tagore-books",
    slug: "tagore-and-college-street-trail",
    name: "Tagore & College Street Trail",
    theme: "Literature, Coffee & Adda",
    summary:
      "Follow Kolkata's intellectual pulse through rare book arcades, vaulted coffee halls, and heritage courtyards.",
    duration: "3 hours",
    distanceKm: 2.2,
    color: "#2F5A54",
    bestStartTime: "10:30 AM",
    verified: true,
    stops: [
      {
        name: "Jorasanko Thakurbari",
        note: "Explore Tagore's birth home and Bengal Renaissance galleries.",
        lat: 22.5852,
        lng: 88.3592,
        type: "heritage",
      },
      {
        name: "College Street (Boi Para)",
        note: "Browse second-hand editions tucked along the tram line.",
        lat: 22.5764,
        lng: 88.3638,
        type: "culture",
      },
      {
        name: "Indian Coffee House",
        note: "Claim an upstairs balcony table for unhurried bhaar chai & adda.",
        lat: 22.5761,
        lng: 88.3636,
        type: "food",
      },
    ],
  },
  {
    id: "tr-river-dawn",
    slug: "chinatown-and-river-dawn-trail",
    name: "Chinatown & River Dawn Trail",
    theme: "Early Morning Photography",
    summary:
      "Catch Kolkata at its most cinematic — sunrise dumplings, wholesale marigold mountains, and river silence.",
    duration: "3 hours",
    distanceKm: 3.1,
    color: "#5C4766",
    bestStartTime: "6:00 AM",
    verified: true,
    stops: [
      {
        name: "Tiretta Bazar Morning Stalls",
        note: "Steamed sui mai and fish-ball soup as the lane wakes.",
        lat: 22.5728,
        lng: 88.3549,
        type: "food",
      },
      {
        name: "St. John's Church",
        note: "Quiet neoclassical courtyard just minutes from the river.",
        lat: 22.5706,
        lng: 88.3471,
        type: "heritage",
      },
      {
        name: "Mullick Ghat Flower Market",
        note: "Golden light through baskets of marigolds below Howrah Bridge.",
        lat: 22.5831,
        lng: 88.3477,
        type: "ghat",
      },
    ],
  },
  {
    id: "tr-puja-north",
    slug: "durga-puja-north-zone",
    name: "Durga Puja — North Heritage Zone",
    theme: "Seasonal Festival · Bonedi Bari & Pandals",
    summary:
      "Annual autumn hopping loop linking historic household pujas (bonedi bari) and iconic North Kolkata barowari pandals along the Blue Line Metro.",
    duration: "4–5 hours (autumn festival only)",
    distanceKm: 4.1,
    color: "#B84A2D",
    bestStartTime: "6:30 AM (bonedi bari) or 4:30 PM",
    verified: true,
    stops: [
      {
        name: "Shobhabazar Rajbari",
        note: "Historic 1757 household courtyard puja — quietest between 7 AM and 10 AM.",
        lat: 22.5967,
        lng: 88.3669,
        type: "heritage",
      },
      {
        name: "Baghbazar Sarbojanin",
        note: "One of Kolkata's oldest community pujas known for traditional 'ekchala' artistry.",
        lat: 22.6044,
        lng: 88.3665,
        type: "culture",
      },
      {
        name: "Kumartuli Park",
        note: "Steps from the idol-makers' lanes — typically dramatic thematic installations.",
        lat: 22.6001,
        lng: 88.3609,
        type: "culture",
      },
      {
        name: "College Square Puja",
        note: "Famous for luminous mirror-like reflections across the College Square tank.",
        lat: 22.5754,
        lng: 88.3632,
        type: "photo",
      },
    ],
  },
  {
    id: "tr-puja-south",
    slug: "durga-puja-south-zone",
    name: "Durga Puja — South Art Zone",
    theme: "Seasonal Festival · Contemporary Pandals",
    summary:
      "Walkable South Kolkata cluster near Kalighat and Rabindra Sarobar Metro hubs showcasing architectural theme pandals.",
    duration: "4 hours (autumn festival only)",
    distanceKm: 3.8,
    color: "#943920",
    bestStartTime: "3:30 PM (before peak night queues)",
    verified: true,
    stops: [
      {
        name: "Deshapriya Park",
        note: "Major South Kolkata landmark junction — check police entry barricades on arrival.",
        lat: 22.5179,
        lng: 88.3536,
        type: "culture",
      },
      {
        name: "Ballygunge Cultural Association",
        note: "Celebrated for thoughtful contemporary installations and lighting.",
        lat: 22.5194,
        lng: 88.3637,
        type: "culture",
      },
      {
        name: "Ekdalia Evergreen Club",
        note: "Classic grand architectural replica pandal drawing crowds from dusk onward.",
        lat: 22.5189,
        lng: 88.3662,
        type: "photo",
      },
    ],
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: "ex-dawn-river",
    slug: "hooghly-dawn-flower-walk",
    title: "Hooghly Dawn: Flower Market & Ferry Walk",
    category: "Photography & River",
    summary:
      "Join a local documentary photographer from Mullick Ghat's marigold chaos to a quiet wooden boat crossing beneath Howrah Bridge.",
    duration: "2.5 hours",
    priceInr: 1800,
    neighborhoodId: "nb-riverfront",
    hostType: "Local photographer",
    intents: ["authentic", "solo", "6-hours"],
    image: "/images/howrah-ghat.jpg",
    status: "pilot",
  },
  {
    id: "ex-north-food",
    slug: "north-kolkata-cabin-food-walk",
    title: "Old Cabin & Street Food Walk in North Kolkata",
    category: "Food experiences",
    summary:
      "Taste five iconic bites across 100-year-old cabin eateries, sweet shops, and terracotta chai stalls with stories of every dish.",
    duration: "3 hours",
    priceInr: 2200,
    neighborhoodId: "nb-north",
    hostType: "Food historian",
    intents: ["authentic", "solo", "vegetarian"],
    image: "/images/puchka-streetfood.jpg",
    status: "pilot",
  },
  {
    id: "ex-kumartuli-clay",
    slug: "kumartuli-artisan-studio-visit",
    title: "Behind the Clay: Kumartuli Studio Morning",
    category: "Art & craft",
    summary:
      "Meet a third-generation idol-making family in their workshop and learn how river silt, straw, and bamboo become sculpture.",
    duration: "2 hours",
    priceInr: 1600,
    neighborhoodId: "nb-north",
    hostType: "Master artisan & interpreter",
    intents: ["authentic", "quiet", "solo"],
    image: "/images/kumartuli-potters.jpg",
    status: "waitlist",
  },
  {
    id: "ex-adda-books",
    slug: "college-street-adda-and-books",
    title: "Boi Para, Rare Prints & Coffee House Adda",
    category: "Local life",
    summary:
      "Hunt for out-of-print editions with a Bengali literature graduate, ending over bhaar chai and conversation above College Street.",
    duration: "2.5 hours",
    priceInr: 1400,
    neighborhoodId: "nb-college-st",
    hostType: "Local writer",
    intents: ["rainy", "solo", "quiet"],
    image: "/images/college-street-adda.jpg",
    status: "waitlist",
  },
];

export const EVENTS: CityEvent[] = [
  {
    id: "ev-ghat-jazz",
    slug: "acoustic-evening-prinsep",
    title: "Evening Music at Princep Ghat (Seasonal)",
    category: "Music & concerts",
    timeframe: "weekend",
    dateLabel: "Seasonal winter evenings · confirm schedule",
    venue: "Princep Ghat Lawn Pavilion",
    address: "Strand Road, Hastings, Kolkata",
    organizer: "Informal riverside cultural gatherings",
    verificationStatus: "sample_guide",
    lastVerified: "2026-12-30",
    neighborhoodId: "nb-riverfront",
    priceLabel: "Usually free public lawn",
    summary: "Illustrative listing: winter evenings along Princep Ghat frequently draw casual acoustic musicians and sunset visitors.",
    lat: 22.5562,
    lng: 88.3324,
    verificationNote: "Sample guide item — no fixed ticketed organizer. Confirm any scheduled concert via local cultural listings before visiting.",
  },
  {
    id: "ev-ray-retro",
    slug: "satyajit-ray-restored-screening",
    title: "Film Screenings at Nandan Cinema",
    category: "Theatre & cinema",
    timeframe: "weekly",
    dateLabel: "Daily / weekly shows · check box office",
    venue: "Nandan Cinema Complex",
    address: "1/1 AJC Bose Road, Rabindra Sadan, Kolkata",
    organizer: "Nandan (West Bengal Film Centre)",
    sourceUrl: "https://wbtourism.gov.in",
    verificationStatus: "sample_guide",
    lastVerified: "2026-12-30",
    neighborhoodId: "nb-bhawanipore",
    priceLabel: "Nominal ticket (verify at counter)",
    summary: "Kolkata's beloved public film centre hosts regular Bengali classics, retrospectives, and international festival cinema.",
    lat: 22.5416,
    lng: 88.3471,
    verificationNote: "Illustrative recurring programme — exact film titles & showtimes change weekly. Confirm directly at Nandan before travelling.",
  },
  {
    id: "ev-heritage-sketch",
    slug: "sunday-urban-sketch-north",
    title: "Morning Urban Sketching in North Kolkata",
    category: "Workshops",
    timeframe: "weekend",
    dateLabel: "Occasional Sunday mornings",
    venue: "Shobhabazar Heritage Lanes",
    address: "Near Shobhabazar Sutanuti Metro Gate 2",
    organizer: "Independent local sketching collectives",
    verificationStatus: "sample_guide",
    lastVerified: "2026-12-30",
    neighborhoodId: "nb-north",
    priceLabel: "Free (self-guided or community meet)",
    summary: "Illustrative listing: bring a sketchbook between 7:30–10:00 AM to capture louvered windows, courtyards, and morning chai stalls.",
    lat: 22.5974,
    lng: 88.3661,
    verificationNote: "No live dated meetup confirmed for this week. Enjoy solo anytime or follow local Kolkata urban sketcher chapters.",
  },
  {
    id: "ev-terracotta-expo",
    slug: "bengal-modern-art-exhibition",
    title: "Rotating Exhibitions at Academy of Fine Arts",
    category: "Art exhibitions",
    timeframe: "weekly",
    dateLabel: "Typically Tue–Sun · confirm hours",
    venue: "Academy of Fine Arts",
    address: "2 Cathedral Road, next to St. Paul's Cathedral",
    organizer: "Academy of Fine Arts Kolkata",
    verificationStatus: "sample_guide",
    lastVerified: "2026-12-30",
    neighborhoodId: "nb-park-st",
    priceLabel: "Usually free gallery entry",
    summary: "Long-running multi-gallery art complex displaying contemporary sculptors, printmakers, and regional exhibitions.",
    lat: 22.5441,
    lng: 88.3484,
    verificationNote: "Gallery rosters rotate frequently; confirm current exhibition dates directly with the Academy before travelling.",
  },
  {
    id: "ev-book-fair",
    slug: "little-magazine-popup-market",
    title: "Winter Literary & Book Fair Season",
    category: "Cultural festivals",
    timeframe: "seasonal",
    dateLabel: "Annual winter season (typically Jan–Feb)",
    venue: "College Square / Central Park Salt Lake",
    address: "College Street & Salt Lake Boi Mela Prangan",
    organizer: "Publishers & Booksellers Guild (official dates published annually)",
    verificationStatus: "sample_guide",
    lastVerified: "2026-12-30",
    neighborhoodId: "nb-college-st",
    priceLabel: "Free entry (varies by pop-up)",
    summary: "Winter brings Kolkata's celebrated International Book Fair, little-magazine pavilions, poetry readings, and independent zine stalls.",
    lat: 22.5754,
    lng: 88.3632,
    verificationNote: "Seasonal overview — check the Publishers & Booksellers Guild's official announcement for confirmed annual dates.",
  },
];

export const BEYOND_DESTINATIONS: BeyondDestination[] = [
  {
    id: "by-chandannagar",
    slug: "chandannagar",
    name: "Chandannagar",
    tripType: "half-day",
    distanceLabel: "45 km north",
    travelTime: "1 hr 15 min by train / car",
    theme: "French colonial heritage & river strand",
    summary:
      "A breezy riverside promenade lined with faded pastel French villas, a quiet museum, and legendary jalbhora sandesh.",
    howToReach: "Take a Bandel local train from Howrah Station (get down at Chandannagar) and walk or take a short toto east to the Strand.",
    departureHub: "Howrah Station (Eastern Railway Suburban)",
    returnGuidance: "Frequent local trains run back to Howrah until late evening (confirm last departure on NTES / Where Is My Train app).",
    highlights: [
      "The Chandannagar Strand — one of the quietest tree-lined river walks in Bengal.",
      "Institut de Chandernagor (Dupleix's Palace) museum — note Monday/holiday closures.",
      "Sacred Heart Church and authentic jalbhora talshansh sandesh from Surya Modak.",
    ],
    alternativeNote: "If you prefer staying inside Kolkata, swap for St. John's Church + Princep Ghat at dusk.",
    bestSeason: "Oct – Mar",
    image: "/images/st-johns-church.jpg",
  },
  {
    id: "by-santiniketan",
    slug: "santiniketan",
    name: "Santiniketan",
    tripType: "weekend",
    distanceLabel: "165 km northwest",
    travelTime: "2 hr 45 min by train",
    theme: "Tagore, red-earth art & open-air campus",
    summary:
      "Founded by Tagore as an open-air university amid red-soil groves, weekend craft haats, and Baul folk songs.",
    howToReach: "Morning express/Shatabdi trains from Howrah Station to Bolpur Shantiniketan (BHP), then a short toto ride.",
    departureHub: "Howrah Station (BHP — Bolpur Shantiniketan)",
    returnGuidance: "Book afternoon/evening return express tickets well ahead on IRCTC — weekends sell out early.",
    highlights: [
      "Visva-Bharati campus & Kala Bhavana sculptural gardens (check Wednesday weekly closure).",
      "Sonajhuri Saturday Haat — handmade textiles, kantha, dokra craft & Baul music.",
      "Kopai river landscape and quiet red-earth cycling lanes.",
    ],
    alternativeNote: "Short on time? Visit Jorasanko Thakurbari in North Kolkata for Tagore's birthplace without leaving the city.",
    bestSeason: "Nov – Feb",
    image: "/images/college-street-adda.jpg",
  },
  {
    id: "by-bishnupur",
    slug: "bishnupur",
    name: "Bishnupur",
    tripType: "full-day",
    distanceLabel: "140 km west",
    travelTime: "3 hr by train / road",
    theme: "17th-century terracotta temples & silk",
    summary:
      "Intricately carved brick temples glowing burnt-orange at sunset, alongside Baluchari silk weavers.",
    howToReach: "Direct morning trains from Howrah or Shalimar to Bishnupur, or hire a car for a relaxed dawn departure.",
    departureHub: "Howrah / Shalimar Station (VSU — Bishnupur)",
    returnGuidance: "Allow a full day (6 AM – 8 PM) or stay overnight if driving to avoid highway fatigue after dark.",
    highlights: [
      "Rasmancha, Jor Bangla, and Madanmohan terracotta temples (ASI-protected; buy combo ticket).",
      "Baluchari silk handloom weaving clusters.",
      "Golden-hour brick reflections with far fewer crowds than North India's temple circuits.",
    ],
    alternativeNote: "Prefer shorter transit? Choose Chandannagar for a breezy half-day heritage loop.",
    bestSeason: "Oct – Feb",
    image: "/images/north-kolkata.jpg",
  },
  {
    id: "by-sundarbans",
    slug: "sundarbans",
    name: "Sundarbans",
    tripType: "extended",
    distanceLabel: "100 km + boat",
    travelTime: "Overnight recommended (2–3 days)",
    theme: "UNESCO mangrove wilderness & river safari",
    summary:
      "Quiet tidal creeks, birdlife, and the world's largest mangrove forest. Never rush this as a single day trip.",
    howToReach: "Drive or take the train to Canning / Godkhali ferry jetty, then board a licensed mangrove eco-lodge boat.",
    departureHub: "Sealdah South (Canning line) → Godkhali Jetty",
    returnGuidance: "Plan at least 2 days / 1 night (ideally 2 nights). Return road transfers to Kolkata take 3–4 hours after disembarking.",
    highlights: [
      "Forest-permitted boat safaris through narrow mangrove creeks at sunrise.",
      "Watchtowers at Sajnekhali, Sudhanyakhali & Dobanki.",
      "Kingfishers, estuarine crocodiles, spotted deer, and occasional rare Royal Bengal Tiger sightings.",
    ],
    alternativeNote: "Never book an aggressive 1-day Sundarbans dash — you will spend ~8 hours in transit for barely 2 hours on the river.",
    bestSeason: "Nov – Feb",
    image: "/images/howrah-ghat.jpg",
  },
];

export const STORIES: Story[] = [
  {
    id: "st-adda",
    slug: "the-art-of-doing-nothing-adda",
    series: "One Street, One Story",
    title: "The art of doing nothing: Kolkata's adda culture",
    excerpt:
      "Why a ₹20 terracotta cup of tea buys you two uninterrupted hours of cinema debates, politics, and quiet belonging.",
    readTime: "4 min read",
    author: "Ananya Sen",
    role: "Cultural Editor",
    neighborhoodId: "nb-college-st",
    image: "/images/college-street-adda.jpg",
    takeaway: "Order one cup, put your phone away, and let an afternoon move at Kolkata's pace.",
    body: [
      "In most big cities, lingering over a single tea after your cup goes empty draws an impatient glance from the waiter. In Kolkata, lingering is the entire point. The word 'adda' has no exact English translation — it sits somewhere between a philosophical salon, neighbourhood gossip, and pure affection for unhurried company.",
      "Walk up the worn staircase to Indian Coffee House on College Street at 4 PM and you will feel the room humming before you see a free chair. Under spinning high ceiling fans, retired professors trade footnotes with college students debating French New Wave cinema, cricket selectors, and local poetry journals.",
      "The genius of adda is that it requires almost zero money. A clay bhaar of spiced cha costs less than a bus ride, yet it purchases an informal membership card to the city's living room. On street corners known as 'roks' — narrow stone ledges outside old North Kolkata homes — neighbours have convened at dusk for generations.",
      "For a first-time visitor, the easiest way to experience adda is simple: step off the tourist checklist for ninety minutes, sit by a window at College Street or near a Bhawanipore chai stall at dusk, and simply listen. Kolkata reveals itself fastest when you stop trying to rush through it.",
    ],
  },
  {
    id: "st-potato",
    slug: "why-kolkata-biryani-has-a-potato",
    series: "Eat Like a Bengali",
    title: "How an exiled Nawab turned a humble potato into icon status",
    excerpt:
      "The 1856 story behind the golden aloo that separates Kolkata biryani from every other pot in South Asia.",
    readTime: "5 min read",
    author: "Ritwik Das",
    role: "Food Editor",
    neighborhoodId: "nb-bhawanipore",
    image: "/images/kolkata-biryani.jpg",
    takeaway: "Never dismiss the aloo — in Kolkata biryani, it is the quiet star that absorbs every drop of saffron and spice.",
    body: [
      "First-time visitors from Hyderabad or Lucknow often stare suspiciously at their plate of Kolkata biryani. Sitting proudly beside the long-grained saffron rice and slow-cooked mutton is a large, whole, golden-yellow potato. To purists elsewhere, it looks like filler. To Kolkatans, leaving it out is practically heresy.",
      "The story begins in 1856, when the British annexed Awadh and exiled Nawab Wajid Ali Shah to Metiabruz on Kolkata's southern riverfront. The Nawab arrived with an enormous retinue of royal khansamas (chefs), musicians, and poets — and a much smaller pension than the royal kitchens of Lucknow once commanded.",
      "Potatoes were still an exotic, prized luxury in mid-19th-century Bengal. Royal cooks began braising whole potatoes in saffron, kewra water, rose essence, and slow-simmered meat stock so they could stretch meat portions without sacrificing richness. As the potato softened inside the sealed handi, it drank up every floral note of the pot.",
      "Over the next century, Kolkata biryani evolved its own unmistakable voice: gentler in chilli heat than southern styles, deeply aromatic with sweet nutmeg and rose, and impossibly comforting. Order it with a side of mutton chaap, tear open the aloo first, and you will understand why the city refuses to eat it any other way.",
    ],
  },
  {
    id: "st-north-dawn",
    slug: "the-kolkata-nobody-shows-you-dawn",
    series: "The Kolkata Nobody Shows You",
    title: "Before 7 AM: Inside the quiet ritual of North Kolkata's lanes",
    excerpt:
      "Long before taxis honk, wooden shutters fold back, brass bells ring, and clay artisans step into soft river light.",
    readTime: "4 min read",
    author: "Debanjan Roy",
    role: "Documentary Photographer",
    neighborhoodId: "nb-north",
    image: "/images/north-kolkata.jpg",
    takeaway: "Set your alarm for 5:45 AM once — North Kolkata before traffic feels like stepping back sixty years.",
    body: [
      "By 10 AM, Kolkata feels loud, glorious, and overwhelming. Horns echo between colonial facades, crowds spill past tram tracks, and the afternoon heat flattens every shadow. Yet the same streets four hours earlier belong to another world entirely.",
      "Start at Mullick Ghat flower market just after sunrise. Orange and yellow marigold garlands hang ten feet high beneath the riveted steel underside of Howrah Bridge. Steam lifts off kettles while riverboats unload sacks of jasmine pulled across from the western bank.",
      "Walk north into Kumartuli before 8 AM and you catch clay idol-makers sweeping straw from narrow brick alleys as skylights drop soft amber beams onto unfinished Durga faces. A few corners south, wooden green shutters fold back in unison across Shobhabazar mansions, revealing courtyards swept wet with morning water.",
      "This is the secret every local knows: Kolkata rewards early risers more generously than almost any metropolis in India. Walk gently, greet shopkeepers with a soft 'Nomoshkar', take your first chai out of warm clay, and you will meet the real heartbeat of the city before the rush begins.",
    ],
  },
];

export const PRACTICAL_GUIDE = [
  {
    title: "Airport to City (CCU)",
    detail:
      "Skip touts inside the terminal. Use the official prepaid yellow taxi counter or book Uber / Ola from the designated Arrivals pick-up zone (₹350–₹650 to Park Street; 40–75 min depending on traffic).",
  },
  {
    title: "Getting Around & Metro",
    detail:
      "The Kolkata Metro (Blue Line north–south & Green Line under the Hooghly to Howrah) is the fastest way to skip traffic. Buy QR tickets via counter or Metro Ride app (₹10–₹25).",
  },
  {
    title: "Yellow Taxis, Autos & Ferries",
    detail:
      "Shared autos run fixed cheap routes (cash only, ₹10–₹20). For yellow taxis, insist on the meter or use Uber/Ola/inDrive. Cross the Hooghly on wooden ferries from Babughat or Fairlie Ghat for ₹6–₹10.",
  },
  {
    title: "Payments & Cash Reality",
    detail:
      "Cards and UPI work widely at cafés and restaurants, but small ₹20/₹50/₹100 notes are essential for puchkas, clay-cup chai, ferries, church donations, and College Street stalls. International cards rarely link to UPI without a tourist wallet.",
  },
  {
    title: "Best Season & Weather",
    detail:
      "November to February offers crisp, golden 14–26°C days. Mid-October hosts Durga Puja (book stays 4+ months ahead). April–May brings intense heat; June–September brings monsoon showers — pack an umbrella and quick-dry shoes.",
  },
  {
    title: "Temple & Cultural Etiquette",
    detail:
      "Remove footwear before entering temples, Tagore's preserved rooms, and some bonedi bari courtyards. Ask politely before photographing artisans in Kumartuli or individuals in prayer. Modest shoulders/knees are appreciated inside religious sites.",
  },
  {
    title: "Water, Food Safety & Comfort",
    detail:
      "Stick to sealed bottled water (check cap seal). Busy street stalls with constant turnover are generally safest — say 'kom jhaal' for milder chilli heat. Heritage shops and sit-down Bengali dining rooms are welcoming for sensitive stomachs.",
  },
  {
    title: "Safety & Common Scams",
    detail:
      "Kolkata is widely regarded as one of India's friendliest major cities, and Central/Park Street stay lively until 10:30 PM. Always agree on boat prices at Princep Ghat before boarding, verify museum closed days (usually Mondays), and avoid unverified ticket helpers outside monuments.",
  },
  {
    title: "Emergency Numbers",
    detail:
      "National Emergency: 112 · Police: 100 · Ambulance: 108 · Fire: 101 · Women's Helpline: 1091 · India Tourist Helpline (24×7): 1363.",
  },
];

export function getNeighborhoodById(id: string) {
  return NEIGHBORHOODS.find((n) => n.id === id);
}

export function getNeighborhoodBySlug(slug: string) {
  return NEIGHBORHOODS.find((n) => n.slug === slug);
}

export function getEateryById(id: string) {
  return EATERIES.find((e) => e.id === id);
}

export function getEateryBySlug(slug: string) {
  return EATERIES.find((e) => e.slug === slug);
}

export function getPlaceBySlug(slug: string) {
  return PLACES.find((p) => p.slug === slug);
}

export function getDishBySlug(slug: string) {
  return DISHES.find((d) => d.slug === slug);
}

export function getStoryBySlug(slug: string) {
  return STORIES.find((s) => s.slug === slug);
}

export function getBeyondBySlug(slug: string) {
  return BEYOND_DESTINATIONS.find((b) => b.slug === slug);
}
