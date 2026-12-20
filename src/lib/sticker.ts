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

// Sizes from the design:
// sm   = header nav (Work, Stack, How I work, CV)
// md   = "Say hi!" footer buttons (Email, LinkedIn, YouTube)
// icon = square icon buttons (theme, sound)
// pill = small rounded sticker placed on a card (certification links)
const stickerSizes = {
  sm: "rounded-chip border-[2.5px] px-4 py-2 font-semibold shadow-sticker-sm",
  md: "rounded-button border-[2.5px] px-[22px] py-3 font-bold shadow-sticker",
  icon: "rounded-chip border-[2.5px] p-2 shadow-sticker-sm",
  pill: "rounded-full border-2 px-3.5 py-1.5 text-sm font-semibold shadow-on-sticker-xs",
} as const;

export type StickerButtonSize = keyof typeof stickerSizes;

/** All the classes of a sticker button, for links that can't use <StickerButton> (e.g. the i18n Link). */
export function stickerButtonClass(color: StickerColor = "white", size: StickerButtonSize = "sm") {
  return `inline-flex items-center justify-center gap-2 border-sticker-ink no-underline ${stickerColor[color]} ${stickerSizes[size]} ${pressable}`;
}
