"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useExamStore } from "@/store/exam";
import type { ExamDefinition } from "@/lib/exam-registry";
import { toast } from "@/components/ui/use-toast";

type SimulationShellProps = {
  exams: ExamDefinition[];
};

type SimulationResult = {
  exam: string;
  overall: number;
  sections: Array<{
    id: string;
    label: string;
    score: number;
    strengths: string;
    focus: string;
  }>;
  disclaimer: string;
  nextSteps: string[];
};

export function SimulationShell({ exams }: SimulationShellProps) {
  const examSlug = useExamStore((state) => state.examSlug);
  const exam = useMemo(() => exams.find((item) => item.slug === examSlug) ?? exams[0], [exams, examSlug]);
  const [sectionIndex, setSectionIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(exam?.sections[0]?.durationMinutes ?? 10);
  const [results, setResults] = useState<SimulationResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 60000); // minute tick
    return () => clearInterval(interval);
  }, [isRunning]);

  useEffect(() => {
    const duration = exam?.sections[sectionIndex]?.durationMinutes ?? 10;
    setTimeLeft(duration);
  }, [exam?.sections, sectionIndex]);

  if (!exam) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12">
        <Card>
          <CardHeader>
            <CardTitle>No exam selected</CardTitle>
            <CardDescription>Complete onboarding to unlock simulations.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  const currentSection = exam.sections[sectionIndex];

  const handleStart = () => {
    setIsRunning(true);
    toast({ title: "Simulation started", description: "Stay focused—back navigation is disabled." });
  };

  const handleNextSection = () => {
    if (sectionIndex < exam.sections.length - 1) {
      setSectionIndex((prev) => prev + 1);
    } else {
      submitSimulation();
    }
  };

  const submitSimulation = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/simulation/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ examSlug: exam.slug })
      });
      if (!response.ok) throw new Error("Failed to submit simulation");
      const data = (await response.json()) as SimulationResult;
      setResults(data);
      setIsRunning(false);
    } catch (error) {
      console.error(error);
      toast({ title: "Submission failed", description: "Please try again.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (results) {
    return (
      <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-12">
        <Card>
          <CardHeader>
            <CardTitle>{results.exam} simulation results</CardTitle>
            <CardDescription>{results.disclaimer}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm font-semibold">Overall estimate: {results.overall.toFixed(1)}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {results.sections.map((section) => (
                <div key={section.id} className="rounded-xl border border-border/70 p-4">
                  <p className="text-sm font-medium">{section.label}</p>
                  <p className="text-lg font-semibold">{section.score.toFixed(1)}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{section.strengths}</p>
                  <p className="mt-2 text-xs text-muted-foreground">Focus: {section.focus}</p>
                </div>
              ))}
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              {results.nextSteps.map((step) => (
                <div key={step} className="rounded-xl bg-muted/40 p-3">
                  {step}
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <Button asChild>
                <Link href="/results">Review attempts</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/train">Plan targeted training</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-12">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Simulation mode</p>
        <h1 className="text-3xl font-semibold">{exam.name}</h1>
        <p className="text-muted-foreground">
          Timed sections, no back navigation. Use scratch paper if needed. Scores are estimates, not official.
        </p>
      </header>

      <div className="flex items-center justify-between rounded-xl border border-border/70 bg-muted/30 p-4 text-sm">
        <div>
          <p className="font-medium">Current section</p>
          <p className="text-muted-foreground">{currentSection?.label}</p>
        </div>
        <div>
          <p className="font-medium">Time remaining</p>
          <p className="text-muted-foreground">{timeLeft} min</p>
        </div>
        <div className="flex gap-3">
          {!isRunning ? (
            <Button onClick={handleStart}>Start simulation</Button>
          ) : (
            <Button onClick={handleNextSection} disabled={isSubmitting}>
              {sectionIndex === exam.sections.length - 1 ? 'Submit simulation' : 'Next section'}
            </Button>
          )}
        </div>
      </div>

      <Card className="opacity-100">
        <CardHeader>
          <CardTitle>{currentSection?.label}</CardTitle>
          <CardDescription>{currentSection?.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground">
          {currentSection?.tasks.map((task) => (
            <div key={task.id} className="rounded-2xl bg-muted/40 p-4">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">{task.type}</p>
              <p className="mt-2 text-base text-foreground">{task.promptExample ?? 'Respond according to the prompt.'}</p>
              <p className="mt-2 text-xs text-muted-foreground">Stay within the official constraints for this task.</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
