"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import type { Route } from "next";
import type { UrlObject } from "url";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { RadarSkillCard } from "@/components/insights/radar-skill-card";
import { Icons, type Icon } from "@/components/icons";
import { useExamStore } from "@/store/exam";
import { useSrsStore } from "@/store/srs";
import { summarizeProgress } from "@/lib/ai";
import type { ExamDefinition } from "@/lib/exam-registry";
import { cn } from "@/lib/utils";

type DashboardViewProps = {
  exams: ExamDefinition[];
};

type CoachMessage = {
  headline: string;
  summary: string;
  highlights: string[];
};

type MissionItem = {
  title: string;
  duration: string;
  description: string;
  icon?: Icon;
};

export function DashboardView({ exams }: DashboardViewProps) {
  const t = useTranslations("dashboard");
  const te = useTranslations("exams");
  const examSlug = useExamStore((state) => state.examSlug);
  const targetBand = useExamStore((state) => state.targetBand);
  const profileType = useExamStore((state) => state.profileType);
  const currentExam = useMemo(() => {
    if (!exams.length) return undefined;
    return exams.find((exam) => exam.slug === examSlug) ?? exams[0];
  }, [examSlug, exams]);

  const skillHistory = useMemo(() => {
    if (!currentExam) return [];
    return currentExam.skills.map((skill) => ({
      skillId: skill.id,
      datapoints: [
        { date: '2024-01-01', score: 5 },
        { date: '2024-01-10', score: 5.8 },
        { date: '2024-01-20', score: 6.2 }
      ]
    }));
  }, [currentExam]);

  const progressSummary = currentExam
    ? summarizeProgress({ examSlug: currentExam.slug, skillHistory })
    : undefined;

  const readiness = progressSummary
    ? progressSummary.radar.reduce((acc, item) => acc + item.value, 0) /
      (progressSummary.radar.length || 1)
    : 0;

  const estimatedWeeks = Math.max(4, Math.round(12 - readiness));

  const { dueToday, upcoming } = useSrsStore();
  const [coachMessage, setCoachMessage] = useState<CoachMessage | null>(null);

  useEffect(() => {
    async function loadCoachMessage() {
      const response = await fetch(`/api/coach/weekly-recap?exam=${currentExam?.slug ?? ''}`);
      if (response.ok) {
        const data = (await response.json()) as CoachMessage;
        setCoachMessage(data);
      }
    }
    loadCoachMessage();
  }, [currentExam?.slug]);

  if (!currentExam) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <Card>
          <CardHeader>
            <CardTitle>{t("empty.title")}</CardTitle>
            <CardDescription>{t("empty.description")}</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  const miniTaskPrompt = currentExam.sections.find((section) => section.id === 'writing')?.tasks[0]?.promptExample;
  const mission: MissionItem[] = [
    {
      title: t("missions.items.warmup.title"),
      duration: t("missions.items.warmup.duration"),
      description: t("missions.items.warmup.description"),
      icon: Icons.timer
    },
    {
      title: t("missions.items.microSkill.title"),
      duration: t("missions.items.microSkill.duration"),
      description: t("missions.items.microSkill.description"),
      icon: Icons.brain
    },
    {
      title: t("missions.items.miniTask.title"),
      duration: t("missions.items.miniTask.duration"),
      description: miniTaskPrompt ?? t("missions.items.miniTask.description"),
      icon: Icons.target
    },
    {
      title: t("missions.items.reflection.title"),
      duration: t("missions.items.reflection.duration"),
      description: t("missions.items.reflection.description"),
      icon: Icons.sparkles
    }
  ];

  const quickActions: Array<{ href: Route | UrlObject; label: string; caption: string; icon: Icon }> = [
    { href: "/simulate" as Route, label: t("quickActions.items.simulate.label"), caption: t("quickActions.items.simulate.caption"), icon: Icons.gauge },
    { href: "/voice" as Route, label: t("quickActions.items.voice.label"), caption: t("quickActions.items.voice.caption"), icon: Icons.mic },
    { href: "/results" as Route, label: t("quickActions.items.results.label"), caption: t("quickActions.items.results.caption"), icon: Icons.trendingUp }
  ];

  return (
    <div className="bg-gradient-to-b from-background to-muted/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-8">
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">{t("header.label")}</p>
            <h1 className="text-3xl font-semibold">{t("header.title", { exam: currentExam.name })}</h1>
            <p className="text-muted-foreground">
              {t("header.target", { target: targetBand ?? "—", weeks: estimatedWeeks })}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button asChild>
              <Link href="/train">{t("missions.ctaStart")}</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/simulate">{t("missions.ctaSimulate")}</Link>
            </Button>
          </div>
        </header>

        {profileType === 'guest' ? (
          <Card className="border-dashed border-border/70 bg-muted/20">
            <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1 text-sm text-muted-foreground">
                <p className="font-medium text-foreground">{t("guestBanner.title")}</p>
                <p>{t("guestBanner.body")}</p>
              </div>
              <Button variant="secondary" asChild>
                <Link href="/create-account">{t("guestBanner.cta")}</Link>
              </Button>
            </CardContent>
          </Card>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-primary/40">
            <CardHeader>
              <CardTitle>{t("readiness.title")}</CardTitle>
              <CardDescription>{t("readiness.description")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between text-sm">
                  <span>{t("readiness.overall")}</span>
                  <span className="font-semibold">{readiness.toFixed(1)} / 9</span>
                </div>
                <Progress value={Math.min(100, (readiness / 9) * 100)} className="mt-2 h-2" />
              </div>
              <p className="text-sm text-muted-foreground">
                {progressSummary?.momentum ?? t("readiness.momentumFallback")}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t("srs.title")}</CardTitle>
              <CardDescription>{t("srs.description")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-primary/10 px-4 py-2 text-center">
                  <p className="text-xs uppercase text-primary">{t("srs.dueToday")}</p>
                  <p className="text-2xl font-semibold">{dueToday.length}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">
                    {dueToday.length ? t("srs.hasDue") : t("srs.empty")}
                  </p>
                  {upcoming.length ? (
                    <p className="text-xs text-muted-foreground">{t("srs.upcoming", { count: upcoming.length })}</p>
                  ) : null}
                </div>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href={{ pathname: "/train", query: { srs: "1" } }}>{t("srs.cta")}</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <RadarSkillCard
              title={t("skillRadar.title")}
              subtitle={t("skillRadar.subtitle")}
              skills={progressSummary?.radar.map((item, index) => {
                const skill = currentExam.skills[index];
                const skillId = skill?.id ?? item.skillId;
                return {
                  ...item,
                  label: te(`${currentExam.slug}.skills.${skillId}`, { fallback: skill?.label ?? item.skillId })
                };
              }) ?? []}
            />

            <Card>
              <CardHeader>
                <CardTitle>{t("missions.title")}</CardTitle>
                <CardDescription>{t("missions.subtitle")}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mission.map((item) => (
                  <MissionRow key={item.title} item={item} />
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{t("quickActions.title")}</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3 text-sm">
                {quickActions.map((action) => (
                  <QuickAction key={action.label} href={action.href} label={action.label} caption={action.caption} icon={action.icon} />
                ))}
              </CardContent>
            </Card>

            <Card className="border-primary/30">
              <CardHeader>
                <CardTitle>{t("coachMessage.title")}</CardTitle>
                <CardDescription>{t("coachMessage.description")}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                {coachMessage ? (
                  <>
                    <p className="font-medium text-foreground">{coachMessage.headline}</p>
                    <p>{coachMessage.summary}</p>
                    <ul className="space-y-2">
                      {coachMessage.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2">
                          <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p>{t("coachMessage.loading")}</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function MissionRow({ item }: { item: MissionItem }) {
  const IconComponent = item.icon ?? Icons.sparkles;
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-border/70 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
          <IconComponent className="h-4 w-4" aria-hidden />
        </span>
        <div>
          <p className="text-sm font-semibold">{item.title}</p>
          <p className="text-xs text-muted-foreground">{item.description}</p>
        </div>
      </div>
      <Badge variant="secondary">{item.duration}</Badge>
    </div>
  );
}

function QuickAction({ href, label, caption, icon }: { href: Route | UrlObject; label: string; caption: string; icon: Icon }) {
  const IconComponent = icon;
  return (
    <Link
      href={href}
      className={cn(
        "flex flex-col gap-2 rounded-xl border border-border/70 p-4 transition-colors hover:border-primary hover:bg-primary/5"
      )}
    >
      <span className="flex items-center gap-2 text-sm font-semibold">
        <IconComponent className="h-4 w-4 text-primary" aria-hidden />
        {label}
      </span>
      <span className="text-xs text-muted-foreground">{caption}</span>
    </Link>
  );
}
