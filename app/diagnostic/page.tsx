import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DiagnosticFlow } from '@/components/diagnostic/diagnostic-flow';
import { listExams, requireExam } from '@/lib/exam-registry';

export const metadata: Metadata = {
  title: 'Adaptive diagnostic • examOra',
  description:
    'Complete a 15-minute diagnostic across listening, reading, writing, and speaking to generate your personalised plan.'
};

type DiagnosticPageSearchParams = {
  exam?: string;
};

type DiagnosticPageProps = {
  searchParams?: Promise<DiagnosticPageSearchParams>;
};

export default async function DiagnosticPage({ searchParams }: DiagnosticPageProps) {
  const fallbackExam = listExams()[0];
  const resolvedSearchParams = (await searchParams) ?? {};
  const examSlug = resolvedSearchParams.exam ?? fallbackExam?.slug;
  if (!examSlug) {
    notFound();
  }
  const exam = requireExam(examSlug);

  return <DiagnosticFlow exam={exam} />;
}
