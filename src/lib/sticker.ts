import type { CSSProperties } from "react";

// Shared "sticker" styles from the design, used by buttons, badges and cards.

export type StickerColor = "white" | "mint" | "pink" | "butter" | "sky" | "sun" | "inverse";

/** Background + text color per sticker color. Full class names so Tailwind finds them. */
export const stickerColor: Record<StickerColor, string> = {
  white: "bg-sticker-paper text-sticker-ink",
  mint: "bg-mint text-sticker-ink",
  pink: "bg-pink text-sticker-ink",
  butter: "bg-butter text-sticker-ink",
  sky: "bg-sky text-sticker-ink",
  sun: "bg-sun text-sticker-ink",
  inverse: "bg-inverse text-inverse-ink",
};

/** Hand-placed tilt, in degrees, as in the design. Pair the style with `tiltClass`.
 *  It goes through a CSS variable (not an inline `rotate`) so hover classes like
 *  `hover:rotate-0` can still override it. */
export function tilt(deg?: number): CSSProperties | undefined {
  return deg ? ({ "--tilt": `${deg}deg` } as CSSProperties) : undefined;
}
export const tiltClass = "rotate-(--tilt)";

/** Pressed-sticker feedback and a visible keyboard focus ring, for anything clickable. */
export const pressable =
  "cursor-pointer transition-[translate,box-shadow] duration-100 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink";
