import type { StickerColor } from "@/lib/sticker";

// Illustrated avatar (public/images), shown at 280px in the hero card
export const avatar = { src: "/images/avatar.svg", size: 280 } as const;

// Hero badges: text comes from messages (Hero.badges.<key>)
export const heroBadges: { key: "location" | "openTo" | "languages"; color: StickerColor }[] = [
  { key: "location", color: "pink" },
  { key: "languages", color: "butter" },
  { key: "openTo", color: "sky" },
];
