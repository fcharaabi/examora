"use client";

import { useEffect, useMemo } from "react";
import { useExamStore } from "@/store/exam";
import { listExams } from "@/lib/exam-registry";

export function ThemeCategoryProvider({ children }: { children: React.ReactNode }) {
  const examSlug = useExamStore((s) => s.examSlug);

  const categoryClass = useMemo(() => {
    if (!examSlug) return undefined;
    const exam = listExams().find((e) => e.slug === examSlug);
    if (!exam) return undefined;
    return `theme-${exam.category}`;
  }, [examSlug]);

  useEffect(() => {
    const el = document.documentElement; // apply to <html> for reliability
    if (categoryClass) {
      el.classList.add(categoryClass);
    }
    return () => {
      if (categoryClass) el.classList.remove(categoryClass);
    };
  }, [categoryClass]);

  return <>{children}</>;
}

