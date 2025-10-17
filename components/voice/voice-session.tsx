"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RubricHeatmap } from "@/components/insights/rubric-heatmap";
import { useMockRecorder } from "@/lib/audio/use-mock-recorder";
import { useExamStore } from "@/store/exam";
import type { ExamDefinition } from "@/lib/exam-registry";
import { toast } from "@/components/ui/use-toast";

type VoiceSessionProps = {
  exams: ExamDefinition[];
};

type SpeakingFeedback = {
  overall: number;
  bandLabel: string;
  transcript: string;
  rubric: Array<{ id: string; label: string; score: number; descriptor: string }>;
  pronunciationTips: string[];
  socraticPrompt: string;
};

export function VoiceSession({ exams }: VoiceSessionProps) {
  const examSlug = useExamStore((state) => state.examSlug);
  const exam = useMemo(() => exams.find((item) => item.slug === examSlug) ?? exams[0], [exams, examSlug]);
  const { status, duration, start, stop } = useMockRecorder();
  const [feedback, setFeedback] = useState<SpeakingFeedback | null>(null);
  const [promptIndex, setPromptIndex] = useState(0);
  const speakingTasks = exam.sections.find((section) => section.id === 'speaking')?.tasks ?? [];
  const prompt = speakingTasks[promptIndex % speakingTasks.length]?.promptExample ?? 'Describe a recent achievement and how you reached it.';

  const uploadAndScore = async () => {
    try {
      const uploadResponse = await fetch('/api/audio/upload', { method: 'POST' });
      const { url } = await uploadResponse.json();
      const response = await fetch('/api/feedback/speaking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          examSlug: exam.slug,
          responseId: `voice-${Date.now()}`,
          audioUrl: url,
          durationSeconds: duration
        })
      });
      if (!response.ok) throw new Error('Speaking feedback failed');
      const payload = (await response.json()) as SpeakingFeedback;
      setFeedback(payload);
      toast({ title: 'Feedback ready', description: payload.bandLabel });
    } catch (error) {
      console.error(error);
      toast({ title: 'Unable to analyse audio', description: 'Please try again.', variant: 'destructive' });
    }
  };

  const handleStop = async () => {
    stop();
    setFeedback(null);
    await uploadAndScore();
  };

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-12">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">AI Speaking Partner</p>
        <h1 className="text-3xl font-semibold">{exam.name} — adaptive speaking prompts</h1>
        <p className="text-muted-foreground">Practice with live follow-ups. Scores are exam-style estimates — not official.</p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Prompt</CardTitle>
          <CardDescription>{speakingTasks[promptIndex % speakingTasks.length]?.label ?? 'Part 2'}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-xl bg-muted/40 p-4 text-sm">
            {prompt}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={status === 'recording' ? handleStop : start}>
              {status === 'recording' ? 'Stop recording' : 'Start speaking'}
            </Button>
            <Button variant="outline" onClick={() => setPromptIndex((prev) => prev + 1)}>
              Next prompt
            </Button>
            <span className="text-xs text-muted-foreground">Duration: {duration}s</span>
          </div>
        </CardContent>
      </Card>

      {feedback && (
        <div className="grid gap-6 md:grid-cols-2">
          <RubricHeatmap title={feedback.bandLabel} rubric={feedback.rubric} />
          <Card>
            <CardHeader>
              <CardTitle>Coach insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <div className="rounded-xl bg-muted/40 p-3 whitespace-pre-wrap">{feedback.transcript}</div>
              <ul className="space-y-2">
                {feedback.pronunciationTips.map((tip) => (
                  <li key={tip} className="rounded-xl bg-muted/30 p-3">
                    {tip}
                  </li>
                ))}
              </ul>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Reflection</p>
              <p className="text-sm">{feedback.socraticPrompt}</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
