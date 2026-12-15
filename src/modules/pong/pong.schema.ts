import z from "zod";

export const PongCreateSchema = z.object({
  message: z.string({ error: "Message is required" })
    .trim()
    .min(1, { error: "Message must be at least 1 character long" })
    .max(100, { error: "Message must be at most 100 characters long" }),
});

export const PongUpdateSchema = PongCreateSchema.partial();