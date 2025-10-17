"use client";

import { useEffect } from "react";
import { usePreferencesStore } from "@/store/preferences";

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const { dyslexiaFont, highContrast } = usePreferencesStore();

  useEffect(() => {
    const body = document.body;
    if (dyslexiaFont) {
      body.classList.add("font-dyslexia");
    } else {
      body.classList.remove("font-dyslexia");
    }

    if (highContrast) {
      body.classList.add("contrast-boost");
    } else {
      body.classList.remove("contrast-boost");
    }
  }, [dyslexiaFont, highContrast]);

  return <>{children}</>;
}
