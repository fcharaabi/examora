"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AppLocale } from "@/lib/i18n/config";

type PreferencesState = {
  dyslexiaFont: boolean;
  highContrast: boolean;
  consentAnalytics: boolean;
  consentModelTraining: boolean;
  locale: AppLocale;
  toggleDyslexia: () => void;
  toggleHighContrast: () => void;
  toggleAnalytics: () => void;
  toggleModelTraining: () => void;
  setLocale: (locale: AppLocale) => void;
};

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      dyslexiaFont: false,
      highContrast: false,
      consentAnalytics: false,
      consentModelTraining: false,
      locale: "en",
      toggleDyslexia: () => set((state) => ({ dyslexiaFont: !state.dyslexiaFont })),
      toggleHighContrast: () => set((state) => ({ highContrast: !state.highContrast })),
      toggleAnalytics: () => set((state) => ({ consentAnalytics: !state.consentAnalytics })),
      toggleModelTraining: () =>
        set((state) => ({ consentModelTraining: !state.consentModelTraining })),
      setLocale: (locale) => set(() => ({ locale }))
    }),
    { name: "examora-preferences" }
  )
);
