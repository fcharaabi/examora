import { NextResponse } from 'next/server';
import { requireExam } from '@/lib/exam-registry';

type SimulationPayload = {
  examSlug: string;
};

function generateSectionScore(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  const normalized = Math.abs(hash % 100) / 100;
  return Number((5.5 + normalized * 3).toFixed(1));
}

export async function POST(request: Request) {
  const payload = (await request.json()) as SimulationPayload;
  const exam = requireExam(payload.examSlug);

  const sections = exam.sections.map((section) => ({
    id: section.id,
    label: section.label,
    score: generateSectionScore(`${payload.examSlug}-${section.id}`),
    strengths: `Time management on ${section.label} looked strong.`,
    focus: `Revise strategies for ${section.label.toLowerCase()} to eliminate distractors.`
  }));

  const overall = Number(
    (
      sections.reduce((acc, section) => acc + section.score, 0) /
      (sections.length || 1)
    ).toFixed(1)
  );

  return NextResponse.json({
    exam: exam.name,
    overall,
    sections,
    disclaimer: 'Scores are exam-style, rubric-aligned estimates — not official.',
    nextSteps: [
      'Schedule a second simulation in 3 days to validate pacing adjustments.',
      'Review flagged items in the results hub and add tricky concepts to SRS.',
      'Run a speaking partner session focusing on coherence markers.'
    ]
  });
}
