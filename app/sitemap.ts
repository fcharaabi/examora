import type { MetadataRoute } from 'next';
import { listExams } from '@/lib/exam-registry';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_APP_URL ?? 'https://examora.local';
  const urls: MetadataRoute.Sitemap = [
    {
      url: `${base}/`,
      lastModified: new Date()
    },
    {
      url: `${base}/onboarding`,
      lastModified: new Date()
    },
    {
      url: `${base}/dashboard`,
      lastModified: new Date()
    }
  ];

  listExams().forEach((exam) => {
    exam.landingPages.forEach((landing) => {
      urls.push({
        url: `${base}/${landing.slug}`,
        lastModified: new Date()
      });
    });
  });

  return urls;
}
