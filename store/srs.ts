"use client";

import { create } from "zustand";
import { createInitialCard, getDueStatus, scheduleNextReview, type ReviewRating, type SRSCardState } from "@/lib/srs";

type SRSStoreState = {
  cards: SRSCardState[];
  dueToday: SRSCardState[];
  upcoming: SRSCardState[];
  nextDueAt?: Date;
  addMistake: (conceptTag: string) => void;
  reviewCard: (conceptTag: string, rating: ReviewRating) => void;
  refresh: () => void;
};

function computeStatus(cards: SRSCardState[]) {
  const status = getDueStatus(cards);
  return {
    cards,
    dueToday: status.dueToday,
    upcoming: status.upcoming,
    nextDueAt: status.nextDueAt
  };
}

export const useSrsStore = create<SRSStoreState>((set, get) => ({
  cards: [],
  dueToday: [],
  upcoming: [],
  nextDueAt: undefined,
  addMistake: (conceptTag) =>
    set(() => {
      const existing = get().cards.find((card) => card.conceptTag === conceptTag);
      if (existing) {
        return computeStatus(
          get().cards.map((card) =>
            card.conceptTag === conceptTag ? scheduleNextReview(card, "again") : card
          )
        );
      }
      return computeStatus([...get().cards, createInitialCard(conceptTag)]);
    }),
  reviewCard: (conceptTag, rating) =>
    set(() => {
      return computeStatus(
        get().cards.map((card) =>
          card.conceptTag === conceptTag ? scheduleNextReview(card, rating) : card
        )
      );
    }),
  refresh: () => set((state) => computeStatus(state.cards))
}));
