import { z } from 'zod';

export const onboardingSchema = z.object({
  examSlug: z.string().min(1, 'Select an exam'),
  targetBand: z.string().min(1, 'Select your target band'),
  profileType: z.enum(['guest', 'account'], {
    message: 'Choose how you want to continue'
  }),
  currentLevel: z.string().min(1, 'Tell us your current level'),
  weeklyHours: z.coerce
    .number()
    .refine((value) => Number.isFinite(value), 'Enter your weekly study time')
    .min(3, 'Minimum commitment is 3 hours')
    .max(30, 'Keep it realistic'),
  consents: z.object({
    analytics: z.boolean(),
    modelTraining: z.boolean()
  })
});

export type OnboardingPayload = z.infer<typeof onboardingSchema>;
export type OnboardingFormValues = z.input<typeof onboardingSchema>;
