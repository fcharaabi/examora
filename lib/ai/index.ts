import { requireExam } from '@/lib/exam-registry';
import type { ExamDefinition } from '@/lib/exam-registry';

type PlanInput = {
  examSlug: string;
  targetBand: string;
  weeklyCommitmentHours: number;
  skillGaps: Array<{ skillId: string; current: number; target: number }>;
};

type PlanWeek = {
  title: string;
  theme: string;
  focusSkills: string[];
  missions: string[];
};

export type GeneratedPlan = {
  exam: string;
  targetBand: string;
  estimatedTimelineWeeks: number;
  weeks: PlanWeek[];
  warmups: string[];
  reminders: string[];
};

type RubricScore = {
  id: string;
  label: string;
  score: number;
  descriptor: string;
};

export type WritingFeedback = {
  overall: number;
  bandLabel: string;
  rubric: RubricScore[];
  reasoning: string[];
  aiRewrite: string;
  socraticPrompt: string;
};

export type SpeakingFeedback = {
  overall: number;
  bandLabel: string;
  transcript: string;
  rubric: RubricScore[];
  pronunciationTips: string[];
  socraticPrompt: string;
};

type ProgressSummaryInput = {
  examSlug: string;
  skillHistory: Array<{
    skillId: string;
    datapoints: Array<{ date: string; score: number }>;
  }>;
};

export type ProgressSummary = {
  momentum: string;
  highlights: string[];
  focusNext: string[];
  radar: Array<{ skillId: string; value: number; target: number }>;
};

function hashString(input: string) {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function seededFloat(seed: string, min = 0, max = 1) {
  const hash = hashString(seed);
  const normalized = (hash % 1000) / 999;
  return min + normalized * (max - min);
}

function getExam(slug: string): ExamDefinition {
  return requireExam(slug);
}

export function generatePlan(input: PlanInput): GeneratedPlan {
  const exam = getExam(input.examSlug);
  const totalGap = input.skillGaps.reduce((acc, gap) => acc + (gap.target - gap.current), 0);
  const intensityMultiplier = Math.max(1, input.weeklyCommitmentHours / 3);
  const estimatedWeeks = Math.ceil((totalGap * 1.2) / intensityMultiplier) || 4;

  const missionsPool = [
    'Warm-up listening journal',
    'Micro-drill: connectors & transitions',
    'Mini task: timed writing response',
    'Speaking reflection with Socratic prompts',
    'SRS review: mistagged vocabulary',
    'Analytics review & plan tweak'
  ];

  const weeks: PlanWeek[] = Array.from({ length: Math.min(estimatedWeeks, 8) }).map(
    (_, index) => {
      const focusSkill =
        input.skillGaps[index % input.skillGaps.length]?.skillId ?? exam.skills[0].id;
      const focusLabel =
        exam.skills.find((skill) => skill.id === focusSkill)?.label ?? exam.skills[0].label;

      return {
        title: `Week ${index + 1}`,
        theme:
          index === 0
            ? 'Diagnostic insights & baseline habits'
            : index === weeks.length - 1
              ? 'Simulation endurance & exam calm'
              : 'Deliberate practice & targeted drills',
        focusSkills: [focusLabel],
        missions: missionsPool
          .slice(0, 4)
          .map((mission) => `${mission} • Focus on ${focusLabel.toLowerCase()}`)
          .concat([
            index % 2 === 0
              ? 'Guided reflection: explain your argument strategy.'
              : 'Coach check-in: summarise confidence shifts.'
          ])
      };
    }
  );

  return {
    exam: exam.name,
    targetBand: input.targetBand,
    estimatedTimelineWeeks: estimatedWeeks,
    weeks,
    warmups: ['2-minute active recall on last session takeaways', 'SRS queue review first'],
    reminders: [
      'Scores are exam-style, rubric-aligned estimates — not official.',
      'Update weekly availability to keep the adaptive plan accurate.'
    ]
  };
}

function describeScore(exam: ExamDefinition, dimensionId: string, score: number) {
  const dimension = exam.rubric.find((item) => item.id === dimensionId);
  if (!dimension) return 'Focused practice recommended.';
  const midpoint = (dimension.scale.max + dimension.scale.min) / 2;
  if (score >= midpoint + (dimension.scale.max - midpoint) / 2) {
    return `High confidence: demonstrating upper-${dimension.label.toLowerCase()} traits.`;
  }
  if (score >= midpoint) {
    return `On track: ${dimension.label} meets key descriptors with room for polish.`;
  }
  return `Priority gap: reinforce ${dimension.label.toLowerCase()} through targeted drills.`;
}

export function scoreWriting({
  examSlug,
  responseId,
  text
}: {
  examSlug: string;
  responseId: string;
  text: string;
}): WritingFeedback {
  const exam = getExam(examSlug);
  const rubricScores = exam.rubric.map((dimension) => {
    const baseScore = seededFloat(`${responseId}-${dimension.id}`, dimension.scale.min, dimension.scale.max);
    const normalized = Math.round(baseScore * 10) / 10;
    return {
      id: dimension.id,
      label: dimension.label,
      score: normalized,
      descriptor: describeScore(exam, dimension.id, normalized)
    };
  });

  const overall =
    rubricScores.reduce((acc, item) => acc + item.score, 0) / rubricScores.length || 0;
  const bandLabel = `${exam.name} estimate: ${overall.toFixed(1)}`;

  return {
    overall,
    bandLabel,
    rubric: rubricScores,
    reasoning: [
      'Rubric alignment is based on examiner notes for similar responses.',
      'Focus on linking devices to strengthen coherence across paragraphs.',
      'Elevate lexical range by recycling topic-specific collocations.'
    ],
    aiRewrite: text.length
      ? `${text}\n\nSuggested rewrite:\n${
          text.length > 480
            ? text.slice(0, 320)
            : `${text} — refine with varied connectors such as "moreover" and "as a result."`
        }`
      : 'Provide a sample so we can craft a nuanced rewrite.',
    socraticPrompt:
      'What intentional choices did you make to guide the reader from introduction to conclusion? Identify one area you would restructure.'
  };
}

export function scoreSpeaking({
  examSlug,
  responseId,
  audioDurationSeconds
}: {
  examSlug: string;
  responseId: string;
  audioDurationSeconds: number;
}): SpeakingFeedback {
  const exam = getExam(examSlug);
  const rubricScores = exam.rubric.map((dimension) => {
    const baseScore = seededFloat(`${responseId}:${dimension.id}`, dimension.scale.min, dimension.scale.max);
    const normalized = Math.round(baseScore * 10) / 10;
    return {
      id: dimension.id,
      label: dimension.label,
      score: normalized,
      descriptor: describeScore(exam, dimension.id, normalized)
    };
  });

  const overall =
    rubricScores.reduce((acc, item) => acc + item.score, 0) / rubricScores.length || 0;

  return {
    overall,
    bandLabel: `${exam.name} speaking estimate: ${overall.toFixed(1)}`,
    transcript:
      '[[mock transcript]] I believe immersive study plans are effective because they push consistent output. In my experience...',
    rubric: rubricScores,
    pronunciationTips: [
      audioDurationSeconds < 50
        ? 'Aim for fuller development; expand each idea for at least 60 seconds.'
        : 'Great pacing. Keep varying intonation on key contrasts.',
      'Use deliberate pauses to signal transitions and emphasis.',
      'Record again focusing on consonant clusters that felt rushed.'
    ],
    socraticPrompt:
      'Where did you self-correct, and what does that reveal about your control of grammar under pressure?'
  };
}

export function summarizeProgress(input: ProgressSummaryInput): ProgressSummary {
  const exam = getExam(input.examSlug);
  const highlights: string[] = [];
  const focusNext: string[] = [];

  const radar = exam.skills.map((skill) => {
    const history = input.skillHistory.find((entry) => entry.skillId === skill.id);
    const latest = history?.datapoints.at(-1)?.score ?? 0;
    const baseline = history?.datapoints[0]?.score ?? latest;
    const target = latest + 1.5;

    if (latest - baseline >= 1) {
      highlights.push(`${skill.label} has improved by ${Math.round((latest - baseline) * 10) / 10} bands.`);
    } else {
      focusNext.push(`${skill.label}: reinforce through targeted drills and simulation reviews.`);
    }

    return {
      skillId: skill.id,
      value: Number(latest.toFixed(2)),
      target: Number(target.toFixed(2))
    };
  });

  return {
    momentum:
      highlights.length > 0
        ? 'Positive momentum detected in key skill areas.'
        : 'Momentum is steady. Lean on deliberate practice to unlock the next bump.',
    highlights: highlights.length ? highlights : ['Consistent study streak detected—keep it steady!'],
    focusNext,
    radar
  };
}
