import { z } from "zod";
import { LANGUAGES, MODES, TARGET_TOOLS } from "@/lib/config";
import { normalizeUserUrl } from "@/lib/utils";

const INVALID_URL_MESSAGE =
  "Enter a valid website URL (e.g. example.com or https://example.com)";

export const generateRequestSchema = z.object({
  url: z
    .string()
    .trim()
    .min(1, "URL is required")
    .max(2048, "URL is too long")
    .transform((value) => normalizeUserUrl(value))
    .refine(
      (value) => {
        try {
          const parsed = new URL(value);
          return (
            (parsed.protocol === "http:" || parsed.protocol === "https:") &&
            Boolean(parsed.hostname)
          );
        } catch {
          return false;
        }
      },
      { message: INVALID_URL_MESSAGE }
    ),
  mode: z.enum(MODES),
  targetTool: z.enum(TARGET_TOOLS),
  language: z.enum(LANGUAGES),
  customGoal: z.string().trim().max(2000).optional().default(""),
  stream: z.boolean().optional().default(true),
});

export type GenerateRequest = z.infer<typeof generateRequestSchema>;
