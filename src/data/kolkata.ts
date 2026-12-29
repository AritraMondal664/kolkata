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
  lat: number;
  lng: number;
  hours: string;
  closedOn: string | null;
  entryFee: string;
  priceLevel: 0 | 1 | 2 | 3;
  durationMinutes: number;
  bestTime: string;
  isIndoor: boolean;
  isFree: boolean;
  isHiddenGem: boolean;
  accessibility: string;
  intents: string[];
  image: string;
  verified: boolean;
}

export interface Eatery {
  id: string;
  slug: string;
  name: string;
  style: string;
  neighborhoodId: string;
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
  timeframe: "today" | "tomorrow" | "weekend" | "month";
  dateLabel: string;
  venue: string;
  neighborhoodId: string;
  priceLabel: string;
  summary: string;
  lat: number;
  lng: number;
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
}

export interface IntentPill {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  href: string;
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
    metroStation: "Shobhabazar Sutanuti / Girish Park",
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
    metroStation: "Mahatma Gandhi Road / Central",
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
    metroStation: "Park Street / Maidan",
    image: "/images/victoria-memorial.jpg",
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
    metroStation: "Central / Chandni Chowk",
    image: "/images/hero-kolkata.jpg",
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
    metroStation: "Howrah / Mahakaran",
    image: "/images/howrah-ghat.jpg",
    verified: true,
  },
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
    lat: 22.5448,
    lng: 88.3426,
    hours: "10:00 AM – 6:00 PM (Gardens 5:30 AM – 6:15 PM)",
    closedOn: "Mondays & national holidays",
    entryFee: "₹50 Indian / ₹500 Foreign (₹20 gardens)",
    priceLevel: 1,
    durationMinutes: 90,
    bestTime: "4:00 PM – 5:45 PM",
    isIndoor: true,
    isFree: false,
    isHiddenGem: false,
    accessibility: "Flat garden paths and ramps at North Gate; elevator to upper galleries.",
    intents: ["6-hours", "rainy", "solo", "romantic"],
    image: "/images/victoria-memorial.jpg",
    verified: true,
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
    lat: 22.5831,
    lng: 88.3477,
    hours: "4:30 AM – 8:00 PM",
    closedOn: null,
    entryFee: "Free",
    priceLevel: 0,
    durationMinutes: 60,
    bestTime: "6:00 AM – 7:30 AM",
    isIndoor: false,
    isFree: true,
    isHiddenGem: false,
    accessibility: "Uneven stone steps and crowded lanes; wear sturdy closed shoes.",
    intents: ["6-hours", "authentic", "budget-500", "solo"],
    image: "/images/howrah-ghat.jpg",
    verified: true,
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
    lat: 22.6004,
    lng: 88.3612,
    hours: "7:00 AM – 7:00 PM",
    closedOn: null,
    entryFee: "Free (ask before close-up portraits; photography pass during peak Puja)",
    priceLevel: 0,
    durationMinutes: 75,
    bestTime: "8:00 AM – 10:30 AM",
    isIndoor: false,
    isFree: true,
    isHiddenGem: true,
    accessibility: "Narrow lanes with occasional drainage grates; best on foot.",
    intents: ["authentic", "budget-500", "quiet", "solo"],
    image: "/images/durga-puja.jpg",
    verified: true,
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
    lat: 22.5852,
    lng: 88.3592,
    hours: "10:30 AM – 5:00 PM",
    closedOn: "Mondays",
    entryFee: "₹20 Indian / ₹150 Foreign",
    priceLevel: 1,
    durationMinutes: 75,
    bestTime: "10:30 AM – 12:30 PM",
    isIndoor: true,
    isFree: false,
    isHiddenGem: false,
    accessibility: "Ground floor courtyard accessible; upper galleries via narrow stairs.",
    intents: ["authentic", "rainy", "quiet", "solo"],
    image: "/images/north-kolkata.jpg",
    verified: true,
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
    lat: 22.5764,
    lng: 88.3638,
    hours: "10:30 AM – 7:30 PM",
    closedOn: "Sundays (most stalls)",
    entryFee: "Free to browse",
    priceLevel: 0,
    durationMinutes: 90,
    bestTime: "3:00 PM – 5:30 PM",
    isIndoor: false,
    isFree: true,
    isHiddenGem: false,
    accessibility: "Busy pavements with tram tracks; take care crossing.",
    intents: ["authentic", "budget-500", "solo", "6-hours"],
    image: "/images/college-street-adda.jpg",
    verified: true,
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
    lat: 22.5482,
    lng: 88.3596,
    hours: "10:00 AM – 5:00 PM",
    closedOn: null,
    entryFee: "₹20",
    priceLevel: 1,
    durationMinutes: 45,
    bestTime: "10:00 AM – 11:30 AM",
    isIndoor: false,
    isFree: false,
    isHiddenGem: true,
    accessibility: "Mostly level brick paths with shaded seating.",
    intents: ["quiet", "romantic", "budget-500", "solo"],
    image: "/images/north-kolkata.jpg",
    verified: true,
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
    lat: 22.5562,
    lng: 88.3324,
    hours: "Open 24 hours",
    closedOn: null,
    entryFee: "Free (boats ~₹300–500 negotiated)",
    priceLevel: 0,
    durationMinutes: 60,
    bestTime: "5:00 PM – 6:30 PM",
    isIndoor: false,
    isFree: true,
    isHiddenGem: false,
    accessibility: "Flat promenade; steps down to wooden boats.",
    intents: ["6-hours", "romantic", "budget-500", "solo"],
    image: "/images/howrah-ghat.jpg",
    verified: true,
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
    lat: 22.5579,
    lng: 88.3511,
    hours: "10:00 AM – 6:00 PM",
    closedOn: "Mondays",
    entryFee: "₹75 Indian / ₹500 Foreign",
    priceLevel: 1,
    durationMinutes: 120,
    bestTime: "11:00 AM – 2:00 PM",
    isIndoor: true,
    isFree: false,
    isHiddenGem: false,
    accessibility: "Ramps and lifts across main wings.",
    intents: ["rainy", "solo", "quiet"],
    image: "/images/victoria-memorial.jpg",
    verified: true,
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
    lat: 22.5706,
    lng: 88.3471,
    hours: "9:00 AM – 4:30 PM",
    closedOn: null,
    entryFee: "₹20",
    priceLevel: 1,
    durationMinutes: 40,
    bestTime: "9:30 AM – 11:00 AM",
    isIndoor: true,
    isFree: false,
    isHiddenGem: true,
    accessibility: "Level garden walkway and low entrance steps.",
    intents: ["quiet", "rainy", "budget-500"],
    image: "/images/hero-kolkata.jpg",
    verified: true,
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
    lat: 22.5823,
    lng: 88.3602,
    hours: "10:00 AM – 4:00 PM",
    closedOn: "Mondays & Thursdays",
    entryFee: "Free (free permit required from West Bengal Tourism office)",
    priceLevel: 0,
    durationMinutes: 60,
    bestTime: "10:30 AM – 12:00 PM",
    isIndoor: true,
    isFree: true,
    isHiddenGem: true,
    accessibility: "Courtyard level; photography prohibited inside.",
    intents: ["authentic", "quiet", "rainy", "budget-500"],
    image: "/images/north-kolkata.jpg",
    verified: true,
  },
];

export const EATERIES: Eatery[] = [
  {
    id: "ea-arsalan",
    slug: "arsalan-park-circus",
    name: "Arsalan (Park Circus)",
    style: "Mughlai & Biryani institution",
    neighborhoodId: "nb-park-st",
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
    id: "ea-indian-coffee-house",
    slug: "indian-coffee-house",
    name: "Indian Coffee House",
    style: "Historic literary café",
    neighborhoodId: "nb-college-st",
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
    id: "ea-peter-cat",
    slug: "peter-cat-park-street",
    name: "Peter Cat",
    style: "Park Street classic dining",
    neighborhoodId: "nb-park-st",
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
    id: "ea-balaram-mullick",
    slug: "balaram-mullick-radharaman-mullick",
    name: "Balaram Mullick & Radharaman Mullick",
    style: "Heritage mishti shop (est. 1885)",
    neighborhoodId: "nb-park-st",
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
    id: "ea-6-ballygunge",
    slug: "6-ballygunge-place",
    name: "6 Ballygunge Place",
    style: "Refined Bengali dining",
    neighborhoodId: "nb-park-st",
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
    id: "ea-tiretta-stalls",
    slug: "tiretta-bazar-morning-stalls",
    name: "Tiretta Bazar Morning Stalls",
    style: "Community street breakfast",
    neighborhoodId: "nb-tiretta",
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
    id: "ea-vivekananda-puchka",
    slug: "vivekananda-park-puchka",
    name: "Vivekananda Park Puchka Lane",
    style: "Street food cluster",
    neighborhoodId: "nb-park-st",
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
    id: "ea-mitra-cafe",
    slug: "mitra-cafe-shobhabazar",
    name: "Mitra Cafe (Shobhabazar)",
    style: "100-year-old cabin eatery",
    neighborhoodId: "nb-north",
    lat: 22.5964,
    lng: 88.3665,
    hours: "1:00 PM – 9:30 PM",
    priceRange: "₹180–₹400",
    whyGo: "Crisp laced Fish Kabiraji and fiery mutton cutlets served in nostalgic tiny booths.",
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
    vegAlternative: "Aloo / Veg Biryani at Arsalan or Shiraz (still cooked with kewra & saffron rice).",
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
    ],
  },
  {
    id: "ds-puchka",
    slug: "puchka",
    name: "Kolkata Puchka",
    bengaliName: "ফুচকা",
    category: "Street food",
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
    ],
  },
  {
    id: "ds-mishti",
    slug: "mishti-doi-and-sandesh",
    name: "Mishti Doi & Sandesh",
    bengaliName: "মিষ্টি দই ও সন্দেশ",
    category: "Sweets & desserts",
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
    image: "/images/college-street-adda.jpg",
    verified: true,
    spots: [
      {
        eateryId: "ea-balaram-mullick",
        priceInr: 65,
        orderTip: "Grab a warm baked rosogolla and a small clay pot of mishti doi.",
      },
    ],
  },
  {
    id: "ds-kosha-mangsho",
    slug: "kosha-mangsho",
    name: "Kosha Mangsho & Luchi",
    bengaliName: "কষা মাংস ও লুচি",
    category: "Bengali classic",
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
    image: "/images/kolkata-biryani.jpg",
    verified: true,
    spots: [
      {
        eateryId: "ea-6-ballygunge",
        priceInr: 620,
        orderTip: "Pair with soft luchi and finish with aam panna or mishti doi.",
      },
    ],
  },
  {
    id: "ds-bhaar-chai",
    slug: "bhaar-chai-and-adda",
    name: "Bhaar Chai & Coffee House",
    bengaliName: "ভাঁড়ের চা ও আড্ডা",
    category: "Historic café",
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
    ],
  },
  {
    id: "ds-chinese-breakfast",
    slug: "tiretta-chinese-breakfast",
    name: "Old Chinatown Breakfast",
    bengaliName: "টেরেটি বাজারের জলখাবার",
    category: "Community cuisine",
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
    image: "/images/puchka-streetfood.jpg",
    verified: true,
    spots: [
      {
        eateryId: "ea-tiretta-stalls",
        priceInr: 150,
        orderTip: "Split a plate of steamed sui mai and a bowl of fish-ball soup.",
      },
    ],
  },
  {
    id: "ds-fish-kabiraji",
    slug: "fish-kabiraji",
    name: "Fish Kabiraji Cutlet",
    bengaliName: "ফিশ কবিরাজি",
    category: "Bengali classic",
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
    image: "/images/puchka-streetfood.jpg",
    verified: true,
    spots: [
      {
        eateryId: "ea-mitra-cafe",
        priceInr: 210,
        orderTip: "Go mid-afternoon before the evening queue forms outside the tiny booths.",
      },
    ],
  },
  {
    id: "ds-chelo-kebab",
    slug: "chelo-kebab",
    name: "Park Street Chelo Kebab",
    bengaliName: "চেলো কাবাব",
    category: "Historic café",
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
    image: "/images/kolkata-biryani.jpg",
    verified: true,
  spots: [
      {
        eateryId: "ea-peter-cat",
        priceInr: 650,
        orderTip: "Arrive at 12:15 PM or 6:45 PM to beat the peak Park Street queue.",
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
        note: "End amid chandeliers, Belgian glass, and shaded garden palms.",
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
    theme: "Flagship Food Discovery",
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
    image: "/images/durga-puja.jpg",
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
    title: "Winter Acoustic Sessions by the River",
    category: "Music & concerts",
    timeframe: "today",
    dateLabel: "Tonight · 6:30 PM",
    venue: "Princep Ghat Lawn Pavilion",
    neighborhoodId: "nb-riverfront",
    priceLabel: "Free entry",
    summary: "Intimate unplugged Bengali folk and indie guitar sets as the bridge lights reflect on the Hooghly.",
    lat: 22.5562,
    lng: 88.3324,
  },
  {
    id: "ev-ray-retro",
    slug: "satyajit-ray-restored-screening",
    title: "Satyajit Ray Restored Print Screening",
    category: "Theatre & cinema",
    timeframe: "tomorrow",
    dateLabel: "Tomorrow · 5:00 PM",
    venue: "Nandan Cinema Complex",
    neighborhoodId: "nb-park-st",
    priceLabel: "₹80–₹150",
    summary: "4K restored screening of Charulata followed by a short discussion with local film archivists.",
    lat: 22.5416,
    lng: 88.3471,
  },
  {
    id: "ev-heritage-sketch",
    slug: "sunday-urban-sketch-north",
    title: "Sunday Urban Sketchers: North Kolkata Lanes",
    category: "Workshops",
    timeframe: "weekend",
    dateLabel: "This Sunday · 7:30 AM",
    venue: "Shobhabazar Courtyard Meet",
    neighborhoodId: "nb-north",
    priceLabel: "Free (bring sketchbook)",
    summary: "Open community sketching morning capturing louvered windows, balconies, and morning chai stalls.",
    lat: 22.5974,
    lng: 88.3661,
  },
  {
    id: "ev-terracotta-expo",
    slug: "bengal-modern-art-exhibition",
    title: "Terracotta to Canvas: Bengal Craft Exhibition",
    category: "Art exhibitions",
    timeframe: "weekend",
    dateLabel: "Sat–Sun · 12:00 PM – 8:00 PM",
    venue: "Academy of Fine Arts",
    neighborhoodId: "nb-park-st",
    priceLabel: "Free entry",
    summary: "Contemporary sculptors and Bankura artisans exhibiting works rooted in river clay and folk geometry.",
    lat: 22.5441,
    lng: 88.3484,
  },
  {
    id: "ev-book-fair",
    slug: "little-magazine-popup-market",
    title: "College Street Little Magazine Pop-Up",
    category: "Cultural festivals",
    timeframe: "month",
    dateLabel: "This Month · Fri–Sun",
    venue: "College Square Perimeter",
    neighborhoodId: "nb-college-st",
    priceLabel: "Free entry",
    summary: "Independent zines, translated poetry chapbooks, and live readings under the banyan trees.",
    lat: 22.5754,
    lng: 88.3632,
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
    bestSeason: "Oct – Mar",
    image: "/images/howrah-ghat.jpg",
  },
  {
    id: "by-santiniketan",
    slug: "santiniketan",
    name: "Santiniketan",
    tripType: "weekend",
    distanceLabel: "165 km northwest",
    travelTime: "2 hr 45 min by Vande Bharat / train",
    theme: "Tagore, red-earth art & open-air campus",
    summary:
      "Founded by Tagore as an open-air university amid red-soil groves, weekend craft haats, and Baul folk songs.",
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
    bestSeason: "Nov – Feb",
    image: "/images/victoria-memorial.jpg",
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
    neighborhoodId: "nb-park-st",
    image: "/images/kolkata-biryani.jpg",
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
  },
];

export const PRACTICAL_GUIDE = [
  {
    title: "Airport to City",
    detail:
      "Use prepaid yellow taxis or app cabs (Uber / Ola) from the Arrivals counter at CCU (₹350–₹600 to Park Street, 40–70 min depending on traffic).",
  },
  {
    title: "Getting Around",
    detail:
      "The Kolkata Metro (Blue & Green lines) is the fastest way to bypass peak-hour traffic. Buy a quick QR ticket or smart card at any station.",
  },
  {
    title: "Payments & Cash",
    detail:
      "UPI and cards work at most cafés and sit-down restaurants, but carry ₹20/₹50/₹100 notes for puchka stalls, bhaar chai, ferries, and heritage church entries.",
  },
  {
    title: "Best Season",
    detail:
      "November to February offers crisp, golden weather. Mid-October brings Durga Puja — book stays months ahead if visiting for the festival.",
  },
  {
    title: "Connectivity & Safety",
    detail:
      "Save your trail offline before heading into dense North Kolkata lanes. Central Kolkata and Park Street stay lively until 10:30 PM.",
  },
  {
    title: "Emergency Numbers",
    detail:
      "National Emergency: 112 · Police: 100 · Ambulance: 108 · Tourist Helpline (India): 1363.",
  },
];

export function getNeighborhoodById(id: string) {
  return NEIGHBORHOODS.find((n) => n.id === id);
}

export function getEateryById(id: string) {
  return EATERIES.find((e) => e.id === id);
}
