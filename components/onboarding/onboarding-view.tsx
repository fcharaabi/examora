"use client";
import { useEffect, useMemo, useState } from "react";
import { useForm, type UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/components/ui/use-toast";
import { onboardingSchema, type OnboardingFormValues } from "@/schemas/onboarding";
import type { ExamDefinition } from "@/lib/exam-registry";
import { useExamStore } from "@/store/exam";
import { trackEvent } from "@/lib/analytics/events";
import { cn } from "@/lib/utils";

const targetBands: Record<string, string[]> = {
  french: ["CLB 7", "CLB 8", "CLB 9", "C1"],
  english: ["Band 6.0", "Band 6.5", "Band 7.0", "Band 7.5", "Band 8.0"],
  business: ["600", "650", "700", "750"],
  it: ["Pass", "Above target"]
};

const currentLevels: Record<string, string[]> = {
  french: ["CLB 5 or below", "CLB 6", "CLB 7-8", "CLB 9+"],
  english: ["Band 5.0", "Band 5.5", "Band 6.0", "Band 6.5", "Band 7.0+"],
  business: ["Below 600", "600-640", "650-690", "700+"],
  it: ["Foundational", "Comfortable", "Ready for the exam"]
};

const weeklyOptions = [3, 5, 7] as const;

type StepField = "examSlug" | "targetBand" | "currentLevel" | "weeklyHours" | "profileType";

type StepConfig = {
  id: "exam" | "target" | "current" | "cadence" | "profile" | "privacy" | "diagnostic";
  title: string;
  description: string;
  fields?: StepField[];
};

type OnboardingViewProps = {
  exams: ExamDefinition[];
  startMode?: "guest" | "account";
};

export function OnboardingView({ exams, startMode }: OnboardingViewProps) {
  const router = useRouter();
  const t = useTranslations("onboarding");
  const tc = useTranslations("common");
  const te = useTranslations("exams");
  const setExam = useExamStore((state) => state.setExam);
  const setTargetBand = useExamStore((state) => state.setTargetBand);
  const setCurrentLevel = useExamStore((state) => state.setCurrentLevel);
  const setStudyHours = useExamStore((state) => state.setStudyHours);
  const setProfileType = useExamStore((state) => state.setProfileType);

  const firstExam = exams[0];
  const firstExamCategory = firstExam?.category ?? "french";
  const form = useForm<OnboardingFormValues>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      examSlug: firstExam?.slug ?? "",
      targetBand: targetBands[firstExamCategory]?.[0] ?? "",
      currentLevel: currentLevels[firstExamCategory]?.[0] ?? "",
      weeklyHours: weeklyOptions[0] ?? 3,
      profileType: "guest",
      consents: {
        analytics: false,
        modelTraining: false
      }
    }
  });

  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const examSlug = form.watch("examSlug");
  const profileType = form.watch("profileType");
  const selectedExam = exams.find((exam) => exam.slug === examSlug) ?? firstExam;
  const availableBands = targetBands[selectedExam?.category ?? "french"] ?? [];
  const availableLevels = currentLevels[selectedExam?.category ?? "french"] ?? [];

  const steps = useMemo<StepConfig[]>(
    () => (
      [
        {
          id: "exam",
          title: t("steps.exam.title"),
          description: t("steps.exam.description"),
          fields: ["examSlug"]
        },
        {
          id: "target",
          title: t("steps.target.title"),
          description: t("steps.target.description"),
          fields: ["targetBand"]
        },
        {
          id: "current",
          title: t("steps.current.title"),
          description: t("steps.current.description"),
          fields: ["currentLevel"]
        },
        {
          id: "cadence",
          title: t("steps.cadence.title"),
          description: t("steps.cadence.description"),
          fields: ["weeklyHours"]
        },
        {
          id: "profile",
          title: t("steps.profile.title"),
          description: t("steps.profile.description"),
          fields: ["profileType"]
        },
        {
          id: "privacy",
          title: t("steps.privacy.title"),
          description: t("steps.privacy.description")
        },
        {
          id: "diagnostic",
          title: t("steps.diagnostic.title"),
          description: t("steps.diagnostic.description")
        }
      ]
    ),
    [t]
  );

  const whyWeAskItems = t.raw("sidebar.whyWeAsk.items") as string[];

  const resolvedSteps = steps.filter((step) => step.id !== "privacy" || profileType === "account");

  useEffect(() => {
    setActiveStepIndex((index) => Math.min(index, Math.max(resolvedSteps.length - 1, 0)));
  }, [resolvedSteps.length]);

  useEffect(() => {
    if (startMode === "account" && profileType !== "account") {
      form.setValue("profileType", "account", { shouldDirty: true, shouldValidate: false });
    }
  }, [startMode, profileType, form]);

  useEffect(() => {
    if (startMode === "account" && profileType === "account") {
      const profileIndex = resolvedSteps.findIndex((step) => step.id === "profile");
      if (profileIndex >= 0) {
        setActiveStepIndex(profileIndex);
      }
    }
  }, [startMode, profileType, resolvedSteps]);

  const effectiveStepIndex = Math.min(activeStepIndex, Math.max(resolvedSteps.length - 1, 0));
  const currentStep = resolvedSteps[effectiveStepIndex]!;
  const isLastStep = effectiveStepIndex === resolvedSteps.length - 1;
  const isFirstStep = effectiveStepIndex === 0;

  const handleExamChange = (slug: string) => {
    const exam = exams.find((item) => item.slug === slug);
    const category = exam?.category ?? selectedExam?.category ?? firstExamCategory;
    const bands = targetBands[category] ?? availableBands;
    const levels = currentLevels[category] ?? availableLevels;
    form.setValue("examSlug", slug, { shouldValidate: true });
    form.setValue("targetBand", bands[0] ?? "", { shouldValidate: false, shouldDirty: true });
    form.setValue("currentLevel", levels[0] ?? "", { shouldValidate: false, shouldDirty: true });
  };

  const goToNextStep = async () => {
    const fields = currentStep?.fields;
    if (fields && fields.length > 0) {
      const valid = await form.trigger(fields);
      if (!valid) {
        return;
      }
    }
    if (!isLastStep) {
      setActiveStepIndex((index) => Math.min(index + 1, resolvedSteps.length - 1));
    }
  };

  const goToPreviousStep = () => {
    if (!isFirstStep) {
      setActiveStepIndex((index) => Math.max(index - 1, 0));
    }
  };

  const onSubmit = (values: OnboardingFormValues) => {
    const parsed = onboardingSchema.parse(values);
    const consents =
      parsed.profileType === "guest"
        ? { analytics: false, modelTraining: false }
        : parsed.consents;
    setExam(parsed.examSlug);
    setTargetBand(parsed.targetBand);
    setCurrentLevel(parsed.currentLevel);
    setStudyHours(parsed.weeklyHours);
    setProfileType(parsed.profileType);
    trackEvent(
      "onboarding.completed",
      {
        exam: parsed.examSlug,
        targetBand: parsed.targetBand,
        currentLevel: parsed.currentLevel,
        weeklyHours: parsed.weeklyHours,
        profileType: parsed.profileType,
        consents
      },
      consents.analytics
    );

    toast({
      title: t("toast.title"),
      description:
        parsed.profileType === "guest" ? t("toast.guest") : t("toast.account")
    });

    router.push(`/diagnostic?exam=${parsed.examSlug}`);
  };

  return (
    <div className="bg-gradient-to-b from-background via-background to-muted/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-24 pt-12 lg:flex-row lg:px-8">
        <aside className="space-y-6 lg:w-[320px]">
          <Badge className="bg-primary/10 text-primary">{t("badge")}</Badge>
          <div className="space-y-3">
            <h1 className="text-3xl font-semibold">{t("title")}</h1>
            <p className="text-muted-foreground">{t("intro")}</p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-white/70 p-6 shadow-sm">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">{t("sidebar.whyWeAsk.title")}</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {whyWeAskItems.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-border/60 bg-white/70 p-6 shadow-sm">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">{t("progress.title")}</h2>
            <ol className="mt-4 space-y-3">
              {resolvedSteps.map((step, index) => {
                const status = index < effectiveStepIndex ? "done" : index === effectiveStepIndex ? "active" : "upcoming";
                return (
                  <li key={step.id} className="flex items-start gap-3">
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                        status === "done" && "bg-primary text-primary-foreground",
                        status === "active" && "border border-primary text-primary",
                        status === "upcoming" && "border border-border text-muted-foreground"
                      )}
                    >
                      {index + 1}
                    </span>
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-foreground">{step.title}</p>
                      <p className="text-xs text-muted-foreground">{step.description}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </aside>

        <section className="flex-1">
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
            <Card className="border-border/60 bg-white/80 shadow-sm">
              <CardContent className="space-y-6 p-6">
                <header className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    {t("progress.indicator", { current: effectiveStepIndex + 1, total: resolvedSteps.length })}
                  </p>
                  <h2 className="text-2xl font-semibold text-foreground">{currentStep.title}</h2>
                  <p className="text-sm text-muted-foreground">{currentStep.description}</p>
                </header>
                {renderStepContent({
                  currentStepId: currentStep.id,
                  exams,
                  form,
                  selectedExam,
                  availableBands,
                  availableLevels,
                  handleExamChange,
                  profileType,
                  t,
                  te,
                  tc
                })}
              </CardContent>
            </Card>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">{tc("noPayment")}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {!isFirstStep ? (
                  <Button type="button" variant="ghost" onClick={goToPreviousStep}>
                    {t("buttons.back")}
                  </Button>
                ) : null}
                {!isLastStep ? (
                  <Button type="button" onClick={goToNextStep}>
                    {t("buttons.continue")}
                  </Button>
                ) : (
                  <Button type="submit" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? t("buttons.submitting") : t("buttons.submit")}
                  </Button>
                )}
              </div>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}

type ConsentToggleProps = {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

function ConsentToggle({ id, label, description, checked, onChange }: ConsentToggleProps) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-border/70 bg-white/80 p-4">
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <Switch id={id} checked={checked} onCheckedChange={onChange} />
    </label>
  );
}

type StepContentProps = {
  currentStepId: StepConfig["id"];
  exams: ExamDefinition[];
  form: UseFormReturn<OnboardingFormValues>;
  selectedExam?: ExamDefinition;
  availableBands: string[];
  availableLevels: string[];
  handleExamChange: (slug: string) => void;
  profileType: OnboardingFormValues["profileType"];
  t: ReturnType<typeof useTranslations>;
  te: ReturnType<typeof useTranslations>;
  tc: ReturnType<typeof useTranslations>;
};

function renderStepContent({
  currentStepId,
  exams,
  form,
  selectedExam,
  availableBands,
  availableLevels,
  handleExamChange,
  profileType,
  t,
  te,
  tc
}: StepContentProps) {
  switch (currentStepId) {
    case "exam":
      return (
        <div className="grid gap-4 md:grid-cols-2">
          {exams.map((exam) => {
            const isActive = form.watch("examSlug") === exam.slug;
            const categoryLabel = t(`exam.category.${exam.category}`, { fallback: exam.category });
            const translationNamespace = exam.id ?? exam.slug;
            const shortDescription = te(`${translationNamespace}.shortDescription`, {
              fallback: exam.shortDescription
            });
            const skillPreview = exam.skills
              .slice(0, 2)
              .map((skill) => te(`${translationNamespace}.skills.${skill.id}`, { fallback: skill.label }))
              .join(" · ");
            return (
              <button
                type="button"
                key={exam.slug}
                onClick={() => handleExamChange(exam.slug)}
                className={cn(
                  "rounded-2xl border p-5 text-left transition-all",
                  isActive ? "border-primary bg-primary/5 shadow-md" : "border-border hover:border-primary/40"
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">{categoryLabel}</p>
                    <h3 className="text-lg font-semibold text-foreground">{exam.name}</h3>
                    <p className="text-sm text-muted-foreground">{shortDescription}</p>
                  </div>
                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                    {skillPreview}
                  </span>
                </div>
              </button>
            );
          })}
          {form.formState.errors.examSlug ? (
            <p className="col-span-full text-sm text-destructive">{form.formState.errors.examSlug.message}</p>
          ) : null}
        </div>
      );
    case "target":
      return (
        <div className="space-y-3">
          <div className="space-y-1">
            <Label htmlFor="targetBand">{t("target.label")}</Label>
            <p className="text-sm text-muted-foreground">
              {t("target.helper", { exam: selectedExam?.name ?? t("diagnosticPreview.fields.exam") })}
            </p>
          </div>
          <RadioGroup
            value={form.watch("targetBand")}
            onValueChange={(value) => form.setValue("targetBand", value, { shouldValidate: true })}
            className="grid gap-3 sm:grid-cols-2"
          >
            {availableBands.map((band) => (
              <label
                key={band}
                className="flex cursor-pointer items-center justify-between rounded-xl border border-border/70 px-4 py-3 text-sm transition hover:border-primary"
              >
                <span>{band}</span>
                <RadioGroupItem value={band} />
              </label>
            ))}
          </RadioGroup>
          {form.formState.errors.targetBand ? (
            <p className="text-sm text-destructive">{form.formState.errors.targetBand.message}</p>
          ) : null}
        </div>
      );
    case "current":
      return (
        <div className="space-y-3">
          <div className="space-y-1">
            <Label htmlFor="currentLevel">{t("current.label")}</Label>
            <p className="text-sm text-muted-foreground">{t("current.helper")}</p>
          </div>
          <RadioGroup
            value={form.watch("currentLevel")}
            onValueChange={(value) => form.setValue("currentLevel", value, { shouldValidate: true })}
            className="grid gap-3 sm:grid-cols-2"
          >
            {availableLevels.map((level) => (
              <label
                key={level}
                className="flex cursor-pointer items-center justify-between rounded-xl border border-border/70 px-4 py-3 text-sm transition hover:border-primary"
              >
                <span>{level}</span>
                <RadioGroupItem value={level} />
              </label>
            ))}
          </RadioGroup>
          {form.formState.errors.currentLevel ? (
            <p className="text-sm text-destructive">{form.formState.errors.currentLevel.message}</p>
          ) : null}
        </div>
      );
    case "cadence":
      return (
        <div className="space-y-3">
          <div className="space-y-1">
            <Label htmlFor="weeklyHours">{t("weekly.label")}</Label>
            <p className="text-sm text-muted-foreground">{t("weekly.helper")}</p>
          </div>
          <RadioGroup
            value={String(form.watch("weeklyHours"))}
            onValueChange={(value) => form.setValue("weeklyHours", Number(value), { shouldValidate: true })}
            className="grid gap-3 sm:grid-cols-3"
          >
            {weeklyOptions.map((option) => (
              <label
                key={option}
                className="flex cursor-pointer flex-col gap-1 rounded-xl border border-border/70 px-4 py-3 text-left text-sm transition hover:border-primary"
              >
                <span className="font-medium text-foreground">{t(`weekly.options.${option}.label`)}</span>
                <span className="text-xs text-muted-foreground">{t(`weekly.options.${option}.helper`)}</span>
                <div className="ml-auto">
                  <RadioGroupItem value={String(option)} />
                </div>
              </label>
            ))}
          </RadioGroup>
          {form.formState.errors.weeklyHours ? (
            <p className="text-sm text-destructive">{form.formState.errors.weeklyHours.message}</p>
          ) : null}
        </div>
      );
    case "profile": {
      const onProfileChange = (value: string) => {
        const nextValue = (value === "account" ? "account" : "guest") as OnboardingFormValues["profileType"];
        form.setValue("profileType", nextValue, { shouldValidate: true });
        if (nextValue === "guest") {
          form.setValue("consents.analytics", false, { shouldDirty: true });
          form.setValue("consents.modelTraining", false, { shouldDirty: true });
        }
      };

      return (
        <div className="space-y-3">
          <div className="space-y-1">
            <Label htmlFor="profileType">{t("profile.label")}</Label>
            <p className="text-sm text-muted-foreground">{t("profile.helper")}</p>
          </div>
          <RadioGroup
            value={profileType}
            onValueChange={onProfileChange}
            className="grid gap-3 sm:grid-cols-2"
          >
            <label
              className={cn(
                "flex cursor-pointer items-start justify-between gap-3 rounded-xl border border-border/70 px-4 py-3 text-left text-sm transition hover:border-primary",
                profileType === "guest" && "border-primary bg-primary/5 shadow-sm"
              )}
            >
              <div className="space-y-1">
                <span className="font-medium text-foreground">{t("profile.options.guest.title")}</span>
                <span className="text-xs text-muted-foreground">{t("profile.options.guest.description")}</span>
              </div>
              <RadioGroupItem value="guest" className="mt-1" />
            </label>
            <label
              className={cn(
                "flex cursor-pointer items-start justify-between gap-3 rounded-xl border border-border/70 px-4 py-3 text-left text-sm transition hover:border-primary",
                profileType === "account" && "border-primary bg-primary/5 shadow-sm"
              )}
            >
              <div className="space-y-1">
                <span className="font-medium text-foreground">{t("profile.options.account.title")}</span>
                <span className="text-xs text-muted-foreground">{t("profile.options.account.description")}</span>
              </div>
              <RadioGroupItem value="account" className="mt-1" />
            </label>
          </RadioGroup>
          {form.formState.errors.profileType ? (
            <p className="text-sm text-destructive">{form.formState.errors.profileType.message}</p>
          ) : null}
        </div>
      );
    }
    case "privacy":
      return (
        <div className="space-y-6">
          <div className="rounded-2xl border border-dashed border-border/70 bg-muted/20 p-4 text-sm text-muted-foreground">
            {t("privacy.helper")}
            <br />
            <Link href="/privacy" className="mt-2 inline-flex items-center text-xs font-medium text-primary underline-offset-2 hover:underline">
              {tc("readPrivacyPolicy")}
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <ConsentToggle
              id="analytics"
              label={t("privacy.analytics.label")}
              description={t("privacy.analytics.description")}
              checked={form.watch("consents.analytics")}
              onChange={(checked) => form.setValue("consents.analytics", checked)}
            />
            <ConsentToggle
              id="modelTraining"
              label={t("privacy.modelTraining.label")}
              description={t("privacy.modelTraining.description")}
              checked={form.watch("consents.modelTraining")}
              onChange={(checked) => form.setValue("consents.modelTraining", checked)}
            />
          </div>
        </div>
      );
    case "diagnostic": {
      const weeklyHours = form.watch("weeklyHours");
      const targetBandValue = form.watch("targetBand");
      const currentLevelValue = form.watch("currentLevel");
      const analyticsOptIn = form.watch("consents.analytics");
      const modelTrainingOptIn = form.watch("consents.modelTraining");
      const weeklyLabel = t(`weekly.options.${weeklyHours}.label`, { fallback: `${weeklyHours} hrs` });
      const analyticsStatus = t("diagnosticPreview.analyticsStatus", {
        status: analyticsOptIn ? t("diagnosticPreview.statusOn") : t("diagnosticPreview.statusOff")
      });
      const modelStatus = t("diagnosticPreview.modelStatus", {
        status: modelTrainingOptIn ? t("diagnosticPreview.statusOn") : t("diagnosticPreview.statusOff")
      });

      return (
        <div className="space-y-6">
          <Card className="border-border/60 bg-white/80">
            <CardContent className="space-y-4 p-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground">{t("diagnosticPreview.title")}</h3>
                <p className="text-sm text-muted-foreground">{t("diagnosticPreview.subtitle")}</p>
              </div>
              <dl className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">{t("diagnosticPreview.fields.exam")}</dt>
                  <dd className="font-medium text-foreground">{selectedExam?.name ?? t("diagnosticPreview.fields.exam")}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">{t("diagnosticPreview.fields.target")}</dt>
                  <dd className="font-medium text-foreground">{targetBandValue || "—"}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">{t("diagnosticPreview.fields.currentLevel")}</dt>
                  <dd className="font-medium text-foreground">{currentLevelValue || "—"}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">{t("diagnosticPreview.fields.weeklyFocus")}</dt>
                  <dd className="font-medium text-foreground">{weeklyLabel}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">{t("diagnosticPreview.fields.profileMode")}</dt>
                  <dd className="font-medium text-foreground">
                    {profileType === "guest" ? t("diagnosticPreview.profileGuest") : t("diagnosticPreview.profileAccount")}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>
          {profileType === "guest" ? (
            <div className="rounded-2xl border border-dashed border-border/70 bg-muted/20 p-4 text-sm text-muted-foreground">
              {t("diagnosticPreview.guestNote")}
            </div>
          ) : (
            <div className="rounded-2xl border border-border/60 bg-white/80 p-4 text-sm text-muted-foreground">
              {t("diagnosticPreview.accountNote")}
              <ul className="mt-3 space-y-1 text-xs text-muted-foreground">
                <li>{analyticsStatus}</li>
                <li>{modelStatus}</li>
              </ul>
            </div>
          )}
        </div>
      );
    }
    default:
      return null;
  }
}
