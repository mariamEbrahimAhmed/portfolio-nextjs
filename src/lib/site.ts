import type { StickerColor } from "./sticker";

// Links and non-translated data used across the site.
export const siteLinks = {
  cv: "https://shorturl.at/471iU",
  email: "mailto:[YOUR EMAIL]", // TODO: add your email
  linkedin: "https://www.linkedin.com/", // TODO: add your LinkedIn profile URL
  youtube: "https://www.youtube.com/@MariamIbrahemAhmed",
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

// Project cards: text comes from messages (Projects.items.<key>)
export const projects: { key: "careteam" | "healthSync" | "medicalPod" | "supportChat"; color: StickerColor; tilt: number }[] = [
  { key: "careteam", color: "mint", tilt: -1.5 },
  { key: "healthSync", color: "pink", tilt: 1.2 },
  { key: "medicalPod", color: "butter", tilt: -0.8 },
  { key: "supportChat", color: "sky", tilt: 1 },
];

// "How I work with AI" steps, in order: text from messages (HowIWork.steps.<key>)
export const howSteps = ["plan", "rules", "delegate", "review"] as const;
