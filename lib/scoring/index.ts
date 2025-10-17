import { requireExam } from '@/lib/exam-registry';

export type SkillScore = {
  skillId: string;
  value: number;
  target: number;
};

export type ScoreMapperInput = {
  examSlug: string;
  rawScores: Record<string, number>;
  targetBand: number;
};

export function mapScoresToRadar({ examSlug, rawScores, targetBand }: ScoreMapperInput): SkillScore[] {
  const exam = requireExam(examSlug);
  return exam.skills.map((skill) => {
    const raw = rawScores[skill.id] ?? 0;
    const scaled = Number(Math.min(raw, targetBand).toFixed(2));
    return {
      skillId: skill.id,
      value: scaled,
      target: targetBand
    };
  });
}

export function mapRubricToBand(score: number, scaleMax: number) {
  const normalized = (score / scaleMax) * 9;
  return Number(normalized.toFixed(1));
}
