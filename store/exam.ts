"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type SelectedExamState = {
  examSlug?: string;
  targetBand?: string;
  currentLevel?: string;
  studyHoursPerWeek?: number;
  profileType: 'guest' | 'account';
  diagnosticCompleted: boolean;
  setExam: (examSlug: string) => void;
  setTargetBand: (band: string) => void;
  setCurrentLevel: (level: string) => void;
  setStudyHours: (hours: number) => void;
  setProfileType: (profileType: 'guest' | 'account') => void;
  setDiagnosticCompleted: (completed: boolean) => void;
  reset: () => void;
};

const initialState = {
  examSlug: undefined,
  targetBand: undefined,
  currentLevel: undefined,
  studyHoursPerWeek: undefined,
  profileType: 'guest' as const,
  diagnosticCompleted: false
};

export const useExamStore = create<SelectedExamState>()(
  persist(
    (set) => ({
      ...initialState,
      setExam: (examSlug) => set(() => ({ examSlug })),
      setTargetBand: (targetBand) => set(() => ({ targetBand })),
      setCurrentLevel: (currentLevel) => set(() => ({ currentLevel })),
      setStudyHours: (studyHoursPerWeek) => set(() => ({ studyHoursPerWeek })),
      setProfileType: (profileType) => set(() => ({ profileType })),
      setDiagnosticCompleted: (diagnosticCompleted) => set(() => ({ diagnosticCompleted })),
      reset: () => set(() => initialState)
    }),
    { name: "examora-exam" }
  )
);
