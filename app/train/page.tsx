import type { Metadata } from 'next';
import { listExams } from '@/lib/exam-registry';
import { TrainingSession } from '@/components/training/training-session';

export const metadata: Metadata = {
  title: 'Training session • examOra',
  description: 'Deliberate practice combining warm-up, micro-skill, mini task, feedback, and reflection.'
};

export default function TrainPage() {
  const exams = listExams();
  return <TrainingSession exams={exams} />;
}
