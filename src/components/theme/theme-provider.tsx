"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 * Wraps the app so any component can read or change the theme.
 *
 * - `attribute="class"` adds/removes the `dark` class on <html>, which is what
 *   the Tailwind `dark:` variant in globals.css listens for.
 * - `defaultTheme="system"` + `enableSystem` follow the OS setting until the
 *   user picks a theme manually (their choice is then saved in localStorage).
 * - `disableTransitionOnChange` avoids every element animating at once when
 *   the theme flips.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
