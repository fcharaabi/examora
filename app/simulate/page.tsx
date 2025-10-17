import type { Metadata } from 'next';
import { listExams } from '@/lib/exam-registry';
import { SimulationShell } from '@/components/simulation/simulation-shell';

export const metadata: Metadata = {
  title: 'Simulation mode • examOra',
  description: 'Run exam-authentic simulations with pacing and rubric feedback.'
};

export default function SimulationPage() {
  const exams = listExams();
  return <SimulationShell exams={exams} />;
}
