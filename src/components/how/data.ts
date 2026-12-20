import type { StickerColor } from "@/lib/sticker";

// Anthropic certifications (names as written on the certificates; proper names, not translated)
export const certifications: { name: string; url: string; color: StickerColor; tilt: number }[] = [
  { name: "Claude Code 101", url: "https://verify.skilljar.com/c/h2ck7apeckz8", color: "sky", tilt: -1.5 },
  { name: "Introduction to agent skills", url: "https://verify.skilljar.com/c/isugykt93csn", color: "pink", tilt: 1.5 },
];
