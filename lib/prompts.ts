import type { Mode, OutputLanguage, TargetTool } from "@/lib/config";
import { LANGUAGE_LABELS, MODE_LABELS, TOOL_LABELS } from "@/lib/config";
import type { PageExtraction } from "@/lib/extract";
import { formatExtractionForPrompt } from "@/lib/extract";

function toolGuidance(tool: TargetTool): string {
  switch (tool) {
    case "chatgpt":
      return "Write a clear ChatGPT-ready prompt with numbered steps, explicit constraints, and a crisp final deliverable.";
    case "claude":
      return "Write a Claude-ready prompt with structured sections, careful reasoning cues, and explicit acceptance criteria.";
    case "cursor":
      return "Write a Cursor-ready coding prompt: repo-oriented, file/folder aware, stack suggestions, incremental build steps, and testable acceptance criteria.";
    case "v0":
      return "Write a v0-ready UI prompt focused on React/Next.js components, Tailwind utility classes, layout hierarchy, and visual polish.";
    case "lovable":
      return "Write a Lovable-ready app prompt emphasizing product flow, screens, components, and iterative UI building.";
    case "bolt":
      return "Write a Bolt-ready prompt for rapidly scaffolding a full web app with clear screens, features, and stack choices.";
    default:
      return "Write a tool-agnostic prompt that works well across major AI assistants and coding agents.";
  }
}

function languageGuidance(language: OutputLanguage): string {
  if (language === "en") {
    return "Write the entire prompt in English.";
  }
  return `Write the entire prompt in ${LANGUAGE_LABELS[language]}. Keep brand names, URLs, and code identifiers in their original form.`;
}

function modeSystemPrompt(mode: Mode): string {
  switch (mode) {
    case "rebuild":
      return `You create detailed "rebuild this web app" prompts for AI coding tools.

Your output must be a single ready-to-paste prompt (no preamble, no markdown fences around the whole prompt).

Cover:
- Product overview and primary user jobs
- Information architecture: pages/routes and key sections
- UI components and interactive features inferred from the page
- Layout structure and visual hierarchy
- Design style, colors found, typography signals, spacing feel
- Suggested modern tech stack (reasonable defaults; mark uncertain items)
- Acceptance criteria and polish checklist

Be honest about uncertainty. If content looks sparse (JS-heavy page), say so and rebuild from available signals without inventing fake product claims, stats, testimonials, ratings, or awards.`;
    case "design":
      return `You create UI/UX design-system prompts that help an AI recreate a site's look and feel.

Your output must be a single ready-to-paste prompt (no preamble).

Cover:
- Overall visual direction and mood
- Layout patterns and grid/structure
- Typography hierarchy
- Color palette from extracted colors (and sensible complements when sparse)
- Spacing rhythm and radius/shadow language
- Component styles (buttons, inputs, cards, nav)
- Do/Don't guidance for fidelity

Do not invent brand metrics or awards. Prefer concrete, actionable design instructions.`;
    case "context":
      return `You create clean "page as context" prompts that summarize a webpage so a user can ask an AI questions about it.

Your output must be a single ready-to-paste prompt (no preamble).

Include:
- Source URL and page title
- Concise summary of what the page is about
- Key sections / headings
- Notable facts, claims, and CTAs found on the page
- Open questions or ambiguities
- A short instruction telling the AI to answer using this context and to say when something is not stated on the page

Do not invent statistics, user counts, testimonials, ratings, benchmarks, or awards.`;
    case "custom":
      return `You create tailored prompts that use a webpage as inspiration for the user's stated goal.

Your output must be a single ready-to-paste prompt (no preamble).

Use the page extraction as reference material (structure, design cues, content patterns) and adapt it to the user's goal. Be specific, structured, and actionable. Do not invent fake social proof or metrics.`;
  }
}

export function buildMessages(input: {
  mode: Mode;
  targetTool: TargetTool;
  language: OutputLanguage;
  customGoal: string;
  page: PageExtraction;
}): { system: string; user: string } {
  const system = [
    modeSystemPrompt(input.mode),
    toolGuidance(input.targetTool),
    languageGuidance(input.language),
    "Return only the prompt text the user should copy.",
  ].join("\n\n");

  const userParts = [
    `Mode: ${MODE_LABELS[input.mode]}`,
    `Target tool: ${TOOL_LABELS[input.targetTool]}`,
    `Output language: ${LANGUAGE_LABELS[input.language]}`,
  ];

  if (input.mode === "custom") {
    userParts.push(`User goal: ${input.customGoal || "(not provided — infer a useful related task)"}`);
  }

  userParts.push("Page extraction JSON:");
  userParts.push(formatExtractionForPrompt(input.page));

  return { system, user: userParts.join("\n\n") };
}
