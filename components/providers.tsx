"use client";

import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import { LanguageProvider } from "@/lib/i18n/language-provider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      enableColorScheme
      storageKey="hritik.theme"
      themes={["light", "dark"]}
    >
      <LanguageProvider>{children}</LanguageProvider>
    </ThemeProvider>
  );
}
