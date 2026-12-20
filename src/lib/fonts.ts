import { Baloo_Bhaijaan_2, IBM_Plex_Sans_Arabic, Inter, Shantell_Sans } from "next/font/google";

// Display (headings, logo, card titles)
export const shantell = Shantell_Sans({
  variable: "--font-shantell",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
});

// Body text
export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Arabic display: rounded and playful, close to Shantell Sans
export const balooBhaijaan = Baloo_Bhaijaan_2({
  variable: "--font-baloo-bhaijaan",
  subsets: ["arabic"],
  weight: ["500", "700", "800"],
});

// Arabic body
export const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

export const fontVariables = [shantell, inter, balooBhaijaan, plexArabic]
  .map((f) => f.variable)
  .join(" ");
