import type { Metadata } from 'next';
import { listExams } from '@/lib/exam-registry';
import { OnboardingView } from '@/components/onboarding/onboarding-view';

export const metadata: Metadata = {
  title: 'Onboarding • examOra',
  description: 'Choose your exam, target band, and weekly cadence to generate a personalised plan.'
};

type OnboardingPageProps = {
  searchParams?: { mode?: string };
};

export default function OnboardingPage({ searchParams }: OnboardingPageProps) {
  const exams = listExams();
  const mode = searchParams?.mode === 'account' ? 'account' : undefined;
  return <OnboardingView exams={exams} startMode={mode} />;
}
