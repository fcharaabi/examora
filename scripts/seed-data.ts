import type { PrismaClient } from '@prisma/client';
import crypto from 'node:crypto';
import { ENABLED_EXAMS } from '../lib/exam-registry/data';

export async function seed(prisma: PrismaClient) {
  const passwordHash = crypto.createHash('sha256').update('examora-demo').digest('hex');

  const user = await prisma.user.upsert({
    where: { email: 'demo@examora.com' },
    update: {},
    create: {
      email: 'demo@examora.com',
      name: 'Demo Learner',
      passwordHash,
      profiles: {
        create: {
          locale: 'en',
          targetExam: ENABLED_EXAMS[0]?.slug ?? 'tcf-canada',
          targetBand: 'CLB 8',
          weeklyCommitment: 5,
          consentAnalytics: true
        }
      }
    }
  });

  const organization = await prisma.organization.upsert({
    where: { slug: 'demo-school' },
    update: {},
    create: {
      name: 'Demo School',
      slug: 'demo-school'
    }
  });

  await prisma.membership.upsert({
    where: {
      userId_organizationId: {
        userId: user.id,
        organizationId: organization.id
      }
    },
    update: {},
    create: {
      userId: user.id,
      organizationId: organization.id,
      role: 'student'
    }
  });

  for (const exam of ENABLED_EXAMS) {
    const dbExam = await prisma.exam.upsert({
      where: { slug: exam.slug },
      update: {
        name: exam.name,
        category: exam.category,
        themeJson: exam.theme,
        skillsJson: exam.skills
      },
      create: {
        slug: exam.slug,
        name: exam.name,
        category: exam.category,
        themeJson: exam.theme,
        skillsJson: exam.skills
      }
    });

    await prisma.track.upsert({
      where: {
        examId_level: {
          examId: dbExam.id,
          level: exam.landingPages[0]?.kind ?? 'core'
        }
      },
      update: {
        description: exam.tagline
      },
      create: {
        examId: dbExam.id,
        level: exam.landingPages[0]?.kind ?? 'core',
        description: exam.tagline
      }
    });

    for (const page of exam.landingPages) {
      await prisma.landingPage.upsert({
        where: { slug: page.slug },
        update: {
          seoJson: page.seo,
          contentJson: page.sections
        },
        create: {
          examId: dbExam.id,
          kind: page.kind,
          slug: page.slug,
          seoJson: page.seo,
          contentJson: page.sections
        }
      });
    }

    for (const section of exam.sections) {
      for (const task of section.tasks) {
        const prompt = task.promptExample ?? task.label;
        await prisma.item.upsert({
          where: {
            examId_prompt: {
              examId: dbExam.id,
              prompt
            }
          },
          update: {
            type: task.type,
            level: section.label,
            metadata: {
              section: section.label
            }
          },
          create: {
            examId: dbExam.id,
            type: task.type,
            level: section.label,
            prompt,
            metadata: {
              section: section.label
            }
          }
        });
      }
    }
  }
}
