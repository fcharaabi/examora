import Link from "next/link";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/icons";

export const metadata: Metadata = {
  title: "Create account • examOra",
  description: "Create your examOra account to sync diagnostics, missions, and personalised insights across devices."
};

export default async function CreateAccountPage() {
  const t = await getTranslations("createAccountPage");
  const tc = await getTranslations("common");

  const features = t.raw("features") as Array<{ title: string; description: string }>;

  return (
    <div className="bg-gradient-to-b from-background via-background to-muted/40">
      <section className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-16 sm:px-8">
        <header className="space-y-4 text-center sm:text-left">
          <h1 className="text-3xl font-semibold sm:text-4xl">{t("title")}</h1>
          <p className="text-muted-foreground">{t("subtitle")}</p>
        </header>

        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          <Card className="border-border/60 bg-white/80 shadow-sm">
            <CardHeader>
              <CardTitle>{t("title")}</CardTitle>
              <CardDescription>{t("subtitle")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <ul className="space-y-4 text-sm text-muted-foreground">
                {features.map((feature) => (
                  <li key={feature.title} className="flex items-start gap-3">
                    <span className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icons.sparkles className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    <div className="space-y-1">
                      <p className="font-semibold text-foreground">{feature.title}</p>
                      <p>{feature.description}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button asChild size="lg">
                  <Link href="/onboarding?mode=account">{t("cta")}</Link>
                </Button>
                <Button variant="ghost" asChild size="sm">
                  <Link href="/onboarding">{t("ctaSecondary")}</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-dashed border-primary/40 bg-primary/5">
            <CardHeader>
              <CardTitle>{tc("gdprBadge")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <p>{t("security")}</p>
              <div className="space-y-2 rounded-xl border border-primary/30 bg-white/80 p-4 text-xs text-muted-foreground">
                <p className="font-medium text-foreground">{tc("alreadyHaveAccount")}</p>
                <Link href="/api/auth/signin" className="text-primary hover:underline">
                  {tc("nav.login")}
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
