import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LandingPageFactory } from '@/components/marketing/landing-page-factory';
import { getLandingPageByPath, listExams, requireExam } from '@/lib/exam-registry';

export const revalidate = 1800;

type LandingPageParams = {
  segments: string[];
};

type LandingPageProps = {
  params: Promise<LandingPageParams>;
};

export function generateStaticParams() {
  const examLandingPages = listExams().flatMap((exam) =>
    exam.landingPages.map((landing) => ({
      segments: landing.slug.split('/')
    }))
  );
  return examLandingPages;
}

export async function generateMetadata({
  params
}: LandingPageProps): Promise<Metadata> {
  const { segments } = await params;
  const slugPath = segments.join('/');
  const landing = getLandingPageByPath(slugPath);
  if (!landing) {
    return {};
  }

  return {
    title: landing.seo.title,
    description: landing.seo.description,
    keywords: landing.seo.keywords,
    openGraph: {
      title: landing.seo.title,
      description: landing.seo.description,
      images: landing.seo.ogImage
    }
  };
}

export default async function ExamLandingPage({
  params
}: LandingPageProps) {
  const { segments } = await params;
  const slugPath = segments.join('/');
  const landing = getLandingPageByPath(slugPath);
  if (!landing) {
    notFound();
  }
  const pathSegments = slugPath.split('/');
  const examSlug = pathSegments[1];
  const exam = requireExam(examSlug);

  return <LandingPageFactory exam={exam} landing={landing} />;
}
