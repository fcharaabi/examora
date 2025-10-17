import { mapScoresToRadar } from '@/lib/scoring';
import { requireExam } from '@/lib/exam-registry';

describe('score mapper', () => {
  it('maps raw scores into radar structure', () => {
    const exam = requireExam('tcf-canada');
    const radar = mapScoresToRadar({
      examSlug: exam.slug,
      rawScores: {
        listening: 7,
        reading: 6.5,
        writing: 6.8,
        speaking: 7.1
      },
      targetBand: 8
    });

    expect(radar).toHaveLength(exam.skills.length);
    expect(radar[0]).toHaveProperty('value');
    expect(radar[0].target).toBe(8);
  });
});
