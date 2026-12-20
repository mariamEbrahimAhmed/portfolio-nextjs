"use client";

import { useLayoutEffect, useState } from "react";
import { cx } from "@/lib/cx";

// Delay + duration of the draw-in in globals.css (0.2s + 0.7s)
const DRAW_MS = 900;

// When the highlighter first appeared in this page load. It lives in the page's
// JavaScript, so it resets on a full page load but survives client-side navigation.
let firstShownAt: number | null = null;

/** Mint highlighter band that draws in once per page load (styles: `.highlighter` in globals.css). */
export default function Highlighter({ className, children }: { className?: string; children: React.ReactNode }) {
  const [drawn, setDrawn] = useState(false);

  // Runs before paint on mount, and again when Next shows a kept-alive page
  // (Cache Components keep visited pages in a hidden <Activity>, and showing it
  // again would restart the CSS animation). Once the first draw-in is over, every
  // later appearance shows the band already drawn. Re-runs within DRAW_MS (React
  // Strict Mode runs effects twice in dev) keep animating.
  useLayoutEffect(() => {
    const now = performance.now();
    firstShownAt ??= now;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- must switch before paint when a hidden page is shown again
    if (now - firstShownAt >= DRAW_MS) setDrawn(true);
  }, []);

  return <span className={cx("highlighter", drawn && "highlighter-drawn", className)}>{children}</span>;
}
