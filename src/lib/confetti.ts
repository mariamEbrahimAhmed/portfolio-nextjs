import { stickerPalette } from "./palette";

/** Fires confetti out of both sides of `element` (left and right edges, angled outwards).
 *  Skipped when the user prefers reduced motion. */
export async function popConfetti(element: Element) {
  // Loaded on first use, so the library isn't in the initial page bundle
  const { default: confetti } = await import("canvas-confetti");

  const rect = element.getBoundingClientRect();
  const colors = stickerPalette();
  const y = (rect.top + rect.height / 2) / window.innerHeight;

  // One burst per side, ~80 particles in total. Angle is in degrees: 90 = straight up, 0 = right.
  const sides = [
    { x: rect.left / window.innerWidth, angle: 150 },
    { x: rect.right / window.innerWidth, angle: 30 },
  ];

  await Promise.all(
    sides.map(({ x, angle }) =>
      confetti({
        particleCount: 40,
        angle,
        spread: 70,
        startVelocity: 35,
        shapes: ["square", "circle"],
        colors,
        origin: { x, y },
        disableForReducedMotion: true,
      }),
    ),
  );
}
