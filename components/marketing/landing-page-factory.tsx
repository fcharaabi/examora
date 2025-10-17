"use client";

import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import type { UrlObject } from "url";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Icons } from "@/components/icons";
import type { ExamDefinition, LandingPageDefinition, LandingSection } from "@/lib/exam-registry";
import { cn } from "@/lib/utils";

type LandingPageFactoryProps = {
  exam: ExamDefinition;
  landing: LandingPageDefinition;
};

export function LandingPageFactory({ exam, landing }: LandingPageFactoryProps) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: `${exam.name} prep by examOra`,
    description: landing.seo.description,
    provider: {
      '@type': 'Organization',
      name: 'examOra',
      sameAs: 'https://examora.local'
    },
    audience: exam.targetAudience,
    url: `/${landing.slug}`,
    inLanguage: 'en',
    offers: landing.sections
      .find((section) => section.kind === 'pricing')?.bullets?.map((bullet) => ({
        '@type': 'Offer',
        name: bullet.title,
        description: bullet.body
      })) ?? []
  };

  return (
    <div className="min-h-screen bg-background" style={{
      backgroundImage: `radial-gradient(circle at top, ${exam.theme.accentSoft} 0%, transparent 55%)`
    }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 pb-16 pt-8 sm:px-8">
        {landing.sections.map((section) => (
          <LandingSectionRenderer
            key={`${section.kind}-${section.headline}`}
            section={section}
            exam={exam}
            heroEyebrow={landing.heroEyebrow}
          />
        ))}
      </div>
    </div>
  );
}

function resolveHref(href: string): Route | UrlObject {
  if (!href.startsWith("/")) {
    return href as Route;
  }
  const [pathname, search] = href.split("?");
  if (!search) {
    return pathname as Route;
  }
  const params = Object.fromEntries(new URLSearchParams(search).entries());
  return {
    pathname: pathname as Route,
    query: params
  };
}

function LandingSectionRenderer({
  section,
  exam,
  heroEyebrow
}: {
  section: LandingSection;
  exam: ExamDefinition;
  heroEyebrow?: string;
}) {
  switch (section.kind) {
    case "hero":
      return <HeroSection section={section} exam={exam} heroEyebrow={heroEyebrow} />;
    case "proof":
      return <ProofSection section={section} />;
    case "features":
      return <FeaturesSection section={section} accent={exam.theme.accent} />;
    case "curriculum":
      return <CurriculumSection section={section} />;
    case "pricing":
      return <PricingSection section={section} />;
    case "faq":
      return <FAQSection section={section} />;
    default:
      return null;
  }
}

function HeroSection({
  section,
  exam,
  heroEyebrow
}: {
  section: LandingSection;
  exam: ExamDefinition;
  heroEyebrow?: string;
}) {
  return (
    <section className="grid gap-10 rounded-3xl border border-border/50 bg-white/80 p-8 shadow-sm backdrop-blur sm:grid-cols-2">
      <div className="flex flex-col gap-6">
        {heroEyebrow ? (
          <Badge className="w-fit bg-[var(--accent)] text-white" style={{
            backgroundColor: exam.theme.accent
          }}>
            {heroEyebrow}
          </Badge>
        ) : null}
        <div className="space-y-4">
          <h1 className="text-3xl font-semibold sm:text-4xl">{section.headline}</h1>
          {section.subheadline ? (
            <p className="text-lg text-muted-foreground">{section.subheadline}</p>
          ) : null}
        </div>
        {section.stats ? (
          <div className="grid gap-4 sm:grid-cols-3">
            {section.stats.map((stat) => (
              <Card key={stat.label} className="border-none bg-[var(--accent-soft)]" style={{
                backgroundColor: exam.theme.accentSoft
              }}>
                <CardContent className="space-y-1 p-4">
                  <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Icons.sparkles className="h-4 w-4" aria-hidden />
                    {stat.label}
                  </p>
                  <p className="text-2xl font-semibold" style={{ color: exam.theme.accent }}>
                    {stat.value}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : null}
        {section.cta ? (
          <div className="flex flex-wrap items-center gap-3">
          <Button size="lg" asChild>
            <Link href={resolveHref(section.cta.href)}>{section.cta.label}</Link>
          </Button>
            <p className="text-sm text-muted-foreground">
              Scores are exam-style, rubric-aligned estimates — not official.
            </p>
          </div>
        ) : null}
      </div>
      <div className="flex items-center justify-center">
        <HeroMedia section={section} exam={exam} />
      </div>
    </section>
  );
}

function HeroMedia({ section, exam }: { section: LandingSection; exam: ExamDefinition }) {
  if (!section.media) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-2xl border border-dashed border-border/60 bg-white/60 p-8 text-center text-muted-foreground">
        Immersive prep for {exam.name}
      </div>
    );
  }

  if (section.media.type === "illustration" || section.media.type === "image") {
    return (
      <div className="relative h-72 w-full sm:h-80">
        <Image
          src={section.media.src}
          alt={section.media.alt}
          fill
          className="rounded-2xl object-cover shadow-lg"
        />
      </div>
    );
  }

  return null;
}

function ProofSection({ section }: { section: LandingSection }) {
  if (!section.bullets) return null;
  return (
    <section className="space-y-8">
      <header className="space-y-2 text-center">
        <h2 className="text-2xl font-semibold">{section.headline}</h2>
        {section.subheadline ? (
          <p className="text-muted-foreground">{section.subheadline}</p>
        ) : null}
      </header>
      <div className="grid gap-6 sm:grid-cols-3">
        {section.bullets.map((bullet) => (
          <Card key={bullet.title}>
            <CardContent className="space-y-2 p-6">
              <h3 className="text-lg font-semibold">{bullet.title}</h3>
              <p className="text-sm text-muted-foreground">{bullet.body}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function FeaturesSection({ section, accent }: { section: LandingSection; accent: string }) {
  if (!section.bullets) return null;
  return (
    <section className="rounded-3xl border border-border/50 bg-white/80 p-8 shadow-sm">
      <div className="space-y-3">
        <h2 className="text-2xl font-semibold">{section.headline}</h2>
        {section.subheadline ? (
          <p className="text-muted-foreground">{section.subheadline}</p>
        ) : null}
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        {section.bullets.map((bullet, index) => {
          const featureIcons = [Icons.rocket, Icons.sparkles, Icons.brain];
          const FeatureIcon = featureIcons[index % featureIcons.length];
          return (
            <div key={bullet.title} className="rounded-2xl bg-muted/40 p-6">
              <span
                className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold"
                style={{
                  backgroundColor: accent,
                  color: 'white'
                }}
              >
                <FeatureIcon className="h-4 w-4" aria-hidden />
              </span>
            <h3 className="text-lg font-semibold">{bullet.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{bullet.body}</p>
          </div>
          );
        })}
      </div>
    </section>
  );
}

function CurriculumSection({ section }: { section: LandingSection }) {
  if (!section.bullets) return null;
  return (
    <section className="space-y-6">
      <div className="space-y-3">
        <h2 className="text-2xl font-semibold">{section.headline}</h2>
        {section.subheadline ? (
          <p className="text-muted-foreground">{section.subheadline}</p>
        ) : null}
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {section.bullets.map((bullet) => (
          <Card key={bullet.title} className="h-full border-none bg-gradient-to-br from-muted/40 to-muted/10">
            <CardContent className="space-y-2 p-6">
              <h3 className="text-lg font-semibold">{bullet.title}</h3>
              <p className="text-sm text-muted-foreground">{bullet.body}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function PricingSection({ section }: { section: LandingSection }) {
  if (!section.bullets) return null;
  return (
    <section className="space-y-6">
      <header className="space-y-3">
        <h2 className="text-2xl font-semibold">{section.headline}</h2>
        {section.subheadline ? (
          <p className="text-muted-foreground">{section.subheadline}</p>
        ) : null}
      </header>
      <div className="grid gap-6 md:grid-cols-3">
        {section.bullets.map((bullet, index) => (
          <Card
            key={bullet.title}
            className={cn(
              "flex h-full flex-col justify-between border-border/60",
              index === 1 && "border-2 border-primary shadow-lg"
            )}
          >
            <CardContent className="space-y-4 p-6">
              <div>
                <h3 className="text-xl font-semibold">{bullet.title}</h3>
                <Separator className="my-4" />
                <p className="text-sm text-muted-foreground">{bullet.body}</p>
              </div>
              <Button variant={index === 1 ? "default" : "outline"}>
                Get started
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function FAQSection({ section }: { section: LandingSection }) {
  if (!section.faq) return null;
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold">{section.headline}</h2>
      <div className="space-y-4">
        {section.faq.map((item) => (
          <div key={item.question} className="rounded-2xl border border-border/60 bg-white/70 p-6 shadow-sm">
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <Icons.compass className="h-4 w-4 text-primary" aria-hidden />
              {item.question}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">{item.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
