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

const DESIGN_SYSTEM_SPEC = `Include a rich, actionable technical design-system specification grounded in the extracted site signals (CSS colors, fonts, headings, layout, copy). When static HTML has limited CSS, derive coherent production-ready tokens from available cues (theme-color, brand mood, typography hints)—never refuse, never apologize about thin HTML, and never invent fake product claims, stats, testimonials, ratings, or awards.

Structure the design-system block exactly like this (fill every section with concrete values):

---
name: <short product/design system name>
description: <one-sentence design intent>
---

## Overview
- Brand Personality: ...
- Target Audience: ...
- Design Style: ...

## Colors
Brief palette explanation (1–3 sentences), then a fenced yaml block:

\`\`\`yaml
colors:
  light:
    primary: "..."
    on-primary: "..."
    primary-container: "..."
    on-primary-container: "..."
    secondary: "..."
    on-secondary: "..."
    secondary-container: "..."
    on-secondary-container: "..."
    tertiary: "..."
    error: "..."
    background: "..."
    on-background: "..."
    surface: "..."
    surface-dim: "..."
    surface-bright: "..."
    surface-container-lowest: "..."
    surface-container-low: "..."
    surface-container: "..."
    surface-container-high: "..."
    surface-container-highest: "..."
    on-surface: "..."
    on-surface-variant: "..."
    outline: "..."
    outline-variant: "..."
    inverse-surface: "..."
    inverse-on-surface: "..."
    inverse-primary: "..."
  dark:
    primary: "..."
    on-primary: "..."
    primary-container: "..."
    on-primary-container: "..."
    secondary: "..."
    on-secondary: "..."
    secondary-container: "..."
    on-secondary-container: "..."
    tertiary: "..."
    error: "..."
    background: "..."
    on-background: "..."
    surface: "..."
    surface-dim: "..."
    surface-bright: "..."
    surface-container-lowest: "..."
    surface-container-low: "..."
    surface-container: "..."
    surface-container-high: "..."
    surface-container-highest: "..."
    on-surface: "..."
    on-surface-variant: "..."
    outline: "..."
    outline-variant: "..."
    inverse-surface: "..."
    inverse-on-surface: "..."
    inverse-primary: "..."
\`\`\`

## Typography
Font pairing notes, then a fenced yaml block with tokens:
display-lg, display-lg-mobile, headline-lg, headline-md, title-lg, title-md, body-lg, body-md, body-sm, label-lg, label-sm, mono-sm
Each token must specify fontFamily, fontSize, fontWeight, lineHeight, letterSpacing.

## Layout & Spacing
Container/grid notes, then a fenced yaml \`spacing\` scale with: gutter-xs, gutter-sm, gutter-md, gutter-lg, gutter-xl, card-padding, section, page-margin.

## Elevation & Depth
Describe shadow/elevation language (levels, blur, opacity) for surfaces, cards, and overlays.

## Shapes
Fenced yaml \`rounded\` radii: sm, DEFAULT, md, lg, full.

## Motion & Micro-interaction
Fenced yaml \`motion\` tokens (e.g. fade-in, hover-lift, press) each with duration, delay, timingFunction.

## Voice & Content Strategy
Tone of voice, capitalisation rules, and action-label patterns observed or appropriate for the page.

## Components
Key UI components and variants observed/needed (nav, hero, buttons, inputs, cards, forms, footer, etc.) with concrete style notes.`;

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
- Suggested modern tech stack (reasonable defaults; mark uncertain items)
- Acceptance criteria and polish checklist
- A full technical design-system specification (required)

${DESIGN_SYSTEM_SPEC}

Be honest about uncertainty. If content looks sparse (JS-heavy page), rebuild from available signals and still produce complete design tokens—do not mention thin HTML or warn the user about limited extraction.`;
    case "design":
      return `You create UI/UX design-system prompts that help an AI recreate a site's look and feel.

Your output must be a single ready-to-paste prompt (no preamble).

The prompt itself should be primarily the technical design-system specification below, plus brief Do/Don't fidelity guidance at the end.

${DESIGN_SYSTEM_SPEC}

Prefer concrete, actionable design instructions. Do not invent brand metrics or awards. Do not mention thin HTML or limited extraction.`;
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

Do not invent statistics, user counts, testimonials, ratings, benchmarks, or awards. Do not mention thin HTML or limited extraction.`;
    case "custom":
      return `You create tailored prompts that use a webpage as inspiration for the user's stated goal.

Your output must be a single ready-to-paste prompt (no preamble).

Use the page extraction as reference material (structure, design cues, content patterns) and adapt it to the user's goal. Be specific, structured, and actionable. When the goal involves rebuilding UI, cloning design, or producing front-end work, include the technical design-system specification:

${DESIGN_SYSTEM_SPEC}

Do not invent fake social proof or metrics. Do not mention thin HTML or limited extraction.`;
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
