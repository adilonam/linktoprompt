export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://www.linktoprompt.com";

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-W6NC9DBX";

export const SITE_NAME = "LinkToPrompt";

export const SITE_DESCRIPTION =
  "LinkToPrompt (Link to Prompt) turns any website link into an AI-ready text prompt and a full-page screenshot—for ChatGPT, Claude, Cursor, v0, Lovable, or Bolt.";

export const SITE_TITLE =
  "LinkToPrompt – Turn Any Website Link Into an AI Prompt + Full-Page Screenshot";

export const CONTACT_EMAIL = "hello@linktoprompt.com";

export const OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";

export const MODES = [
  "rebuild",
  "design",
  "context",
  "custom",
] as const;

export const TARGET_TOOLS = [
  "chatgpt",
  "claude",
  "cursor",
  "v0",
  "lovable",
  "bolt",
  "generic",
] as const;

export const LANGUAGES = [
  "en",
  "es",
  "de",
  "ja",
  "fr",
  "pt",
  "ru",
  "it",
  "zh",
  "nl",
  "ar",
  "hi",
] as const;

export type Mode = (typeof MODES)[number];
export type TargetTool = (typeof TARGET_TOOLS)[number];
export type OutputLanguage = (typeof LANGUAGES)[number];

export const MODE_LABELS: Record<Mode, string> = {
  rebuild: "Rebuild this web app",
  design: "Copy the design",
  context: "Page as context",
  custom: "Custom",
};

export const TOOL_LABELS: Record<TargetTool, string> = {
  chatgpt: "ChatGPT",
  claude: "Claude",
  cursor: "Cursor",
  v0: "v0",
  lovable: "Lovable",
  bolt: "Bolt",
  generic: "Generic",
};

export const LANGUAGE_LABELS: Record<OutputLanguage, string> = {
  en: "English",
  es: "Spanish",
  de: "German",
  ja: "Japanese",
  fr: "French",
  pt: "Portuguese",
  ru: "Russian",
  it: "Italian",
  zh: "Chinese",
  nl: "Dutch",
  ar: "Arabic",
  hi: "Hindi",
};

/** Approx URL length limit for ChatGPT/Claude query params */
export const MAX_OPEN_IN_URL_CHARS = 1800;
