import { z } from "zod";

export const diagnosticStepSchema = z.object({
  skillId: z.string(),
  responses: z.array(
    z.object({
      promptId: z.string(),
      answer: z.union([z.string(), z.array(z.string()), z.number()]),
      durationSeconds: z.number().int().nonnegative()
    })
  )
});

export const diagnosticSubmissionSchema = z.object({
  examSlug: z.string(),
  targetBand: z.string(),
  currentLevel: z.string().optional(),
  studyHoursPerWeek: z.number().int().nonnegative().max(40).optional(),
  profileType: z.enum(["guest", "account"]).optional(),
  steps: z.array(diagnosticStepSchema)
});

export type DiagnosticSubmission = z.infer<typeof diagnosticSubmissionSchema>;
