export const GENRES = [
  "Action", "Adventure", "RPG", "Shooter", "Racing", "Strategy",
  "Simulation", "Sports", "Fighting", "Platformer", "Puzzle", "Horror",
] as const;
export type Genre = (typeof GENRES)[number];

export const PLATFORMS = {
  pc: { name: "PC", short: "PC" },
  ps5: { name: "PlayStation 5", short: "PS5" },
  xsx: { name: "Xbox Series X|S", short: "XSX" },
  switch2: { name: "Nintendo Switch 2", short: "NS2" },
  switch: { name: "Nintendo Switch", short: "Switch" },
  ps4: { name: "PlayStation 4", short: "PS4" },
  xone: { name: "Xbox One", short: "XB1" },
} as const;
export type PlatformId = keyof typeof PLATFORMS;
export const PLATFORM_IDS = Object.keys(PLATFORMS) as PlatformId[];

/** The fields a card, list row or library entry needs. */
export interface GameSummary {
  slug: string;
  title: string;
  /** ISO date, yyyy-mm-dd */
  releaseDate: string;
  genres: Genre[];
  platforms: PlatformId[];
  /** 0-10, or null while unrated */
  rating: number | null;
  coverUrl: string;
  backdropUrl: string;
}

export interface Trailer {
  title: string;
  youtubeId: string;
}

export interface Game extends GameSummary {
  tagline: string;
  description: string;
  developer: string;
  publisher: string;
  modes: string[];
  /** 0-10 player score, or null while unrated */
  userRating: number | null;
  userRatingCount: number;
  ageGuidance: string;
  playtimeHours: number | null;
  screenshots: string[];
  trailers: Trailer[];
  popularity: number;
  trending: number;
  /** Interest in an unreleased game */
  anticipation: number;
}
