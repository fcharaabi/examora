import type { Metadata } from 'next';
import { listExams } from '@/lib/exam-registry';
import { VoiceSession } from '@/components/voice/voice-session';

export const metadata: Metadata = {
  title: 'AI Speaking Partner • examOra',
  description: 'Practice speaking tasks with adaptive follow-ups and rubric-aligned feedback.'
};

export default function VoicePage() {
  const exams = listExams();
  return <VoiceSession exams={exams} />;
}
