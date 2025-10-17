"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { usePreferencesStore } from "@/store/preferences";
import { setLocale } from "@/app/actions/set-locale";
import type { AppLocale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";
import { Icons, type Icon } from "@/components/icons";

const navLabelMap = {
  dashboard: "nav.dashboard",
  train: "nav.train",
  simulate: "nav.simulate",
  voice: "nav.voice"
} as const;

const marketingLinks: Array<{ href: Route; labelKey: keyof typeof navLabelMap; icon: Icon }> = [
  { href: "/dashboard", labelKey: "dashboard", icon: Icons.lineChart },
  { href: "/train", labelKey: "train", icon: Icons.brain },
  { href: "/simulate", labelKey: "simulate", icon: Icons.gauge },
  { href: "/voice", labelKey: "voice", icon: Icons.mic }
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const { locale, setLocale: setLocaleState } = usePreferencesStore();
  const t = useTranslations("common");

  const handleLocaleChange = (value: AppLocale) => {
    setLocaleState(value);
    startTransition(() => setLocale(value).then(() => router.refresh()));
  };

  return (
    <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="rounded-md bg-primary/10 px-2 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
            {t("brand")}
          </span>
          <span className="text-sm text-muted-foreground">{t("tagline")}</span>
        </Link>

        <nav className="hidden items-center gap-4 text-sm font-medium sm:flex">
          {marketingLinks.map((item) => {
            const IconComponent = item.icon;
            return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "transition-colors hover:text-foreground",
                pathname.startsWith(item.href) ? "text-foreground" : "text-muted-foreground"
              )}
            >
              <span className="flex items-center gap-2.5">
                <IconComponent className="h-5 w-5" aria-hidden />
                {t(navLabelMap[item.labelKey])}
              </span>
            </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <select
            value={locale}
            onChange={(event) => handleLocaleChange(event.target.value as AppLocale)}
            className="rounded-md border border-input bg-background px-2 py-1 text-xs"
            aria-label={t("languageSwitcher")}
            disabled={isPending}
          >
            <option value="en">{t("language.english")}</option>
            <option value="fr">{t("language.french")}</option>
          </select>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/settings">{t("settings")}</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/create-account">{t("nav.signup")}</Link>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link href="/onboarding">{t("ctaGetStarted")}</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
