import type { ExamDefinition, ExamRegistry } from './types';

const tcfCanada: ExamDefinition = {
  id: 'tcf-canada',
  slug: 'tcf-canada',
  name: 'TCF Canada',
  category: 'french',
  shortDescription:
    'Master the immigration-ready French skills evaluated on the TCF Canada with guided practice tasks.',
  targetAudience:
    'Francophone hopefuls targeting CLB 7–9 for Canadian permanent residency and work visas.',
  tagline: 'From listening nuance to formal writing, nail the CLB descriptors.',
  skills: [
    { id: 'listening', label: 'Listening', description: 'Compréhension orale' },
    { id: 'reading', label: 'Reading', description: 'Compréhension écrite' },
    { id: 'writing', label: 'Writing', description: 'Expression écrite' },
    { id: 'speaking', label: 'Speaking', description: 'Expression orale' }
  ],
  sections: [
    {
      id: 'listening',
      label: 'Listening',
      durationMinutes: 35,
      description:
        'Multiple-choice audio prompts spanning news bulletins, interviews, and everyday dialogues.',
      tasks: [
        {
          id: 'listening-mcq',
          label: 'Audio comprehension',
          type: 'listening',
          promptExample:
            'Listen to a professional voicemail and identify the main action required.'
        }
      ]
    },
    {
      id: 'reading',
      label: 'Reading',
      durationMinutes: 60,
      description:
        'Texts ranging from informational notices to opinion columns with inference-heavy questions.',
      tasks: [
        {
          id: 'reading-mcq',
          label: 'Reading short texts',
          type: 'reading',
          promptExample:
            'Read the excerpt and choose the statement that best captures the author’s stance.'
        }
      ]
    },
    {
      id: 'writing',
      label: 'Writing',
      durationMinutes: 60,
      description:
        'Two prompts: functional message and argumentative response, assessed against CEFR descriptors.',
      tasks: [
        {
          id: 'writing-task1',
          label: 'Formal email',
          type: 'writing',
          promptExample:
            'Draft a formal email asking for clarification on housing requirements.'
        },
        {
          id: 'writing-task2',
          label: 'Opinion essay',
          type: 'writing',
          promptExample:
            'Write 200 words defending your position on remote work for newcomers.'
        }
      ]
    },
    {
      id: 'speaking',
      label: 'Speaking',
      durationMinutes: 15,
      description:
        'Warm-up interview, interactive task, and opinion defense with timed turn-taking.',
      tasks: [
        {
          id: 'speaking-interview',
          label: 'Interview',
          type: 'speaking',
          promptExample:
            'Introduce yourself and explain how you prepared for a recent professional challenge.'
        },
        {
          id: 'speaking-roleplay',
          label: 'Role play',
          type: 'speaking',
          promptExample:
            'Negotiate a change of schedule with a colleague while keeping a professional register.'
        }
      ]
    }
  ],
  rubric: [
    {
      id: 'task',
      label: 'Task Achievement',
      description:
        'Completes communicative goals with clarity and appropriate detail aligned to CLB descriptors.',
      scale: { min: 1, max: 12 }
    },
    {
      id: 'coherence',
      label: 'Coherence & Cohesion',
      description: 'Organises ideas logically with effective connectors and paragraphing.',
      scale: { min: 1, max: 12 }
    },
    {
      id: 'lexis',
      label: 'Lexical Range',
      description:
        'Deploys varied vocabulary with precise collocations and appropriate register.',
      scale: { min: 1, max: 12 }
    },
    {
      id: 'accuracy',
      label: 'Grammatical Accuracy',
      description: 'Controls complex structures with minimal systematic errors.',
      scale: { min: 1, max: 12 }
    },
    {
      id: 'fluency',
      label: 'Fluency & Pronunciation',
      description:
        'Sustains pace, rhythm, and intelligibility while negotiating meaning naturally.',
      scale: { min: 1, max: 12 }
    }
  ],
  theme: {
    accent: '#2D6A4F',
    accentSoft: '#E0F2E9',
    accentMuted: '#B7DEC9',
  heroImage: '/themes/tcf-hero.svg',
    illustration: '/themes/tcf-illustration.svg',
    gradientFrom: '#2D6A4F',
    gradientTo: '#74C69D'
  },
  sampleAudioUrl: '/audio/tcf-sample.mp3',
  landingPages: [
    {
      slug: 'french/tcf-canada',
      kind: 'core',
      heroEyebrow: 'Immigration-Ready French',
      seo: {
        title: 'TCF Canada Prep • examOra',
        description:
          'Train for the TCF Canada with exam-authentic simulations, CLB-aligned feedback, and adaptive plans built for Canadian immigration goals.',
        keywords: [
          'TCF Canada practice',
          'CLB 7',
          'French immigration test',
          'exam simulation',
          'adaptive study plan'
        ],
        ogImage: '/og/tcf-core.svg'
      },
      sections: [
        {
          kind: 'hero',
          headline: 'Reach your CLB target with AI guidance that feels like the real exam.',
          subheadline:
            'Diagnostic radar, rubric-aligned feedback, and a plan engineered for TCF Canada success.',
          cta: { label: 'Start your free diagnostic', href: '/onboarding?exam=tcf-canada' },
          stats: [
            { label: 'Listening mini-tasks', value: '120+' },
            { label: 'Examiner-style feedback notes', value: '900+' },
            { label: 'Adaptive study minutes / week', value: '3-8h' }
          ],
          media: {
            type: 'illustration',
            src: '/themes/tcf-dashboard.svg',
            alt: 'TCF Canada dashboard preview'
          }
        },
        {
          kind: 'proof',
          headline: 'Built with examiners & settlement advisors',
          bullets: [
            {
              title: 'CLB-aligned radar charts',
              body: 'See how each micro-skill maps to CLB descriptors for immigration applications.'
            },
            {
              title: 'Transparent scoring rubrics',
              body: 'Know exactly why you received each score—no black-box AI judgments.'
            },
            {
              title: 'EU data hosting',
              body: 'GDPR-first infrastructure with consent toggles for analytics and AI training.'
            }
          ]
        },
        {
          kind: 'features',
          headline: 'Every practice session has a purpose.',
          bullets: [
            {
              title: 'Task-based scenarios',
              body: 'Write immigration emails, negotiate housing, defend opinions—real-life stakes.'
            },
            {
              title: 'Deliberate micro-drills',
              body: 'Focus on connectors, register, or lexical range with feedback in two minutes.'
            },
            {
              title: 'Speaking partner',
              body: 'Simulated interviewer pushes follow-up questions and instant CEFR rubric feedback.'
            }
          ]
        },
        {
          kind: 'curriculum',
          headline: 'A plan that adapts to your CLB targets.',
          bullets: [
            { title: 'Diagnostic to plan', body: '15-minute starter maps your profile to CLB bands.' },
            {
              title: 'Weekly missions',
              body: 'Prioritised tasks blend warm-ups, drills, and mini-productions with SRS review.'
            },
            {
              title: 'Simulation mode',
              body: 'Full-timer sessions mimic the official pacing and interface for exam-day calm.'
            }
          ]
        },
        {
          kind: 'pricing',
          headline: 'Flexible plans for your immigration timeline.',
          bullets: [
            {
              title: 'Starter (Free)',
              body: 'Diagnostic, radar report, and personalised study plan preview.'
            },
            {
              title: 'Intensive (Monthly)',
              body: 'Unlimited simulations, speaking partner, analytics, and SRS coach.'
            },
            {
              title: 'Immersion (Quarterly)',
              body: 'Everything in Intensive plus live coach feedback credits and interview labs.'
            }
          ]
        },
        {
          kind: 'faq',
          headline: 'Questions about the TCF Canada prep?',
          faq: [
            {
              question: 'Are these official TCF scores?',
              answer:
                'No. Scores are rubric-aligned estimates to guide your prep—we never claim official certification.'
            },
            {
              question: 'How is speaking feedback generated?',
              answer:
                'You record answers, we transcribe with a mock model, then score against CEFR descriptors with transparent reasoning.'
            },
            {
              question: 'Can I export my study plan?',
              answer:
                'Yes, download weekly missions and share with a teacher or immigration consultant.'
            }
          ]
        }
      ]
    },
    {
      slug: 'french/tcf-canada/practice',
      kind: 'practice',
      seo: {
        title: 'Free TCF Canada Practice Test • examOra',
        description:
          'Simulate a TCF Canada session with timed listening, reading, and productive tasks that mirror the official exam.',
        keywords: [
          'TCF practice test',
          'TCF mock exam',
          'TCF listening practice',
          'French immigration practice'
        ],
        ogImage: '/og/tcf-practice.svg'
      },
      sections: [
        {
          kind: 'hero',
          headline: 'Free TCF Canada practice test that feels like exam day.',
          subheadline:
            'Timed sections, authentic prompts, and examiner-style rubrics. Receive a CEFR radar at the end.',
          cta: { label: 'Launch practice test', href: '/simulate?exam=tcf-canada' },
          media: {
            type: 'image',
            src: '/themes/tcf-simulation.svg',
            alt: 'TCF simulation interface'
          }
        },
        {
          kind: 'features',
          headline: 'What is included?',
          bullets: [
            { title: '35-min listening', body: 'Multiple audio tracks with one-pass playback.' },
            {
              title: 'Reading inference drills',
              body: 'Articles and notices with inference questions aligned to immigration contexts.'
            },
            {
              title: 'Writing & speaking prompts',
              body: 'Submit responses and receive rubric-aligned commentary within seconds.'
            }
          ]
        },
        {
          kind: 'faq',
          headline: 'Prep smarter before you book the exam.',
          faq: [
            {
              question: 'Do I need to download anything?',
              answer: 'No. Run the simulation in your browser on desktop or mobile.'
            },
            {
              question: 'Can I pause the test?',
              answer:
                'You can pause between sections; individual sections mirror official timing without pause.'
            }
          ]
        }
      ]
    },
    {
      slug: 'french/tcf-canada/scoring',
      kind: 'scoring',
      seo: {
        title: 'TCF Canada Scoring Bands Explained • examOra',
        description:
          'Understand CLB equivalencies, scoring rubrics, and how TCF Canada points convert for Express Entry.',
        keywords: [
          'TCF Canada scoring',
          'CLB conversion',
          'TCF band descriptors',
          'Express Entry language scores'
        ],
        ogImage: '/og/tcf-scoring.svg'
      },
      sections: [
        {
          kind: 'hero',
          headline: 'CLB levels made transparent.',
          subheadline:
            'See how TCF raw scores convert to CLB bands and how examOra estimates align with official rubrics.',
          media: {
            type: 'illustration',
            src: '/themes/tcf-clb.svg',
            alt: 'CLB conversion chart'
          }
        },
        {
          kind: 'features',
          headline: 'Rubric storytelling you can apply.',
          bullets: [
            {
              title: 'Task Achievement (CLB 7)',
              body:
                'You respond fully to information requests, recognising implied constraints and polite register shifts.'
            },
            {
              title: 'Lexical Range',
              body:
                'CLB 8 expects nuanced vocabulary choices (e.g., “démarches administratives”) and accurate collocations.'
            },
            {
              title: 'Fluency markers',
              body:
                'CLB 9 emphasises coherent discourse markers, natural pausing, and self-correction strategies.'
            }
          ]
        },
        {
          kind: 'faq',
          headline: 'Score conversion essentials.',
          faq: [
            {
              question: 'How does examOra estimate CLB bands?',
              answer:
                'We map rubric scores for each skill to CLB descriptors using historical examiner annotations.'
            },
            {
              question: 'Do I need a perfect score in every skill?',
              answer:
                'Express Entry evaluates each skill separately. examOra helps balance weaker skills with targeted drills.'
            }
          ]
        }
      ]
    },
    {
      slug: 'french/tcf-canada/guide',
      kind: 'guide',
      seo: {
        title: 'TCF Canada Preparation Guide • examOra',
        description:
          'A complete roadmap covering diagnostic, skill-building, simulations, and CLB-focused review for the TCF Canada.',
        keywords: [
          'TCF Canada preparation',
          'TCF study plan',
          'French exam guide',
          'CLB 7 preparation'
        ],
        ogImage: '/og/tcf-guide.svg'
      },
      sections: [
        {
          kind: 'hero',
          headline: 'A 6-week blueprint to CLB confidence.',
          subheadline:
            'Blend task-based production, spaced repetition refreshers, and weekly simulations to stay exam-ready.',
          cta: { label: 'Generate your plan', href: '/onboarding?exam=tcf-canada' },
          media: {
            type: 'image',
            src: '/themes/tcf-plan.svg',
            alt: 'Prep plan calendar'
          }
        },
        {
          kind: 'curriculum',
          headline: 'Weekly focus pillars.',
          bullets: [
            {
              title: 'Week 1: Diagnostic & Cohesion',
              body: 'Identify gaps, start connectors drills (car, puisque, en revanche).'
            },
            {
              title: 'Week 3: Pronunciation sprint',
              body: 'Target nasal vowels, liaisons, and stress using speaking partner loops.'
            },
            {
              title: 'Week 5: Full simulations',
              body: 'Alternate AM/PM sessions to acclimate to different energy levels.'
            }
          ]
        },
        {
          kind: 'features',
          headline: 'Pedagogy you can trust.',
          bullets: [
            {
              title: 'ICAP-driven reflection',
              body:
                'After each mini-task, respond to Socratic prompts to explain structure choices and self-correct.'
            },
            {
              title: 'Deliberate practice loops',
              body:
                'Mistake tagging feeds the SRS queue with targeted drills following the FSRS algorithm.'
            },
            {
              title: 'Mentor nudges',
              body:
                'Weekly coach summaries highlight growth, plateaus, and recommended simulation frequency.'
            }
          ]
        },
        {
          kind: 'faq',
          headline: 'Guide essentials.',
          faq: [
            {
              question: 'Can I adapt the timeline?',
              answer:
                'Yes. examOra adapts the plan to your weekly study time (3h, 4–5h, ≥6h).'
            },
            {
              question: 'How do I handle speaking anxiety?',
              answer:
                'Use voice partner warm-ups, then escalate to timed opinion defenses with immediate rubric visibility.'
            }
          ]
        }
      ]
    }
  ],
  enabled: true
};

const delfB2: ExamDefinition = {
  id: 'delf-b2',
  slug: 'delf-b2',
  name: 'DELF B2',
  category: 'french',
  shortDescription:
    'Develop argumentation, synthesis, and spoken fluency to achieve the DELF B2 diploma.',
  targetAudience: 'Learners needing an official B2 certification for studies or employment.',
  tagline: 'Master advanced French production with transparent CEFR guidance.',
  skills: [
    { id: 'listening', label: 'Listening' },
    { id: 'reading', label: 'Reading' },
    { id: 'writing', label: 'Writing' },
    { id: 'speaking', label: 'Speaking' }
  ],
  sections: [
    {
      id: 'listening',
      label: 'Compréhension de l’oral',
      durationMinutes: 30,
      tasks: [
        {
          id: 'listening-report',
          label: 'Short audio report',
          type: 'listening',
          promptExample:
            'Listen once and respond to detail and inference questions about a radio report.'
        }
      ]
    },
    {
      id: 'reading',
      label: 'Compréhension des écrits',
      durationMinutes: 60,
      tasks: [
        {
          id: 'reading-synthesis',
          label: 'Article analysis',
          type: 'reading',
          promptExample:
            'Compare two editorials and identify author perspectives and rhetorical devices.'
        }
      ]
    },
    {
      id: 'writing',
      label: 'Production écrite',
      durationMinutes: 60,
      tasks: [
        {
          id: 'writing-argument',
          label: 'Argumentative essay',
          type: 'writing',
          promptExample:
            'Argue for or against implementing a four-day work week using evidence from prompts.'
        }
      ]
    },
    {
      id: 'speaking',
      label: 'Production orale',
      durationMinutes: 20,
      tasks: [
        {
          id: 'speaking-opinion',
          label: 'Opinion defense',
          type: 'speaking',
          promptExample:
            'Present a structured argument responding to a prompt about cultural policy.'
        }
      ]
    }
  ],
  rubric: [
    {
      id: 'task',
      label: 'Respect de la consigne',
      description: 'Addresses every part of the task with appropriate depth.',
      scale: { min: 0, max: 25 }
    },
    {
      id: 'coherence',
      label: 'Cohérence',
      description: 'Logical organisation and effective transitions.',
      scale: { min: 0, max: 25 }
    },
    {
      id: 'lexis',
      label: 'Lexique',
      description: 'Varied vocabulary and idiomatic expressions.',
      scale: { min: 0, max: 25 }
    },
    {
      id: 'accuracy',
      label: 'Maîtrise grammaticale',
      description: 'Accurate complex structures with few errors.',
      scale: { min: 0, max: 25 }
    }
  ],
  theme: {
    accent: '#1D3557',
    accentSoft: '#E3ECFF',
    accentMuted: '#BFD7FF',
  heroImage: '/themes/delf-hero.svg',
    illustration: '/themes/delf-illustration.svg',
    gradientFrom: '#1D3557',
    gradientTo: '#A8DADC'
  },
  sampleAudioUrl: '/audio/delf-sample.mp3',
  landingPages: [
    {
      slug: 'french/delf-b2',
      kind: 'core',
      heroEyebrow: 'Diplôme officiel B2',
      seo: {
        title: 'DELF B2 Preparation • examOra',
        description:
          'Tackle the DELF B2 with authentic tasks, CEFR-aligned feedback, and adaptive study plans built for advanced learners.',
        keywords: ['DELF B2 preparation', 'French B2 exam', 'CEFR B2 practice', 'French simulation'],
        ogImage: '/og/delf-core.svg'
      },
      sections: [
        {
          kind: 'hero',
          headline: 'Unlock advanced French fluency with structured DELF B2 prep.',
          subheadline:
            'Train with authentic dossiers, annotated feedback, and Socratic prompts designed for B2 success.',
          cta: { label: 'Explore the program', href: '/onboarding?exam=delf-b2' },
          media: {
            type: 'illustration',
            src: '/themes/delf-dashboard.svg',
            alt: 'DELF dashboard preview'
          }
        },
        {
          kind: 'proof',
          headline: 'Academic-grade methodology',
          bullets: [
            {
              title: 'Task-based dossiers',
              body: 'Analyse opinion columns, synthesize notes, and craft arguments under time constraints.'
            },
            {
              title: 'Transparent rubric heatmaps',
              body: 'Understand how each paragraph scored across CEFR descriptors.'
            },
            {
              title: 'Self-explanation loops',
              body: 'Reflect on structure and register choices to accelerate internalisation.'
            }
          ]
        },
        {
          kind: 'features',
          headline: 'Everything needed from diagnostic to diploma.',
          bullets: [
            {
              title: 'Adaptive diagnostic',
              body: 'Pinpoint B2 descriptors that need reinforcement before real practice begins.'
            },
            {
              title: 'Daily sessions',
              body: 'Warm-up listening, connectors drill, mini-task, and feedback in 25 minutes.'
            },
            {
              title: 'Simulation mode',
              body: 'Full dossiers with note-taking workspace and exportable outlines.'
            }
          ]
        },
        {
          kind: 'faq',
          headline: 'Common DELF B2 questions',
          faq: [
            {
              question: 'Is examOra officially affiliated with France Éducation international?',
              answer:
                'No. We provide unofficial, exam-style estimates to guide your practice with CEFR transparency.'
            },
            {
              question: 'Can I review past mistakes?',
              answer:
                'Yes. Each attempt feeds the SRS queue so you revisit high-impact grammar and lexical gaps.'
            }
          ]
        }
      ]
    },
    {
      slug: 'french/delf-b2/practice',
      kind: 'practice',
      seo: {
        title: 'Free DELF B2 Practice Test • examOra',
        description:
          'Simulate the DELF B2 written and oral exams with authentic dossiers and scoring rubrics.',
        keywords: ['DELF B2 mock exam', 'DELF practice test', 'French B2 practice'],
        ogImage: '/og/delf-practice.svg'
      },
      sections: [
        {
          kind: 'hero',
          headline: 'Test your readiness with a DELF-authentic dossier.',
          subheadline:
            'Timed tasks, note-taking space, and automatic rubric heatmaps upon submission.',
          cta: { label: 'Try the practice test', href: '/simulate?exam=delf-b2' },
          media: {
            type: 'image',
            src: '/themes/delf-simulation.svg',
            alt: 'DELF simulation interface'
          }
        }
      ]
    },
    {
      slug: 'french/delf-b2/scoring',
      kind: 'scoring',
      seo: {
        title: 'DELF B2 Scoring Guide • examOra',
        description:
          'Understand the four DELF B2 scoring criteria and how examOra estimates map to CEFR descriptors.',
        keywords: ['DELF scoring', 'French B2 score', 'CEFR rubric'],
        ogImage: '/og/delf-scoring.svg'
      },
      sections: [
        {
          kind: 'hero',
          headline: 'Clarity on every scoring criterion.',
          subheadline:
            'See example answers and why they score 17/25 or 22/25 for each rubric dimension.',
          media: {
            type: 'illustration',
            src: '/themes/delf-rubric.svg',
            alt: 'DELF rubric heatmap'
          }
        }
      ]
    },
    {
      slug: 'french/delf-b2/guide',
      kind: 'guide',
      seo: {
        title: 'DELF B2 Preparation Guide • examOra',
        description:
          'Weekly study plan blending authentic dossiers, micro-drills, and speaking feedback for DELF B2.',
        keywords: ['DELF guide', 'French B2 study plan'],
        ogImage: '/og/delf-guide.svg'
      },
      sections: [
        {
          kind: 'hero',
          headline: 'A six-week plan to polish advanced French skills.',
          subheadline:
            'Focus on synthesis, argumentation, and fluency with deliberate practice loops.',
          cta: { label: 'Create my plan', href: '/onboarding?exam=delf-b2' }
        }
      ]
    }
  ],
  enabled: true
};

const ieltsAcademic: ExamDefinition = {
  id: 'ielts-academic',
  slug: 'ielts',
  name: 'IELTS Academic',
  category: 'english',
  shortDescription:
    'Reach your band target with academic-grade tasks, speaking partner drills, and rubric clarity.',
  targetAudience: 'International students and professionals aiming for bands 6.5 – 8.0.',
  tagline: 'Academic English mastery with transparent IELTS band insights.',
  skills: [
    { id: 'listening', label: 'Listening' },
    { id: 'reading', label: 'Reading' },
    { id: 'writing', label: 'Writing' },
    { id: 'speaking', label: 'Speaking' }
  ],
  sections: [
    {
      id: 'listening',
      label: 'Listening',
      durationMinutes: 30,
      tasks: [
        {
          id: 'listening-sections',
          label: 'Sections 1-4',
          type: 'listening',
          promptExample:
            'Answer detail questions about an academic lecture or campus conversation.'
        }
      ]
    },
    {
      id: 'reading',
      label: 'Reading',
      durationMinutes: 60,
      tasks: [
        {
          id: 'reading-passages',
          label: 'Three passages',
          type: 'reading',
          promptExample:
            'Match headings, locate information, and tackle True/False/Not Given questions.'
        }
      ]
    },
    {
      id: 'writing',
      label: 'Writing',
      durationMinutes: 60,
      tasks: [
        {
          id: 'writing-task1',
          label: 'Task 1: Academic report',
          type: 'writing',
          promptExample:
            'Summarise data trends with clear overview statements and comparisons.'
        },
        {
          id: 'writing-task2',
          label: 'Task 2: Essay',
          type: 'writing',
          promptExample:
            'Develop a position on an education or policy issue with examples and clear progression.'
        }
      ]
    },
    {
      id: 'speaking',
      label: 'Speaking',
      durationMinutes: 14,
      tasks: [
        {
          id: 'speaking-interview',
          label: 'Part 1 Interview',
          type: 'speaking'
        },
        {
          id: 'speaking-longturn',
          label: 'Part 2 Long turn',
          type: 'speaking'
        },
        {
          id: 'speaking-discussion',
          label: 'Part 3 Discussion',
          type: 'speaking'
        }
      ]
    }
  ],
  rubric: [
    {
      id: 'task',
      label: 'Task Response',
      description: 'Addresses task requirements with clear position and development.',
      scale: { min: 0, max: 9, step: 0.5 }
    },
    {
      id: 'coherence',
      label: 'Coherence & Cohesion',
      description: 'Logical progression with effective coherence devices.',
      scale: { min: 0, max: 9, step: 0.5 }
    },
    {
      id: 'lexis',
      label: 'Lexical Resource',
      description: 'Range and accuracy of vocabulary with minimal errors.',
      scale: { min: 0, max: 9, step: 0.5 }
    },
    {
      id: 'accuracy',
      label: 'Grammatical Range & Accuracy',
      description: 'Varied structures with strong control.',
      scale: { min: 0, max: 9, step: 0.5 }
    },
    {
      id: 'fluency',
      label: 'Fluency & Pronunciation',
      description: 'Natural pacing, intonation, and intelligibility.',
      scale: { min: 0, max: 9, step: 0.5 }
    }
  ],
  theme: {
    accent: '#5E60CE',
    accentSoft: '#E6E7FF',
    accentMuted: '#C5C6F5',
  heroImage: '/themes/ielts-hero.svg',
    illustration: '/themes/ielts-illustration.svg',
    gradientFrom: '#5E60CE',
    gradientTo: '#80FFDB'
  },
  sampleAudioUrl: '/audio/ielts-sample.mp3',
  landingPages: [
    {
      slug: 'english/ielts',
      kind: 'core',
      heroEyebrow: 'IELTS Academic',
      seo: {
        title: 'IELTS Academic Prep • examOra',
        description:
          'Boost your IELTS band with authentic simulations, examiner-style feedback, and adaptive study missions.',
        keywords: ['IELTS preparation', 'IELTS simulator', 'IELTS band 7', 'IELTS writing feedback'],
        ogImage: '/og/ielts-core.svg'
      },
      sections: [
        {
          kind: 'hero',
          headline: 'Go beyond band calculators—train like it’s exam day.',
          subheadline:
            'Writing rewrites, speaking follow-ups, and listening drills tuned to IELTS Academic.',
          cta: { label: 'Start free diagnostic', href: '/onboarding?exam=ielts' },
          media: {
            type: 'illustration',
            src: '/themes/ielts-dashboard.svg',
            alt: 'IELTS dashboard preview'
          }
        },
        {
          kind: 'features',
          headline: 'Why learners choose examOra for IELTS.',
          bullets: [
            {
              title: 'Examiner-view feedback',
              body: 'View rubric heatmaps across Task Response, Coherence, Lexical Resource, and more.'
            },
            {
              title: 'Speaking partner AI',
              body: 'Dynamic follow-up questions evaluate fluency, pronunciation, and lexical control.'
            },
            {
              title: 'Adaptive missions',
              body: 'Daily 25-minute sessions stack warm-ups, deliberate drills, and ICAP reflections.'
            }
          ]
        }
      ]
    },
    {
      slug: 'english/ielts/practice',
      kind: 'practice',
      seo: {
        title: 'Free IELTS Practice Test • examOra',
        description:
          'Experience a free IELTS Academic mock exam with timed sections and instant band estimates.',
        keywords: ['IELTS mock test', 'IELTS practice exam', 'IELTS simulator free'],
        ogImage: '/og/ielts-practice.svg'
      },
      sections: [
        {
          kind: 'hero',
          headline: 'Timed IELTS practice with examiner-style insights.',
          subheadline:
            'Sit a full mock exam and receive rubric commentary on both writing tasks and speaking responses.'
        }
      ]
    },
    {
      slug: 'english/ielts/scoring',
      kind: 'scoring',
      seo: {
        title: 'IELTS Bands Explained • examOra',
        description:
          'Understand IELTS band descriptors and how examOra estimates map to official scoring.',
        keywords: ['IELTS band descriptors', 'IELTS scoring', 'IELTS marking criteria'],
        ogImage: '/og/ielts-scoring.svg'
      },
      sections: [
        {
          kind: 'hero',
          headline: 'Band descriptors without the guesswork.',
          subheadline:
            'See model answers, breakdowns by criterion, and actionable advice to move from 6.5 to 7.5.'
        }
      ]
    },
    {
      slug: 'english/ielts/guide',
      kind: 'guide',
      seo: {
        title: 'IELTS Preparation Guide • examOra',
        description:
          'A data-informed study plan covering diagnostics, skill building, and simulations for IELTS Academic bands 6–8.',
        keywords: ['IELTS study plan', 'IELTS preparation guide'],
        ogImage: '/og/ielts-guide.svg'
      },
      sections: [
        {
          kind: 'hero',
          headline: 'Plan your IELTS journey with precision.',
          subheadline:
            'Weekly missions, SRS review, and speaking drills to keep every skill exam-ready.',
          cta: { label: 'Build my IELTS plan', href: '/onboarding?exam=ielts' }
        }
      ]
    }
  ],
  enabled: true
};

const gmatFocus: ExamDefinition = {
  id: 'gmat-focus',
  slug: 'gmat',
  name: 'GMAT Focus Edition',
  category: 'business',
  shortDescription:
    'Boost quantitative, verbal, and data insights skills with adaptive drills and reflective analytics.',
  targetAudience: 'MBA applicants aiming for 600–750+ scores on the GMAT Focus Edition.',
  tagline: 'Quant-driven prep with analytics and deliberate practice.',
  skills: [
    { id: 'quantitative', label: 'Quantitative' },
    { id: 'verbal', label: 'Verbal' },
    { id: 'data-insights', label: 'Data Insights' }
  ],
  sections: [
    {
      id: 'quant',
      label: 'Quantitative Reasoning',
      durationMinutes: 45,
      tasks: [
        {
          id: 'quant-problem-solving',
          label: 'Problem Solving',
          type: 'quantitative',
          promptExample:
            'Evaluate multi-step algebra, number properties, and applied word problems under time pressure.'
        }
      ]
    },
    {
      id: 'verbal',
      label: 'Verbal Reasoning',
      durationMinutes: 45,
      tasks: [
        {
          id: 'verbal-critical-reasoning',
          label: 'Critical reasoning & RC',
          type: 'verbal',
          promptExample:
            'Strengthen, weaken, or evaluate arguments; tackle dense passages with targeted questioning.'
        }
      ]
    },
    {
      id: 'data',
      label: 'Data Insights',
      durationMinutes: 45,
      tasks: [
        {
          id: 'data-interpretation',
          label: 'Data interpretation',
          type: 'integrated',
          promptExample:
            'Synthesise charts, tables, and multi-source reasoning with calculator-enabled questions.'
        }
      ]
    }
  ],
  rubric: [
    {
      id: 'analysis',
      label: 'Analytical Reasoning',
      description: 'Accuracy and efficiency in quantitative and logical reasoning.',
      scale: { min: 0, max: 8 }
    },
    {
      id: 'logic',
      label: 'Logical Structure',
      description: 'Ability to deconstruct arguments and identify assumptions or flaws.',
      scale: { min: 0, max: 8 }
    },
    {
      id: 'data-literacy',
      label: 'Data Literacy',
      description: 'Speed and precision interpreting complex data presentations.',
      scale: { min: 0, max: 8 }
    }
  ],
  theme: {
    accent: '#FF6F00',
    accentSoft: '#FFE5C7',
    accentMuted: '#FFC680',
  heroImage: '/themes/gmat-hero.svg',
    illustration: '/themes/gmat-illustration.svg',
    gradientFrom: '#FF6F00',
    gradientTo: '#6C63FF'
  },
  sampleAudioUrl: '/audio/gmat-sample.mp3',
  landingPages: [
    {
      slug: 'business/gmat',
      kind: 'core',
      heroEyebrow: 'GMAT Focus Edition',
      seo: {
        title: 'GMAT Focus Prep • examOra',
        description:
          'Adaptive quant, verbal, and data insights practice with AI feedback, analytics, and simulation mode for the GMAT Focus Edition.',
        keywords: ['GMAT Focus prep', 'GMAT analytics', 'GMAT study plan', 'GMAT practice test'],
        ogImage: '/og/gmat-core.svg'
      },
      sections: [
        {
          kind: 'hero',
          headline: 'Quant confidence meets targeted verbal coaching.',
          subheadline:
            'Adaptive quizzes, reflective prompts, and detailed post-game reports tailored to the GMAT Focus Edition.',
          cta: { label: 'Run the quant diagnostic', href: '/onboarding?exam=gmat' },
          media: {
            type: 'illustration',
            src: '/themes/gmat-dashboard.svg',
            alt: 'GMAT analytics preview'
          }
        },
        {
          kind: 'features',
          headline: 'What makes examOra different?',
          bullets: [
            {
              title: 'Adaptive drill engine',
              body: 'Zustand-powered state adapts question difficulty based on your latest attempts.'
            },
            {
              title: 'Thinking traps coach',
              body: 'Post-question prompts ask you to classify errors (calculation, concept, setup).'
            },
            {
              title: 'Data insights lab',
              body: 'Simulate multi-source reasoning with annotation tools and live calculator.'
            }
          ]
        }
      ]
    },
    {
      slug: 'business/gmat/practice',
      kind: 'practice',
      seo: {
        title: 'GMAT Focus Practice Test • examOra',
        description:
          'Full-length GMAT Focus practice test with adaptive sections and post-exam analytics.',
        keywords: ['GMAT practice test', 'GMAT mock exam'],
        ogImage: '/og/gmat-practice.svg'
      },
      sections: [
        {
          kind: 'hero',
          headline: 'Experience the adaptive cadence before test day.',
          subheadline:
            'Timed sections, adaptive routing, and question review tagged by content area and thinking trap.'
        }
      ]
    },
    {
      slug: 'business/gmat/scoring',
      kind: 'scoring',
      seo: {
        title: 'GMAT Focus Scoring Guide • examOra',
        description:
          'Understand scaled scores, percentile conversions, and how examOra estimates project official results.',
        keywords: ['GMAT scoring', 'GMAT percentile', 'GMAT focus scores'],
        ogImage: '/og/gmat-scoring.svg'
      },
      sections: [
        {
          kind: 'hero',
          headline: 'Demystify GMAT Focus scoring and percentiles.',
          subheadline:
            'See how section subscores roll into your total and how to balance strengths.'
        }
      ]
    },
    {
      slug: 'business/gmat/guide',
      kind: 'guide',
      seo: {
        title: 'GMAT Focus Study Guide • examOra',
        description:
          'Structured GMAT Focus study roadmap combining diagnostics, deliberate practice, and adaptive simulations.',
        keywords: ['GMAT study guide', 'GMAT plan'],
        ogImage: '/og/gmat-guide.svg'
      },
      sections: [
        {
          kind: 'hero',
          headline: 'A 10-week arc from fundamentals to finesse.',
          subheadline:
            'Mix quant refreshers, argument deconstruction, and data stories with reflection prompts.',
          cta: { label: 'Craft my GMAT plan', href: '/onboarding?exam=gmat' }
        }
      ]
    }
  ],
  enabled: true
};

export const EXAM_REGISTRY: ExamRegistry = {
  [tcfCanada.slug]: tcfCanada,
  [delfB2.slug]: delfB2,
  [ieltsAcademic.slug]: ieltsAcademic,
  [gmatFocus.slug]: gmatFocus
};

export const ENABLED_EXAMS: ExamDefinition[] = Object.values(EXAM_REGISTRY).filter(
  (exam) => exam.enabled
);
