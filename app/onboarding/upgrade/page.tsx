import Link from "next/link";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/icons";

export const metadata: Metadata = {
  title: "Create profile • examOra",
  description: "Create your examOra profile to save diagnostics, missions, and feedback across devices."
};

export default async function UpgradePage() {
  const t = await getTranslations("onboarding.upgrade");
  const tc = await getTranslations("common");

  const benefits = t.raw("benefits") as string[];

  return (
    <div className="bg-gradient-to-b from-background via-background to-muted/40">
      <section className="mx-auto flex max-w-3xl flex-col gap-8 px-4 py-16 sm:px-8">
        <header className="space-y-4 text-center sm:text-left">
          <h1 className="text-3xl font-semibold sm:text-4xl">{t("title")}</h1>
          <p className="text-muted-foreground">{t("subtitle")}</p>
        </header>

        <Card className="border-border/60 bg-white/80 shadow-sm">
          <CardHeader>
            <CardTitle>{t("title")}</CardTitle>
            <CardDescription>{t("subtitle")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-3 text-sm text-muted-foreground">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icons.sparkles className="h-3 w-3" aria-hidden />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button asChild size="lg">
                <Link href="/onboarding?mode=account">{t("cta")}</Link>
              </Button>
              <p className="text-xs text-muted-foreground">
                {tc("alreadyHaveAccount")}{" "}
                <Link href="/api/auth/signin" className="text-primary hover:underline">
                  {tc("nav.login")}
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
