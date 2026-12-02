import OpenAI from "openai";
import { OPENAI_MODEL } from "@/lib/config";

export function getOpenAIClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "OPENAI_API_KEY is not configured. Add it to your environment to generate prompts."
    );
  }
  return new OpenAI({ apiKey });
}

export function getModel(): string {
  return OPENAI_MODEL;
}
