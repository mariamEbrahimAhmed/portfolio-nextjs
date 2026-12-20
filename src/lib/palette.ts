// Sticker colors from globals.css, read at run time so canvas effects match the tokens
const stickerTokens = ["--mint", "--pink", "--butter", "--sky", "--sun", "--tape"];

/** The sticker palette as CSS color strings. Browser only. */
export function stickerPalette() {
  const styles = getComputedStyle(document.documentElement);
  return stickerTokens.map((token) => styles.getPropertyValue(token).trim());
}

/** Reads one CSS variable, e.g. cssVar("--sticker-ink"). Browser only. */
export function cssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/** True when the user asked the OS for less motion. Browser only. */
export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
