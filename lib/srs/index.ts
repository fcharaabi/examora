export type ReviewRating = 'again' | 'hard' | 'good' | 'easy';

export type SRSCardState = {
  conceptTag: string;
  repetitions: number;
  interval: number;
  easiness: number;
  due: Date;
};

const DAY = 24 * 60 * 60 * 1000;

const ratingImpact: Record<ReviewRating, number> = {
  again: -0.4,
  hard: -0.15,
  good: 0,
  easy: 0.15
};

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function scheduleNextReview(card: SRSCardState, rating: ReviewRating): SRSCardState {
  const now = new Date();
  const easiness = clamp(card.easiness + ratingImpact[rating], 1.3, 2.5);
  let repetitions = card.repetitions;
  let interval = card.interval;

  if (rating === 'again') {
    repetitions = 0;
    interval = 1;
  } else if (repetitions === 0) {
    repetitions = 1;
    interval = rating === 'easy' ? 4 : 2;
  } else {
    repetitions += 1;
    const baseInterval = interval * easiness;
    interval =
      rating === 'hard'
        ? Math.max(1, Math.round(baseInterval * 0.8))
        : rating === 'easy'
          ? Math.round(baseInterval * 1.6)
          : Math.round(baseInterval);
  }

  const due = new Date(now.getTime() + interval * DAY);

  return {
    conceptTag: card.conceptTag,
    repetitions,
    interval,
    easiness,
    due
  };
}

export function getDueStatus(cards: SRSCardState[], reference = new Date()) {
  const dueToday = cards.filter((card) => card.due <= reference);
  const upcoming = cards.filter(
    (card) => card.due > reference && card.due <= new Date(reference.getTime() + DAY)
  );

  return {
    total: cards.length,
    dueToday,
    upcoming,
    nextDueAt: cards.length
      ? cards.reduce((soonest, card) =>
          card.due < soonest ? card.due : soonest, cards[0].due)
      : undefined
  };
}

export function createInitialCard(conceptTag: string): SRSCardState {
  return {
    conceptTag,
    repetitions: 0,
    interval: 0,
    easiness: 2.0,
    due: new Date()
  };
}
