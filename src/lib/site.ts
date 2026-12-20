import type { StickerColor } from "./sticker";

// Links and non-translated data used across the site.
export const siteLinks = {
  cv: "/api/cv", // downloads the CV (served by src/app/api/cv/route.ts)
  email: "mariam.ibrahem.ahmed.ibrahem@gmail.com", // plain address; the Email button copies it
  linkedin: "https://www.linkedin.com/in/mariam-ibrahem-b2954915a/",
  youtube: "https://www.youtube.com/@MariamIbrahemAhmed",
} as const;

// Files we serve as downloads under our own name (see fileDownload in lib/download.ts).
// Link to them with <StickerButton href="/api/..." download>.
// `source` is Google Drive's direct-download URL for the file (same file as https://shorturl.at/471iU).
// To update the CV, upload a new version of that Drive file (keep it shared "anyone with the link").
export const downloads = {
  cv: {
    source: "https://drive.google.com/uc?export=download&id=1ZcC1NBhPfzmfLbPahvxo5mpIo3D6Z33k",
    filename: "Mariam_Ibrahem_Software_Engineer.pdf",
    type: "application/pdf",
  },
} as const;

// Illustrated avatar (public/images), shown at 280px in the hero card
export const avatar = { src: "/images/avatar.svg", size: 280 } as const;

// Hero badges: text comes from messages (Hero.badges.<key>)
export const heroBadges: { key: "location" | "openTo" | "languages"; color: StickerColor }[] = [
  { key: "location", color: "pink" },
  { key: "languages", color: "butter" },
  { key: "openTo", color: "sky" },
];

// Tool names are proper nouns, so they are not translated.
// tilt = rotation in degrees, as in the design.
export const toolbox: { name: string; color: StickerColor; tilt?: number }[] = [
  { name: "React", color: "mint", tilt: -2 },
  { name: "Next.js", color: "white" },
  { name: "TypeScript", color: "butter", tilt: 2 },
  { name: "Tailwind", color: "white" },
  { name: "React Native", color: "pink", tilt: -1 },
  { name: "Flutter", color: "sky", tilt: 1.5 },
  { name: "Firebase (FCM)", color: "white" },
  { name: "App Store Connect", color: "butter", tilt: -1 },
  { name: "Google Play Console", color: "white" },
  { name: "NestJS", color: "white" },
  { name: "Node.js", color: "mint", tilt: -2 },
  { name: "SQL", color: "white" },
  { name: "WebSockets", color: "butter", tilt: 1 },
  { name: "Redux", color: "white" },
  { name: "React Query", color: "white" },
  { name: "Stripe", color: "pink", tilt: -1.5 },
  { name: "Daily", color: "white" },
  { name: "Cal.com", color: "white" },
  { name: "Keycloak", color: "sky", tilt: 2 },
  { name: "Jest", color: "white" },
];

// The last toolbox tag ("+ whatever you use"), text from messages (Toolbox.more)
export const toolboxMore: { color: StickerColor; tilt: number } = { color: "inverse", tilt: -2 };
