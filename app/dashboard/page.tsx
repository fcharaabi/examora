import type { Metadata } from 'next';
import { listExams } from '@/lib/exam-registry';
import { DashboardView } from '@/components/dashboard/dashboard-view';

export const metadata: Metadata = {
  title: 'Dashboard • examOra',
  description: 'Review your readiness, radar chart, and today’s adaptive mission.'
};

export default function DashboardPage() {
  const exams = listExams();
  return <DashboardView exams={exams} />;
}
