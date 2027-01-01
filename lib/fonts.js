import {
  Schibsted_Grotesk,
  Newsreader,
  IBM_Plex_Mono,
  Anek_Bangla,
  Tiro_Bangla,
} from "next/font/google";

// Latin faces: preloaded, with metric-adjusted fallbacks so swapping causes no layout shift.
export const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
  display: "swap",
});

export const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

export const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

// Bangla faces: bengali subset only and not preloaded. The browser fetches
// them only when Bengali glyphs are on the page (unicode-range).
export const anek = Anek_Bangla({
  subsets: ["bengali"],
  variable: "--font-anek",
  display: "swap",
  preload: false,
});

export const tiro = Tiro_Bangla({
  subsets: ["bengali"],
  weight: "400",
  style: ["italic"],
  variable: "--font-tiro",
  display: "swap",
  preload: false,
});

export const fontVariables = [schibsted, newsreader, plexMono, anek, tiro]
  .map((f) => f.variable)
  .join(" ");
