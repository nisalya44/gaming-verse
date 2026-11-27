/**
 * SAMPLE DATA. Every game, studio, date and score below is invented so the
 * interface can be built before a live data source is connected.
 */
import type { Game, Genre, PlatformId } from "../types";

interface Seed {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  releaseDate: string;
  developer: string;
  publisher: string;
  genres: Genre[];
  platforms: PlatformId[];
  modes: string[];
  /** [critic, players, player rating count]; omit while unreleased */
  scores?: [number, number, number];
  age: string;
  hours?: number;
  popularity: number;
  trending: number;
  anticipation?: number;
}

const SOLO = "Single-player";
const COOP = "Online co-op";
const PVP = "Online multiplayer";
const LOCAL = "Split screen";

const seeds: Seed[] = [
  {
    slug: "neon-tide", title: "Neon Tide", tagline: "The city never cools down.",
    description: "A salvage diver returns to the drowned boulevards of Puerto Sol and gets pulled into a three-way fight for what sank with the old harbor. Run jobs by boat and by car, build a crew, and choose who gets to own the waterfront.",
    releaseDate: "2026-11-05", developer: "Palmline Studio", publisher: "Causeway Interactive",
    genres: ["Action", "Adventure"], platforms: ["pc", "ps5", "xsx"], modes: [SOLO, COOP],
    scores: [9.1, 8.8, 4210], age: "18+", hours: 42, popularity: 98, trending: 97,
  },
  {
    slug: "redline-causeway", title: "Redline Causeway", tagline: "Forty miles of bridge. No brakes worth mentioning.",
    description: "Arcade street racing across a chain of island highways at dusk. Tune cars between heats, keep your crew's reputation up, and learn which shortcuts flood at high tide.",
    releaseDate: "2026-10-22", developer: "Hightide Motorworks", publisher: "Causeway Interactive",
    genres: ["Racing", "Action"], platforms: ["pc", "ps5", "xsx", "switch2"], modes: [SOLO, PVP, LOCAL],
    scores: [8.4, 8.6, 2874], age: "12+", hours: 18, popularity: 91, trending: 93,
  },
  {
    slug: "hollow-meridian", title: "Hollow Meridian", tagline: "Every map ends somewhere. This one doesn't.",
    description: "A party-based role-playing game about cartographers charting a mountain range that rearranges itself overnight. Turn-based fights, long conversations and decisions your companions remember.",
    releaseDate: "2026-09-17", developer: "Lanternfish Works", publisher: "North Pier Games",
    genres: ["RPG", "Adventure"], platforms: ["pc", "ps5", "xsx"], modes: [SOLO],
    scores: [9.4, 9.2, 6105], age: "16+", hours: 85, popularity: 94, trending: 86,
  },
  {
    slug: "glass-orchard", title: "Glass Orchard", tagline: "Grow light. Bend it home.",
    description: "A quiet puzzle game where you plant crystal trees that split and redirect moonlight. Over 120 hand-built groves, with no timers and a gentle hint system.",
    releaseDate: "2025-04-10", developer: "Small Hours", publisher: "Small Hours",
    genres: ["Puzzle"], platforms: ["pc", "switch", "switch2"], modes: [SOLO],
    scores: [8.7, 9.0, 1532], age: "3+", hours: 11, popularity: 62, trending: 40,
  },
  {
    slug: "vantablue-station", title: "Vantablue Station", tagline: "The lights are on a schedule. Something else is too.",
    description: "Survival horror aboard a research ring orbiting a violet gas giant. Ration power between doors, sensors and life support while the station's logs stop agreeing with each other.",
    releaseDate: "2026-11-19", developer: "Cold Harbor Lab", publisher: "North Pier Games",
    genres: ["Horror", "Adventure"], platforms: ["pc", "ps5", "xsx"], modes: [SOLO],
    scores: [8.2, 7.9, 988], age: "18+", hours: 12, popularity: 78, trending: 95,
  },
  {
    slug: "ember-province", title: "Ember Province", tagline: "Water is the only currency that matters.",
    description: "Rebuild a desert province one well at a time. A strategy campaign that mixes settlement planning, caravan routes and tense negotiations with neighbouring holds.",
    releaseDate: "2025-10-02", developer: "Ironwake", publisher: "Meridian House",
    genres: ["Strategy", "Simulation"], platforms: ["pc"], modes: [SOLO, PVP],
    scores: [8.5, 8.3, 2217], age: "12+", hours: 60, popularity: 71, trending: 52,
  },
  {
    slug: "paper-lanterns", title: "Paper Lanterns", tagline: "Light one for everyone you meet.",
    description: "A hand-lit platforming adventure about carrying festival lanterns across a valley before the moon sets. Short chapters, two-player drop-in and a soundtrack worth staying for.",
    releaseDate: "2024-08-29", developer: "Small Hours", publisher: "Meridian House",
    genres: ["Platformer", "Adventure"], platforms: ["pc", "ps5", "ps4", "switch"], modes: [SOLO, LOCAL],
    scores: [8.9, 9.1, 7740], age: "7+", hours: 9, popularity: 83, trending: 45,
  },
  {
    slug: "mangrove-protocol", title: "Mangrove Protocol", tagline: "The swamp hears everything.",
    description: "A tactical co-op shooter set in flooded research compounds. Sound carries over water, so planning a quiet route matters more than aim.",
    releaseDate: "2026-09-03", developer: "Ironwake", publisher: "Causeway Interactive",
    genres: ["Shooter", "Action"], platforms: ["pc", "ps5", "xsx"], modes: [SOLO, COOP, PVP],
    scores: [7.6, 7.4, 3390], age: "18+", hours: 25, popularity: 76, trending: 70,
  },
  {
    slug: "skyline-dribble", title: "Skyline Dribble", tagline: "Rooftop rules apply.",
    description: "Three-on-three street basketball on rooftops across a sunburnt city. Easy to pick up, with a deep trick system for people who stay.",
    releaseDate: "2026-10-08", developer: "Hightide Motorworks", publisher: "Boardwalk Digital",
    genres: ["Sports"], platforms: ["pc", "ps5", "xsx", "switch2"], modes: [SOLO, PVP, LOCAL],
    scores: [7.8, 8.0, 1405], age: "3+", hours: 15, popularity: 68, trending: 74,
  },
  {
    slug: "frostline-expedition", title: "Frostline Expedition", tagline: "Pack light. Not too light.",
    description: "Lead a four-person climbing team up an unmapped glacier. Manage warmth, rope and morale, and decide when turning back is the right call.",
    releaseDate: "2024-01-25", developer: "Cold Harbor Lab", publisher: "North Pier Games",
    genres: ["Simulation", "Adventure"], platforms: ["pc", "ps5", "ps4", "xone"], modes: [SOLO, COOP],
    scores: [8.0, 7.7, 2980], age: "12+", hours: 22, popularity: 58, trending: 28,
  },
  {
    slug: "boardwalk-brawlers", title: "Boardwalk Brawlers", tagline: "Settle it under the neon.",
    description: "A 2D fighting game with eighteen fighters from the night market circuit, rollback netcode and a story mode for each rival pair.",
    releaseDate: "2025-06-19", developer: "Boardwalk Digital", publisher: "Boardwalk Digital",
    genres: ["Fighting", "Action"], platforms: ["pc", "ps5", "ps4", "xsx", "switch"], modes: [SOLO, PVP, LOCAL],
    scores: [8.6, 8.4, 4012], age: "12+", hours: 20, popularity: 80, trending: 55,
  },
  {
    slug: "orbit-salvage", title: "Orbit Salvage Co.", tagline: "Finders keepers, legally speaking.",
    description: "Run a scrapping outfit above a golden planet. Cut apart derelicts, avoid decompressing your own crew and pay off the ship one hull plate at a time.",
    releaseDate: "2023-11-14", developer: "Lanternfish Works", publisher: "Meridian House",
    genres: ["Simulation", "Strategy"], platforms: ["pc", "xsx", "xone"], modes: [SOLO, COOP],
    scores: [8.3, 8.7, 5521], age: "7+", hours: 35, popularity: 66, trending: 31,
  },
  {
    slug: "cinder-and-salt", title: "Cinder & Salt", tagline: "The desert keeps what you drop.",
    description: "An action role-playing game of precise duels across red salt flats. Collect the names of fallen wardens and decide which ones deserve to be spoken again.",
    releaseDate: "2026-02-26", developer: "Ashfall Interactive", publisher: "North Pier Games",
    genres: ["Action", "RPG"], platforms: ["pc", "ps5", "xsx"], modes: [SOLO],
    scores: [9.0, 8.5, 8123], age: "16+", hours: 48, popularity: 88, trending: 61,
  },
  {
    slug: "tidepool-tales", title: "Tidepool Tales", tagline: "Small creatures, big errands.",
    description: "Guide a hermit crab through rock pools that change with the tide, swapping shells to gain new abilities. Made for players of any age.",
    releaseDate: "2026-07-16", developer: "Small Hours", publisher: "Boardwalk Digital",
    genres: ["Platformer", "Puzzle"], platforms: ["pc", "switch", "switch2"], modes: [SOLO],
    scores: [8.1, 8.9, 1190], age: "3+", hours: 8, popularity: 57, trending: 48,
  },
  {
    slug: "last-ferry-to-solano", title: "Last Ferry to Solano", tagline: "One crossing. Eleven passengers. Ten tickets.",
    description: "A narrative mystery that takes place over a single night crossing. Talk, eavesdrop and search cabins while the clock keeps running.",
    releaseDate: "2026-12-10", developer: "Palmline Studio", publisher: "Meridian House",
    genres: ["Adventure", "Horror"], platforms: ["pc", "ps5", "switch2"], modes: [SOLO],
    age: "16+", popularity: 55, trending: 82, anticipation: 84,
  },
  {
    slug: "monsoon-drift", title: "Monsoon Drift", tagline: "Grip is a suggestion.",
    description: "Drift racing through rain-soaked night roads, with weather that changes the racing line mid-run.",
    releaseDate: "2027-02-18", developer: "Hightide Motorworks", publisher: "Causeway Interactive",
    genres: ["Racing"], platforms: ["pc", "ps5", "xsx"], modes: [SOLO, PVP],
    age: "7+", popularity: 49, trending: 58, anticipation: 71,
  },
  {
    slug: "starfall-cartel", title: "Starfall Cartel", tagline: "Everybody owes somebody.",
    description: "A heist shooter for up to four players, where every crew member can walk away with the take if the others let them.",
    releaseDate: "2027-03-25", developer: "Ashfall Interactive", publisher: "Causeway Interactive",
    genres: ["Shooter", "Action"], platforms: ["pc", "ps5", "xsx"], modes: [SOLO, COOP, PVP],
    age: "18+", popularity: 73, trending: 79, anticipation: 96,
  },
  {
    slug: "verdant-throne", title: "Verdant Throne", tagline: "The forest remembers its kings.",
    description: "Grand strategy with a living map: the borders you draw are slowly argued over by the woodland itself.",
    releaseDate: "2027-05-13", developer: "Ironwake", publisher: "Meridian House",
    genres: ["Strategy", "RPG"], platforms: ["pc"], modes: [SOLO, PVP],
    age: "12+", popularity: 44, trending: 36, anticipation: 63,
  },
  {
    slug: "deep-signal", title: "Deep Signal", tagline: "Something is answering.",
    description: "Decode transmissions from the far side of a ringed world. A puzzle horror game played almost entirely through one console.",
    releaseDate: "2027-01-21", developer: "Cold Harbor Lab", publisher: "Small Hours",
    genres: ["Puzzle", "Horror"], platforms: ["pc", "switch2"], modes: [SOLO],
    age: "16+", popularity: 38, trending: 44, anticipation: 55,
  },
  {
    slug: "sunward", title: "Sunward", tagline: "Walk until the shadows turn around.",
    description: "A wordless journey across violet dunes toward a sun that never quite sets.",
    releaseDate: "2027-08-19", developer: "Lanternfish Works", publisher: "North Pier Games",
    genres: ["Adventure", "Platformer"], platforms: ["pc", "ps5", "switch2"], modes: [SOLO, COOP],
    age: "7+", popularity: 41, trending: 33, anticipation: 89,
  },
  {
    slug: "saltwater-kings", title: "Saltwater Kings", tagline: "Own the lagoon, one dock at a time.",
    description: "Build a trading empire across a turquoise archipelago. Chart routes, outbid rival captains and weather storm season.",
    releaseDate: "2025-12-04", developer: "Meridian House", publisher: "Meridian House",
    genres: ["Strategy", "Simulation"], platforms: ["pc", "ps5", "xsx", "switch2"], modes: [SOLO, PVP],
    scores: [7.9, 8.2, 1876], age: "7+", hours: 40, popularity: 64, trending: 38,
  },
];

const art = (slug: string, name: string) => `/sample-art/${slug}/${name}.webp`;

export const SAMPLE_GAMES: readonly Game[] = seeds.map(
  ({ scores, age, hours, anticipation, ...seed }) => ({
    ...seed,
    rating: scores?.[0] ?? null,
    userRating: scores?.[1] ?? null,
    userRatingCount: scores?.[2] ?? 0,
    ageGuidance: age,
    playtimeHours: hours ?? null,
    anticipation: anticipation ?? 0,
    coverUrl: art(seed.slug, "cover"),
    backdropUrl: art(seed.slug, "backdrop"),
    screenshots: [1, 2, 3].map((n) => art(seed.slug, `shot-${n}`)),
    trailers: [],
  }),
);

export const FEATURED_SLUGS = ["neon-tide", "hollow-meridian", "redline-causeway", "vantablue-station"];
