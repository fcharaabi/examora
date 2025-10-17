import { NextResponse } from 'next/server';
import { speakingFeedbackSchema } from '@/schemas/feedback';
import { scoreSpeaking } from '@/lib/ai';

export async function POST(request: Request) {
  const payload = speakingFeedbackSchema.parse(await request.json());
  const feedback = scoreSpeaking({
    examSlug: payload.examSlug,
    responseId: payload.responseId,
    audioDurationSeconds: payload.durationSeconds
  });
  return NextResponse.json(feedback);
}
