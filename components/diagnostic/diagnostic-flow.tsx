"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";
import type { ExamDefinition } from "@/lib/exam-registry";
import { useExamStore } from "@/store/exam";
import type { SkillScore } from "@/lib/scoring";
import { RadarSkillCard } from "@/components/insights/radar-skill-card";
import { cn } from "@/lib/utils";

type DiagnosticFlowProps = {
  exam: ExamDefinition;
};

type StepKind = "choice" | "text";

type DiagnosticStep = {
  id: string;
  label: string;
  description: string;
  prompt: string;
  kind: StepKind;
};

type DiagnosticResult = {
  radar: Array<SkillScore & { label: string }>;
  readiness: number;
  summary: string;
  recommendations: string[];
};

const comfortOptions = ["confident", "needsReview", "unsure"] as const;


export function DiagnosticFlow({ exam }: DiagnosticFlowProps) {
  const router = useRouter();
  const t = useTranslations("diagnostic");
  const tc = useTranslations("common");
  const setDiagnosticCompleted = useExamStore((state) => state.setDiagnosticCompleted);
  const profileType = useExamStore((state) => state.profileType);
  const targetBand = useExamStore((state) => state.targetBand);
  const currentLevel = useExamStore((state) => state.currentLevel);
  const studyHoursPerWeek = useExamStore((state) => state.studyHoursPerWeek);
  const [stepIndex, setStepIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<DiagnosticResult | null>(null);

  const steps = useMemo<DiagnosticStep[]>(
    () =>
      exam.sections.map((section) => ({
        id: section.id,
        label: section.label,
        description: section.description ?? "",
        prompt: section.tasks[0]?.promptExample ?? t("fallbackPrompt"),
        kind: section.tasks.some((task) => task.type === "writing" || task.type === "speaking") ? "text" : "choice"
      })),
    [exam, t]
  );

  const currentStep = steps[stepIndex];

  const handleProgress = () => {
    if (stepIndex < steps.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      submitDiagnostic();
    }
  };

  const submitDiagnostic = async () => {
    setIsSubmitting(true);
    try {
      const examState = useExamStore.getState();
      const response = await fetch("/api/diagnostic/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          examSlug: exam.slug,
          targetBand: examState.targetBand ?? "",
          currentLevel: examState.currentLevel ?? undefined,
          studyHoursPerWeek: examState.studyHoursPerWeek ?? undefined,
          profileType: examState.profileType ?? "guest",
          steps: steps.map((step) => ({
            skillId: step.id,
            responses: [
              {
                promptId: `${step.id}-prompt`,
                answer: responses[step.id] ?? "",
                durationSeconds: 120
              }
            ]
          }))
        })
      });

      if (!response.ok) {
        throw new Error("Diagnostic submission failed");
      }

      const data = (await response.json()) as DiagnosticResult;
      setResult(data);
      setDiagnosticCompleted(true);
      toast({
        title: t("toastTitle"),
        description: examState.profileType === "guest" ? t("toastGuest") : t("toastAccount")
      });
    } catch (error) {
      console.error(error);
      toast({
        title: t("errorTitle"),
        description: t("errorDescription"),
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const cadenceValue = studyHoursPerWeek
    ? t("workflow.cadence.value", { hours: `${studyHoursPerWeek} hrs/week` })
    : t("workflow.cadence.missing");

  const targetValue = targetBand
    ? t("workflow.target.value", { target: targetBand })
    : t("workflow.target.missing");

  const levelValue = currentLevel
    ? t("workflow.current.value", { level: currentLevel })
    : t("workflow.current.missing");

  const workflowStepsBase = useMemo(() => {
    const base = [
      {
        id: "exam",
        title: t("workflow.exam.title"),
        description: exam.name ? t("workflow.exam.selected", { exam: exam.name }) : t("workflow.exam.missing")
      },
      {
        id: "target",
        title: t("workflow.target.title"),
        description: targetValue
      },
      {
        id: "current",
        title: t("workflow.current.title"),
        description: levelValue
      },
      {
        id: "cadence",
        title: t("workflow.cadence.title"),
        description: cadenceValue
      },
      {
        id: "profile",
        title: profileType === "guest" ? t("workflow.profile.guestTitle") : t("workflow.profile.accountTitle"),
        description:
          profileType === "guest"
            ? t("workflow.profile.guestDescription")
            : t("workflow.profile.accountDescription")
      },
      {
        id: "preview",
        title: t("workflow.preview.title"),
        description: t("workflow.preview.description")
      },
      {
        id: "run",
        title: t("workflow.run.title"),
        description: result ? t("workflow.run.done") : t("workflow.run.active")
      },
      {
        id: "plan",
        title: t("workflow.plan.title"),
        description: result ? t("workflow.plan.ready") : t("workflow.plan.pending")
      }
    ];

    if (profileType === "account") {
      base.splice(5, 0, {
        id: "privacy",
        title: t("workflow.privacy.title"),
        description: t("workflow.privacy.description")
      });
    }

    return base;
  }, [cadenceValue, exam.name, levelValue, profileType, result, t, targetValue]);

  const activeStepId = result ? "plan" : "run";
  const activeIndex = workflowStepsBase.findIndex((step) => step.id === activeStepId);

  const workflowSteps = workflowStepsBase.map((step, index) => ({
    ...step,
    status: index < activeIndex ? "done" : index === activeIndex ? "active" : "upcoming"
  }));

  const summaryPanel = (
    <aside className="space-y-4 lg:sticky lg:top-16">
      <Card className="border-border/60 bg-white/80">
        <CardHeader>
          <CardTitle>{t("workflow.title")}</CardTitle>
          <CardDescription>{t("workflow.description")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <ol className="space-y-3">
            {workflowSteps.map((step, index) => (
              <li key={step.id} className="flex items-start gap-3">
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                    step.status === "done" && "bg-primary text-primary-foreground",
                    step.status === "active" && "border border-primary text-primary",
                    step.status === "upcoming" && "border border-border text-muted-foreground"
                  )}
                >
                  {index + 1}
                </span>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-foreground">{step.title}</p>
                  <p className="text-xs text-muted-foreground">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>

      <Card className="border-border/60 bg-white/80">
        <CardHeader>
          <CardTitle>{t("diagnosticPreview.title")}</CardTitle>
          <CardDescription>{t("diagnosticPreview.subtitle")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <div className="flex items-center justify-between gap-3">
            <span className="text-muted-foreground">{t("diagnosticPreview.fields.exam")}</span>
            <span className="font-medium text-foreground">{exam.name}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-muted-foreground">{t("diagnosticPreview.fields.target")}</span>
            <span className="font-medium text-foreground">{targetBand ?? "—"}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-muted-foreground">{t("diagnosticPreview.fields.currentLevel")}</span>
            <span className="font-medium text-foreground">{currentLevel ?? "—"}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-muted-foreground">{t("diagnosticPreview.fields.weeklyFocus")}</span>
            <span className="font-medium text-foreground">{cadenceValue}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-muted-foreground">{t("diagnosticPreview.fields.profileMode")}</span>
            <span className="font-medium text-foreground">
              {profileType === "guest" ? t("diagnosticPreview.profileGuest") : t("diagnosticPreview.profileAccount")}
            </span>
          </div>
        </CardContent>
      </Card>
    </aside>
  );
  if (result) {
    return (
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-[320px_minmax(0,1fr)]">
        {summaryPanel}
        <div className="space-y-8">
          <Card className="border-primary/40">
            <CardHeader>
              <CardTitle>{t("results.title")}</CardTitle>
              <CardDescription>{result.summary}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <RadarSkillCard
                title={t("results.title")}
                subtitle={t("results.subtitle")}
                skills={result.radar}
              />
              <div className="grid gap-3">
                {result.recommendations.map((item) => (
                  <div key={item} className="rounded-xl bg-muted/50 p-4 text-sm text-muted-foreground">
                    {item}
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" onClick={() => router.push("/dashboard")}>
                  {t("results.ctaDashboard")}
                </Button>
                <Button variant="outline" onClick={() => router.push("/train")}>
                  {t("results.ctaTrain")}
                </Button>
                {profileType === "guest" ? (
                  <Button variant="secondary" asChild>
                    <Link href="/create-account">{t("results.ctaUpgrade")}</Link>
                  </Button>
                ) : null}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-[320px_minmax(0,1fr)]">
      {summaryPanel}
      <div className="space-y-8">
        <header className="space-y-3">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">{t("title")}</p>
          <h1 className="text-3xl font-semibold">
            {exam.name}: {currentStep.label}
          </h1>
          <p className="text-muted-foreground">{currentStep.description}</p>
          <p className="text-xs text-muted-foreground">{tc("scoreDisclaimer")}</p>
          {profileType === "guest" ? (
            <div className="rounded-2xl border border-dashed border-border/60 bg-muted/20 p-4 text-xs text-muted-foreground">
              {t("guestInfo")}
            </div>
          ) : null}
        </header>

        <Card>
          <CardContent className="space-y-6 p-6">
            <div className="rounded-2xl bg-muted/40 p-6">
              <p className="text-sm font-medium text-muted-foreground">{t("promptHeading")}</p>
              <p className="mt-2 text-lg">{currentStep.prompt}</p>
            </div>

            {currentStep.kind === "choice" ? (
              <div className="space-y-4">
                <Label>{t("choiceQuestion")}</Label>
                <RadioGroup
                  value={responses[currentStep.id] ?? ""}
                  onValueChange={(value) =>
                    setResponses((prev) => ({
                      ...prev,
                      [currentStep.id]: value
                    }))
                  }
                  className="grid gap-3 sm:grid-cols-3"
                >
                  {comfortOptions.map((option) => (
                    <label
                      key={option}
                      className="flex cursor-pointer items-center justify-between rounded-xl border border-border/70 px-4 py-3 text-sm hover:border-primary"
                    >
                      <span>{t(`options.${option}`)}</span>
                      <RadioGroupItem value={option} />
                    </label>
                  ))}
                </RadioGroup>
              </div>
            ) : (
              <div className="space-y-2">
                <Label htmlFor={`${currentStep.id}-response`}>{t("textQuestionLabel")}</Label>
                <Textarea
                  id={`${currentStep.id}-response`}
                  placeholder={t("textQuestionLabel")}
                  value={responses[currentStep.id] ?? ""}
                  onChange={(event) =>
                    setResponses((prev) => ({
                      ...prev,
                      [currentStep.id]: event.target.value
                    }))
                  }
                />
              </div>
            )}

            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">{tc("scoreDisclaimer")}</p>
              <Button onClick={handleProgress} disabled={isSubmitting}>
                {stepIndex === steps.length - 1
                  ? isSubmitting
                    ? t("submitting")
                    : t("submitFinal")
                  : t("submitNext")}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
