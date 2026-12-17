"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

// Adds `light` / `dark` class on <html>, follows the OS setting by default,
// and remembers the visitor's choice in localStorage.
export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </NextThemesProvider>
  );
}
