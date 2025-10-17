import { NextResponse } from 'next/server';
import { writingFeedbackSchema } from '@/schemas/feedback';
import { scoreWriting } from '@/lib/ai';

export async function POST(request: Request) {
  const payload = writingFeedbackSchema.parse(await request.json());
  const feedback = scoreWriting(payload);
  return NextResponse.json(feedback);
}
