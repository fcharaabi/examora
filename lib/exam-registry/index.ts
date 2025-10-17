import { notFound } from 'next/navigation';
import { ENABLED_EXAMS, EXAM_REGISTRY } from './data';
import type {
  ExamDefinition,
  LandingPageDefinition,
  LandingPageKind
} from './types';

export function listExams(): ExamDefinition[] {
  return ENABLED_EXAMS;
}

export function getExamBySlug(slug: string): ExamDefinition | undefined {
  return EXAM_REGISTRY[slug];
}

export function requireExam(slug: string): ExamDefinition {
  const exam = getExamBySlug(slug);
  if (!exam) {
    notFound();
  }
  return exam;
}

export function getLandingPageByPath(path: string): LandingPageDefinition | undefined {
  const normalized = path.replace(/^\/+|\/+$/g, '');
  for (const exam of ENABLED_EXAMS) {
    const landing = exam.landingPages.find((lp) => lp.slug === normalized);
    if (landing) {
      return landing;
    }
  }
  return undefined;
}

export function requireLandingPage(path: string): LandingPageDefinition {
  const landing = getLandingPageByPath(path);
  if (!landing) {
    notFound();
  }
  return landing;
}

export function getLandingPagesByExam(
  examSlug: string,
  kind?: LandingPageKind
): LandingPageDefinition[] {
  const exam = requireExam(examSlug);
  return kind ? exam.landingPages.filter((page) => page.kind === kind) : exam.landingPages;
}

export function getExamThemeBySlug(slug: string) {
  return requireExam(slug).theme;
}

export function buildExamPath(exam: ExamDefinition) {
  return `${exam.category}/${exam.slug}`;
}

export type { ExamDefinition, LandingPageDefinition, LandingSection } from './types';
