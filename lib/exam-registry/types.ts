export type ExamCategory = 'french' | 'english' | 'business' | 'it';

export type ExamSkill = {
  id: string;
  label: string;
  description?: string;
};

export type ExamSection = {
  id: string;
  label: string;
  durationMinutes: number;
  description?: string;
  tasks: Array<{
    id: string;
    label: string;
    type: 'listening' | 'reading' | 'writing' | 'speaking' | 'quantitative' | 'verbal' | 'integrated';
    promptExample?: string;
  }>;
};

export type RubricDimension = {
  id: string;
  label: string;
  description: string;
  scale: {
    min: number;
    max: number;
    step?: number;
  };
};

export type ThemeDefinition = {
  accent: string;
  accentSoft: string;
  accentMuted: string;
  heroImage: string;
  illustration: string;
  gradientFrom: string;
  gradientTo: string;
};

export type LandingSectionKind =
  | 'hero'
  | 'proof'
  | 'features'
  | 'curriculum'
  | 'pricing'
  | 'faq';

export type LandingSection = {
  kind: LandingSectionKind;
  headline: string;
  subheadline?: string;
  copy?: string;
  bullets?: Array<{ title: string; body: string }>;
  media?: {
    type: 'image' | 'video' | 'illustration';
    src: string;
    alt: string;
  };
  cta?: {
    label: string;
    href: string;
  };
  stats?: Array<{ label: string; value: string }>;
  faq?: Array<{ question: string; answer: string }>;
};

export type LandingPageKind = 'core' | 'practice' | 'scoring' | 'guide';

export type LandingPageDefinition = {
  slug: string;
  kind: LandingPageKind;
  seo: {
    title: string;
    description: string;
    keywords: string[];
    ogImage: string;
  };
  sections: LandingSection[];
  heroEyebrow?: string;
};

export type ExamDefinition = {
  id: string;
  slug: string;
  name: string;
  category: ExamCategory;
  shortDescription: string;
  targetAudience: string;
  skills: ExamSkill[];
  sections: ExamSection[];
  rubric: RubricDimension[];
  theme: ThemeDefinition;
  landingPages: LandingPageDefinition[];
  tagline: string;
  sampleAudioUrl?: string;
  enabled: boolean;
};

export type ExamRegistry = Record<string, ExamDefinition>;
