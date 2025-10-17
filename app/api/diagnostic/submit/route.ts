import { NextResponse } from 'next/server';
import { diagnosticSubmissionSchema } from '@/schemas/diagnostic';
import { requireExam } from '@/lib/exam-registry';

function hashString(input: string) {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function seededFloat(seed: string, min: number, max: number) {
  const normalized = (hashString(seed) % 1000) / 999;
  return min + normalized * (max - min);
}

export async function POST(request: Request) {
  const json = await request.json();
  const payload = diagnosticSubmissionSchema.parse(json);
  const profileType = payload.profileType ?? 'guest';
  const exam = requireExam(payload.examSlug);

  const radar = exam.skills.map((skill) => {
    const score = seededFloat(`${payload.examSlug}-${skill.id}`, 3.5, 7.5);
    const target = Number((payload.targetBand ? parseFloat(payload.targetBand.replace(/[^0-9.]/g, '')) || 7 : 7).toFixed(1));
    return {
      skillId: skill.id,
      label: skill.label,
      value: Number(score.toFixed(2)),
      target: target || 7
    };
  });

  const readiness = Number(
    (
      radar.reduce((acc, item) => acc + item.value, 0) /
      (radar.length || 1)
    ).toFixed(1)
  );

  const gapSkill = radar.length
    ? radar.reduce((prev, curr) => (curr.value < prev.value ? curr : prev))
    : {
        skillId: exam.skills[0]?.id ?? 'skill',
        label: exam.skills[0]?.label ?? 'Priority skill',
        value: 0,
        target: 7
      };

  const recommendations = [
    `Prioritise deliberate practice for ${gapSkill.label}. Focus on one high-impact drill per session.`,
    'Schedule two exam-authentic simulations before the end of the week to validate pacing.',
    'Post-session, capture a self-explanation: why did your structure work or fall short?'
  ];

  if (profileType === 'guest') {
    recommendations.push('Create a profile to sync diagnostics and personalised plans across devices.');
  }

  return NextResponse.json({
    radar,
    readiness,
    summary: `Your estimated readiness sits at ${readiness.toFixed(1)}. We projected your strengths and growth areas across ${exam.skills.length} skills.`,
    recommendations
  });
}
