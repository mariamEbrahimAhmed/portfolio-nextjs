import { type Trait, traits } from "./data";

// Sizes from the design (px)
export const STICKER = { w: 240, h: 156 };
export const PACK = { w: 260, h: 340 }; // bigger than a sticker: they come out of it
export const PACK_MOBILE = { w: 200, h: 262 };
export const BOARD_H = 760;
const EDGE = 10; // min gap between a sticker and the board edge
const PACK_GAP = 14; // min gap between a landing sticker and the pack

// Timing (ms)
export const SHAKE_MS = 350;
export const FLY_MS = 700;
export const STAGGER_MS = 80;
export const FLIP_MS = 500;
export const LONG_PRESS_MS = 550;
export const DRAG_START_PX = 4;
export const ARROW_STEP_PX = 10;
export const SPRING = "cubic-bezier(.2,1.3,.4,1)";

/** Sticker state on the desktop board. x/y: the sticker's center, as a fraction of the board. */
export type Placed = { x: number; y: number; tilt: number; flipped: boolean; z: number };

export type Board = { w: number; h: number };

export const randomTilt = () => Math.round((Math.random() * 10 - 5) * 10) / 10; // -5..5deg

/** Every sticker at its design spot, untilted, unflipped. */
export const startState = (): Placed[] =>
  traits.map((t, i) => ({ x: t.spot.x / 100, y: t.spot.y / 100, tilt: 0, flipped: false, z: 10 + i }));

/** Keeps a sticker center (px) fully inside the board. */
export function clampCenter(x: number, y: number, w: number, h: number) {
  const minX = STICKER.w / 2 + EDGE;
  const minY = STICKER.h / 2 + EDGE;
  return {
    x: Math.min(Math.max(x, minX), Math.max(minX, w - minX)),
    y: Math.min(Math.max(y, minY), Math.max(minY, h - minY)),
  };
}

/** A landing spot (px) that stays clear of the pack in the middle: pushed sideways if needed. */
function landingSpot(spot: Trait["spot"], w: number, h: number) {
  let { x, y } = clampCenter((spot.x / 100) * w, (spot.y / 100) * h, w, h);
  const clearX = PACK.w / 2 + STICKER.w / 2 + PACK_GAP;
  const clearY = PACK.h / 2 + STICKER.h / 2 + PACK_GAP;
  if (Math.abs(x - w / 2) < clearX && Math.abs(y - h / 2) < clearY) {
    x = x < w / 2 ? w / 2 - clearX : w / 2 + clearX;
    ({ x, y } = clampCenter(x, y, w, h));
  }
  return { x, y };
}

/** Where every sticker lands when the pack opens on a w×h board, freshly tilted and unflipped. */
export function scatter(w: number, h: number): Placed[] {
  return traits.map((trait, i) => {
    const base = { tilt: randomTilt(), flipped: false, z: 10 + i };
    // Board not measured yet: fall back to the design spots
    if (!w || !h) return { ...base, x: trait.spot.x / 100, y: trait.spot.y / 100 };
    const { x, y } = landingSpot(trait.spot, w, h);
    return { ...base, x: x / w, y: y / h };
  });
}
