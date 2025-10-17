import { z } from "zod";

export const srsReviewSchema = z.object({
  conceptTag: z.string(),
  rating: z.enum(["again", "hard", "good", "easy"])
});

export type SrsReviewPayload = z.infer<typeof srsReviewSchema>;
