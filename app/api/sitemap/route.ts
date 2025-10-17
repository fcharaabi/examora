import { NextResponse } from 'next/server';
import { listExams } from '@/lib/exam-registry';

export async function GET() {
  const base = process.env.NEXT_PUBLIC_APP_URL ?? 'https://examora.local';
  const exams = listExams();

  const urls = [
    '/',
    '/onboarding',
    '/dashboard',
    '/train',
    '/simulate',
    '/results',
    '/voice'
  ];

  exams.forEach((exam) => {
    exam.landingPages.forEach((landing) => {
      urls.push(`/${landing.slug}`);
    });
  });

  return NextResponse.json({
    generatedAt: new Date().toISOString(),
    urls: urls.map((path) => ({
      path,
      absolute: `${base}${path}`
    }))
  });
}
