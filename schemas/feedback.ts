import { z } from "zod";

export const writingFeedbackSchema = z.object({
  examSlug: z.string(),
  responseId: z.string(),
  text: z.string().min(40, "Provide enough context for feedback")
});

export const speakingFeedbackSchema = z.object({
  examSlug: z.string(),
  responseId: z.string(),
  audioUrl: z.string().url(),
  durationSeconds: z.number().int().positive()
});

export type WritingFeedbackPayload = z.infer<typeof writingFeedbackSchema>;
export type SpeakingFeedbackPayload = z.infer<typeof speakingFeedbackSchema>;
