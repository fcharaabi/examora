"use client";

import { create } from "zustand";

export type TrainingStep =
  | "warmup"
  | "microSkill"
  | "miniTask"
  | "feedback"
  | "reflection"
  | "completed";

type TrainingSessionState = {
  step: TrainingStep;
  progress: number;
  notes: string[];
  setStep: (step: TrainingStep) => void;
  addNote: (note: string) => void;
  reset: () => void;
};

const order: TrainingStep[] = ["warmup", "microSkill", "miniTask", "feedback", "reflection", "completed"];

export const useTrainingSessionStore = create<TrainingSessionState>((set) => ({
  step: "warmup",
  progress: 0,
  notes: [],
  setStep: (step) =>
    set(() => ({
      step,
      progress: Math.min(100, ((order.indexOf(step) + 1) / order.length) * 100)
    })),
  addNote: (note) =>
    set((state) => ({
      notes: [...state.notes, note]
    })),
  reset: () =>
    set(() => ({
      step: "warmup",
      progress: 0,
      notes: []
    }))
}));
