"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";
import { useTrainingSessionStore } from "@/store/training";
import { useExamStore } from "@/store/exam";
import { useSrsStore } from "@/store/srs";
import { RubricHeatmap, type RubricCell } from "@/components/insights/rubric-heatmap";
import type { ExamDefinition } from "@/lib/exam-registry";

type TrainingSessionProps = {
  exams: ExamDefinition[];
};

type WritingFeedbackResponse = {
  overall: number;
  bandLabel: string;
  rubric: RubricCell[];
  reasoning: string[];
  aiRewrite: string;
  socraticPrompt: string;
};

const microSkillOptions = [
  {
    id: "connector",
    question: "Choose the best connector to contrast two ideas:",
    options: ["Moreover", "However", "Consequently"],
    answer: "However",
    conceptTag: "connectors"
  },
  {
    id: "register",
    question: "Select the formal register alternative for 'ask':",
    options: ["Request", "Beg", "Tell"],
    answer: "Request",
    conceptTag: "register"
  }
];

export function TrainingSession({ exams }: TrainingSessionProps) {
  const examSlug = useExamStore((state) => state.examSlug);
  const exam = exams.find((item) => item.slug === examSlug) ?? exams[0];
  const { step, setStep, progress, addNote, reset } = useTrainingSessionStore();
  const { addMistake } = useSrsStore();
  const [selectedOption, setSelectedOption] = useState<string>("");
  const [microSkillIndex, setMicroSkillIndex] = useState(0);
  const [miniTaskResponse, setMiniTaskResponse] = useState("");
  const [feedback, setFeedback] = useState<WritingFeedbackResponse | null>(null);
  const [viewMode, setViewMode] = useState<"examiner" | "coach">("examiner");
  const [isLoading, setIsLoading] = useState(false);

  const currentMicroSkill = microSkillOptions[microSkillIndex % microSkillOptions.length];

  const handleWarmupComplete = () => {
    addNote("Warm-up completed");
    setStep("microSkill");
  };

  const handleMicroSkillSubmit = () => {
    if (!selectedOption) {
      toast({ title: "Pick an option", description: "Select the best answer to continue.", variant: "destructive" });
      return;
    }
    if (selectedOption !== currentMicroSkill.answer) {
      addMistake(currentMicroSkill.conceptTag);
      toast({ title: "Tagged for review", description: "We’ll resurface this concept in your SRS queue." });
    } else {
      toast({ title: "Nice", description: "Let’s apply it in a mini task." });
    }
    setSelectedOption("");
    setMicroSkillIndex((prev) => prev + 1);
    setStep("miniTask");
  };

  const handleMiniTaskSubmit = async () => {
    if (!miniTaskResponse.trim()) {
      toast({ title: "Add your response", description: "Write a short response to receive feedback.", variant: "destructive" });
      return;
    }
    setIsLoading(true);
    try {
      const response = await fetch("/api/feedback/writing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          examSlug: exam.slug,
          responseId: `training-${Date.now()}`,
          text: miniTaskResponse
        })
      });
      if (!response.ok) {
        throw new Error("Feedback request failed");
      }
      const data = (await response.json()) as WritingFeedbackResponse;
      setFeedback(data);
      setStep("feedback");
    } catch (error) {
      console.error(error);
      toast({ title: "Unable to fetch feedback", description: "Please try again shortly.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleReflectionComplete = () => {
    toast({ title: "Session complete", description: "Great job showing up today." });
    setStep("completed");
  };

  const restartSession = () => {
    setFeedback(null);
    setMiniTaskResponse("");
    setSelectedOption("");
    setViewMode("examiner");
    reset();
  };

  if (!exam) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12">
        <Card>
          <CardHeader>
            <CardTitle>No exam selected</CardTitle>
            <CardDescription>Complete onboarding to unlock training missions.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-12">
      <header className="flex flex-col gap-2">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Daily training session</p>
        <h1 className="text-3xl font-semibold">{exam.name} — Today’s focus</h1>
        <ProgressBar progress={progress} />
      </header>

      {step === "warmup" && (
        <Card>
          <CardHeader>
            <CardTitle>Warm-up • Retrieval burst</CardTitle>
            <CardDescription>
              Review two SRS cards or summarise a recent lesson aloud to prime retrieval.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <p className="text-sm text-muted-foreground">
              Try recalling yesterday’s feedback without looking. Explain a key takeaway in your own words.
            </p>
            <Button onClick={handleWarmupComplete}>I’m warmed up</Button>
          </CardContent>
        </Card>
      )}

      {step === "microSkill" && (
        <Card>
          <CardHeader>
            <CardTitle>Micro-skill drill</CardTitle>
            <CardDescription>Deliberate practice targeting connectors and register.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm font-medium">{currentMicroSkill.question}</p>
            <RadioGroup value={selectedOption} onValueChange={setSelectedOption} className="grid gap-3 sm:grid-cols-3">
              {currentMicroSkill.options.map((option) => (
                <label
                  key={option}
                  className="flex cursor-pointer items-center justify-between rounded-xl border border-border/80 px-4 py-3 text-sm hover:border-primary"
                >
                  <span>{option}</span>
                  <RadioGroupItem value={option} />
                </label>
              ))}
            </RadioGroup>
            <Button onClick={handleMicroSkillSubmit}>Next</Button>
          </CardContent>
        </Card>
      )}

      {step === "miniTask" && (
        <Card>
          <CardHeader>
            <CardTitle>Mini task</CardTitle>
            <CardDescription>
              Respond within 100 words. We’ll score it against CEFR descriptors — not an official score.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-2xl bg-muted/40 p-4 text-sm">
              {exam.sections.find((section) => section.id === 'writing')?.tasks[0]?.promptExample ??
                'Write a short response outlining your argument and supporting points.'}
            </div>
            <Textarea
              value={miniTaskResponse}
              onChange={(event) => setMiniTaskResponse(event.target.value)}
              placeholder="Draft your response here."
            />
            <div className="flex items-center gap-3">
              <Button onClick={handleMiniTaskSubmit} disabled={isLoading}>
                {isLoading ? 'Scoring…' : 'Get feedback'}
              </Button>
              <p className="text-xs text-muted-foreground">Tip: aim for clarity over length.</p>
            </div>
          </CardContent>
        </Card>
      )}

      {step === "feedback" && feedback && (
        <div className="grid gap-6 lg:grid-cols-2">
          <RubricHeatmap title="Examiner view" rubric={feedback.rubric} />
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Coach view</CardTitle>
                <CardDescription>{feedback.bandLabel}</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant={viewMode === 'examiner' ? 'default' : 'outline'} size="sm" onClick={() => setViewMode('examiner')}>
                  Examiner
                </Button>
                <Button variant={viewMode === 'coach' ? 'default' : 'outline'} size="sm" onClick={() => setViewMode('coach')}>
                  Coach
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              {viewMode === 'examiner' ? (
                <ul className="space-y-2">
                  {feedback.reasoning.map((item) => (
                    <li key={item} className="rounded-xl bg-muted/40 p-3">
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="rounded-xl bg-muted/50 p-4 whitespace-pre-wrap text-muted-foreground">
                  {feedback.aiRewrite}
                </div>
              )}
              <Button onClick={() => setStep("reflection")}>Continue</Button>
            </CardContent>
          </Card>
        </div>
      )}

      {step === "reflection" && feedback && (
        <Card>
          <CardHeader>
            <CardTitle>Socratic reflection</CardTitle>
            <CardDescription>{feedback.socraticPrompt}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea placeholder="Explain the structure choices you made…" onChange={(event) => addNote(event.target.value)} />
            <div className="flex gap-3">
              <Button onClick={handleReflectionComplete}>Finish session</Button>
              <Button variant="ghost" onClick={restartSession}>
                Restart flow
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === "completed" && (
        <Card className="border-primary/40">
          <CardHeader>
            <CardTitle>Session complete</CardTitle>
            <CardDescription>You showed up — that’s the hardest part.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <p className="text-sm text-muted-foreground">
              Next up: review your analytics on the dashboard or schedule a full simulation to cement gains.
            </p>
            <div className="flex gap-3">
              <Button asChild>
                <Link href="/dashboard">Return to dashboard</Link>
              </Button>
              <Button variant="outline" onClick={restartSession}>
                Run session again
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function ProgressBar({ progress }: { progress: number }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
      <div className="h-2 rounded-full bg-primary" style={{ width: `${Math.min(100, progress)}%` }} />
    </div>
  );
}
