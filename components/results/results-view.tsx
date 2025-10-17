"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RadarSkillCard } from "@/components/insights/radar-skill-card";
import { useExamStore } from "@/store/exam";
import { summarizeProgress } from "@/lib/ai";
import type { ExamDefinition } from "@/lib/exam-registry";

type ResultsViewProps = {
  exams: ExamDefinition[];
};

const defaultAttempts = [
  {
    id: 'attempt-1',
    label: 'Simulation 2 • 18 Feb',
    score: 6.8,
    delta: '+0.4',
    notes: 'Improved inference accuracy. Watch timing on writing task 2.'
  },
  {
    id: 'attempt-0',
    label: 'Diagnostic • 10 Feb',
    score: 6.4,
    delta: 'baseline',
    notes: 'Target connectors and lexical variety.'
  }
];

export function ResultsView({ exams }: ResultsViewProps) {
  const t = useTranslations("results");
  const te = useTranslations("exams");
  const examSlug = useExamStore((state) => state.examSlug);
  const profileType = useExamStore((state) => state.profileType);
  const exam = useMemo(() => exams.find((item) => item.slug === examSlug) ?? exams[0], [exams, examSlug]);

  const skillHistory = useMemo(() => {
    if (!exam) return [];
    return exam.skills.map((skill) => ({
      skillId: skill.id,
      datapoints: [
        { date: '2024-02-10', score: 6 },
        { date: '2024-02-18', score: 6.8 }
      ]
    }));
  }, [exam]);

  const summary = exam ? summarizeProgress({ examSlug: exam.slug, skillHistory }) : undefined;
  const overall = summary
    ? summary.radar.reduce((acc, item) => acc + item.value, 0) / (summary.radar.length || 1)
    : 0;

  const attempts = t.raw("attempts.items") as Array<{ id: string; label: string; score: number; delta: string; notes: string }> | undefined;
  const attemptItems = (attempts ?? defaultAttempts).map((attempt, index) => ({
    id: attempt.id ?? defaultAttempts[index]?.id ?? `attempt-${index}`,
    label: attempt.label ?? defaultAttempts[index]?.label ?? "",
    score: Number(attempt.score ?? defaultAttempts[index]?.score ?? 0),
    delta: attempt.delta ?? defaultAttempts[index]?.delta ?? "",
    notes: attempt.notes ?? defaultAttempts[index]?.notes ?? ""
  }));

  if (!exam) {
    return null;
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-12">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">{t("header.label")}</p>
        <h1 className="text-3xl font-semibold">{t("header.title", { exam: exam.name })}</h1>
        <p className="text-muted-foreground">{t("header.subtitle")}</p>
        {profileType === 'guest' ? (
          <div className="rounded-2xl border border-dashed border-border/60 bg-muted/20 p-3 text-xs text-muted-foreground">
            {t("header.guestNote")}
          </div>
        ) : null}
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t("estimatedBand.title")}</CardTitle>
            <CardDescription>{t("estimatedBand.description")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-semibold">{overall.toFixed(1)}</span>
              <Badge variant="secondary">{t("estimatedBand.badge", { target: summary?.radar[0]?.target ?? 7 })}</Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              {summary?.momentum ?? t("estimatedBand.momentumFallback")}
            </p>
            <div className="flex gap-3">
              <Button asChild>
                <Link href="/simulate">{t("estimatedBand.ctaSimulate")}</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/train">{t("estimatedBand.ctaTrain")}</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <RadarSkillCard
          title={t("skillBreakdown.title")}
          skills={summary?.radar.map((item, index) => {
            const skill = exam.skills[index];
            const skillId = skill?.id ?? item.skillId;
            return {
              ...item,
              label: te(`${exam.slug}.skills.${skillId}`, { fallback: skill?.label ?? item.skillId })
            };
          }) ?? []}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t("attempts.title")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {attemptItems.map((attempt) => (
            <div key={attempt.id} className="rounded-xl border border-border/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold">{attempt.label}</span>
                <span className="text-sm">{attempt.score.toFixed(1)} <span className="text-xs text-muted-foreground">({attempt.delta})</span></span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{attempt.notes}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t("nextSteps.title")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          {summary?.focusNext.map((item) => (
            <div key={item} className="rounded-xl bg-muted/40 p-3">
              {item}
            </div>
          )) ?? <p>{t("nextSteps.fallback")}</p>}
        </CardContent>
      </Card>
    </div>
  );
}
