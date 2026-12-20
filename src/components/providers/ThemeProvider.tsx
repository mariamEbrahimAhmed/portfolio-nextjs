"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

// Adds `light` / `dark` class on <html>, follows the OS setting by default,
// and remembers the visitor's choice in localStorage.
//
// next-themes renders an inline <script> that sets the theme before the page paints. It runs from the
// server HTML. When React creates it again in the browser (e.g. after switching language), it never runs
// there and React warns "Encountered a script tag…". A non-JavaScript type in the browser silences that
// (next-themes sets the theme itself on the client). Still needed in next-themes 0.4.6.
const scriptProps = { type: typeof window === "undefined" ? "text/javascript" : "text/plain" };

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      scriptProps={scriptProps}
    >
      {children}
    </NextThemesProvider>
  );
}
