"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/palette";
import { stickerRain } from "@/lib/stickerRain";

const SEEN_KEY = "mariam-sticker-rain"; // sessionStorage: played on this tab's first load
const FIRST_LOAD_DELAY_MS = 600; // let the page (and the hero highlighter) settle first

/** Plays the sticker rain once on the first load of a visit, and again on every click on
 *  the wrapped content (the avatar), which wiggles. A click during a rain is ignored by stickerRain. */
export default function StickerRain({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (sessionStorage.getItem(SEEN_KEY)) return;
    // Mark it seen only when it starts: Strict Mode (dev) cancels the first timer
    const timer = setTimeout(() => {
      sessionStorage.setItem(SEEN_KEY, "1");
      void stickerRain();
    }, FIRST_LOAD_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  function onClick(e: React.MouseEvent<HTMLDivElement>) {
    // Wiggle; `transform` stacks with the card's own tilt (`rotate`)
    if (!prefersReducedMotion()) {
      e.currentTarget.animate(
        [{ transform: "rotate(0)" }, { transform: "rotate(-4deg)" }, { transform: "rotate(4deg)" }, { transform: "rotate(0)" }],
        { duration: 300, easing: "ease-in-out" },
      );
    }
    void stickerRain();
  }

  // A playful extra, not a control, so it isn't a button or in the tab order
  return (
    <div onClick={onClick} className="w-fit">
      {children}
    </div>
  );
}
