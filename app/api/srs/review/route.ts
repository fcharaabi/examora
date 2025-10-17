import { NextResponse } from 'next/server';
import { srsReviewSchema } from '@/schemas/srs';
import { scheduleNextReview, createInitialCard } from '@/lib/srs';

const cards = new Map<string, ReturnType<typeof createInitialCard>>();

export async function POST(request: Request) {
  const payload = srsReviewSchema.parse(await request.json());

  const existing = cards.get(payload.conceptTag) ?? createInitialCard(payload.conceptTag);
  const updated = scheduleNextReview(existing, payload.rating);
  cards.set(payload.conceptTag, updated);

  const dueToday = Array.from(cards.values()).filter((card) => card.due <= new Date());

  return NextResponse.json({
    conceptTag: payload.conceptTag,
    card: updated,
    dueToday: dueToday.length
  });
}
