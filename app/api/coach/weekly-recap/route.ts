import { NextResponse } from 'next/server';
import { requireExam } from '@/lib/exam-registry';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const examSlug = searchParams.get('exam') ?? 'tcf-canada';
  const exam = requireExam(examSlug);

  return NextResponse.json({
    headline: `${exam.name}: steady gains detected`,
    summary:
      'You completed 5 deliberate practice blocks and 2 simulations this week. Speaking fluency and lexical range showed the highest lift.',
    highlights: [
      'Listening inference accuracy climbed by 8%. Keep annotating distractors.',
      'Mini tasks submitted 4 days in a row — consistency compounds learning.',
      'Simulation pacing improved; aim to shave 40 seconds off the reading section next attempt.'
    ]
  });
}
