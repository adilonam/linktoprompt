import { z } from "zod";
import { LANGUAGES, MODES, TARGET_TOOLS } from "@/lib/config";

export const generateRequestSchema = z.object({
  url: z
    .string()
    .trim()
    .min(1, "URL is required")
    .max(2048, "URL is too long")
    .url("Enter a valid URL")
    .refine(
      (value) => {
        try {
          const parsed = new URL(value);
          return parsed.protocol === "http:" || parsed.protocol === "https:";
        } catch {
          return false;
        }
      },
      { message: "Only http and https URLs are allowed" }
    ),
  mode: z.enum(MODES),
  targetTool: z.enum(TARGET_TOOLS),
  language: z.enum(LANGUAGES),
  customGoal: z.string().trim().max(2000).optional().default(""),
  stream: z.boolean().optional().default(true),
});

export type GenerateRequest = z.infer<typeof generateRequestSchema>;
