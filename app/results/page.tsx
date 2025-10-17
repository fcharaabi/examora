import type { Metadata } from 'next';
import { listExams } from '@/lib/exam-registry';
import { ResultsView } from '@/components/results/results-view';

export const metadata: Metadata = {
  title: 'Results & mastery • examOra',
  description: 'Review estimated bands, item-level feedback, and launch targeted retraining.'
};

export default function ResultsPage() {
  const exams = listExams();
  return <ResultsView exams={exams} />;
}
