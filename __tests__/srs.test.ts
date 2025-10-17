import { createInitialCard, scheduleNextReview } from '@/lib/srs';

describe('SRS scheduler', () => {
  it('resets repetitions on again', () => {
    const card = createInitialCard('connectors');
    const reviewed = scheduleNextReview(card, 'again');
    expect(reviewed.repetitions).toBe(0);
    expect(reviewed.interval).toBeGreaterThanOrEqual(1);
  });

  it('increases interval on good ratings', () => {
    let card = createInitialCard('lexis');
    card = scheduleNextReview(card, 'good');
    const next = scheduleNextReview(card, 'good');
    expect(next.interval).toBeGreaterThan(card.interval);
  });
});
