"use client";

import { NextIntlClientProvider } from "next-intl";
import { ThemeProvider } from "next-themes";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AccessibilityProvider } from "@/components/providers/accessibility-provider";
import { ThemeCategoryProvider } from "@/components/providers/theme-category-provider";

type AppProvidersProps = {
  children: React.ReactNode;
  locale: string;
  messages: Record<string, unknown>;
};

export function AppProviders({ children, locale, messages }: AppProvidersProps) {
  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <ThemeCategoryProvider>
          <TooltipProvider delayDuration={150}>
            <AccessibilityProvider>{children}</AccessibilityProvider>
          </TooltipProvider>
        </ThemeCategoryProvider>
      </ThemeProvider>
    </NextIntlClientProvider>
  );
}
