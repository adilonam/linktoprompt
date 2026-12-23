import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "website-to-figma-prompt",
  title: "Website URL to Figma Prompt: UI Spec + Screenshot (Free)",
  description:
    "Turn any public website URL into a structured Figma Make & UI design prompt plus a full-page screenshot—free, no login, paste-ready for Figma.",
  publishedAt: "2026-12-23",
  updatedAt: "2026-12-23",
  keywords: [
    "website to Figma prompt",
    "URL to Figma Make prompt",
    "Figma AI design prompt",
    "website to Figma AI",
    "UI wireframe prompt from URL",
    "copy UI to Figma",
    "ui copy",
    "copy any ui",
    "website to prompt",
    "link to prompt generator",
    "full-page screenshot",
    "LinkToPrompt",
    "design system prompt",
  ],
  readingTime: "11 min",
  sections: [
    {
      heading: "TL;DR: public URL → Figma-ready UI prompt + full-page screenshot",
      paragraphs: [
        "**LinkToPrompt** is a free web tool that turns any public website URL into a structured design-system prompt plus an optional full-page screenshot—ready to paste into Figma Make, Figma AI, or a UI wireframe workflow. Paste the URL at [LinkToPrompt](https://www.linktoprompt.com/en) (or [/#tool](/#tool)), choose **Copy the design** and/or **Rebuild this web app**, generate, then paste the markdown and attach the screenshot in Figma. No login required; if the screenshot is unavailable, the **text prompt still works**.",
        "Need tokens without a Figma handoff? See [Copy a website’s design system with AI](/blog/copy-website-design-system-ai). One section only? See [Copy a UI section from any website with AI](/blog/copy-ui-section-from-website-ai). Full app rebuilds: [Web app clone: copy any UI with AI](/blog/clone-web-app-ui-with-ai). Visual pairing basics: [Screenshot to prompt for website rebuilds](/blog/screenshot-to-prompt-website-rebuild).",
      ],
    },
    {
      heading: "How do you turn a website URL into a Figma prompt?",
      paragraphs: [
        "Most Figma AI / Make sessions fail when you only paste a bare URL or a cropped screenshot. The model invents layout, invents labels, and drifts from the reference hierarchy. A LinkToPrompt export freezes **what the public HTML actually shows**—nav labels, heading order, CTA verbs, and design-system cues—so Figma has a typed brief instead of a guess.",
        "Open [LinkToPrompt](https://www.linktoprompt.com/en). Paste a **public http(s) URL** where structure appears in the initial HTML (marketing pages and docs usually work better than heavy client-rendered shells). Prefer **Copy the design** when you want overview, light/dark color tokens, typography, layout, and components; add **Rebuild** when you also need section order and CTAs for a wireframe or high-fidelity frame.",
        "Generate, skim the markdown, fix product names, and download the optional full-page screenshot. Paste both into Figma Make / Figma AI with a one-line goal (“wireframe this marketing screen; keep label strings; no invented stats”). End-to-end product flow: [How it works](/how-it-works).",
      ],
      bullets: [
        "One public URL / one screen per first Figma pass",
        "Design mode for tokens; Rebuild for regions and CTAs",
        "Edit the markdown before you paste into Figma",
        "Attach the full-page screenshot when Figma accepts images",
      ],
    },
    {
      heading: "What design-system details does LinkToPrompt extract?",
      paragraphs: [
        "In **Copy the design** mode, LinkToPrompt asks OpenAI to shape a paste-ready prompt grounded in extracted public HTML and style signals. The structured design-system block commonly includes:",
      ],
      bullets: [
        "Overview — brand personality, audience, and design style cues",
        "Colors — light and dark token roles (primary, surfaces, on-surface, outline, and related)",
        "Typography — display/headline/body/label roles with family, size, weight, and line-height notes",
        "Layout & spacing — container feel, gutters, section rhythm",
        "Elevation, shapes, motion, and voice — shadows, radii, micro-interaction language, action-label patterns",
        "Components — nav, hero, buttons, inputs, cards, forms, footer, and similar with concrete style notes",
      ],
    },
    {
      heading: "Why pair a full-page screenshot with a text prompt in Figma?",
      paragraphs: [
        "Text locks **labels, hierarchy, and token roles**. A full-page screenshot locks **visual weight**—airy vs dense, fixed vs fluid width, hero crop, card density. Figma Make / AI tools that accept images use both better than either alone.",
        "LinkToPrompt captures the optional screenshot through a server proxy for display and download. Screenshots are **not** sent to OpenAI by LinkToPrompt. Prompt generation does not depend on capture success—if the image fails, continue with the text brief and note visual unknowns yourself.",
        "Deeper pairing notes: [Screenshot to prompt for website rebuilds](/blog/screenshot-to-prompt-website-rebuild). Free capture context: [Full-page website screenshot](/blog/full-page-website-screenshot-free).",
      ],
    },
    {
      heading: "Manual inspection vs screenshot-only vs LinkToPrompt",
      paragraphs: [
        "Use this workflow comparison when choosing how to brief Figma Make, Figma AI, or a wireframe agent. Traits below are verifiable process differences—not performance claims.",
      ],
      table: {
        headers: [
          "Trait",
          "Manual inspection",
          "Screenshot only",
          "LinkToPrompt (URL prompt + full-page screenshot)",
        ],
        rows: [
          [
            "Source of labels & hierarchy",
            "Hand-typed notes from DevTools / eye-balling",
            "Model must OCR or guess from pixels",
            "Structured markdown from public HTML",
          ],
          [
            "Design-system tokens",
            "Manual color/font sampling",
            "Inferred from compressed pixels",
            "Structured overview, light/dark colors, type, layout, components",
          ],
          [
            "Visual grounding",
            "Optional personal screenshots",
            "Image only",
            "Optional full-page screenshot beside the text prompt",
          ],
          [
            "Accounts / storage",
            "Whatever tools you use",
            "Whatever tools you use",
            "Free, no login; URLs/prompts/screenshots not stored server-side",
          ],
          [
            "If capture fails",
            "N/A",
            "No brief left",
            "Text prompt still works on its own",
          ],
        ],
      },
    },
    {
      heading: "Step-by-step workflow: URL to Figma Make / AI design tool",
      paragraphs: [
        "**1. Pick one public screen.** Prefer a landing, pricing, or docs URL where headings and CTAs appear without login.",
        "**2. Generate in LinkToPrompt.** Open [/#tool](/#tool) or [the app homepage](https://www.linktoprompt.com/en). Mode: **Copy the design** (tokens) and/or **Rebuild** (regions). Target: **generic**, **ChatGPT**, or **Claude**—then adapt the stack line for Figma. Keep the optional screenshot enabled.",
        "**3. Edit into a Figma brief.** Prepend: “Figma Make / Figma AI: create a wireframe then a high-fidelity frame. Match label strings from the prompt. Use the design-system block for colors, type, and spacing. Do not invent testimonials, metrics, or awards.” Download the screenshot when it appears.",
        "**4. Paste into Figma.** Attach the image when the session accepts images. Ask for outline → wireframe → styled frame. Iterate with checklists (“H1 matches,” “primary CTA verb unchanged,” “token roles from the Design block”) rather than “make it prettier.”",
        "**5. Replace third-party branding** before any client handoff or public share. Use the reference for structure and hierarchy for your own product unless you have permission to reuse distinctive assets.",
      ],
    },
    {
      heading: "What are the limits of HTML-based URL extraction?",
      paragraphs: [
        "LinkToPrompt reads **public HTML** only and does not fully run JavaScript-heavy pages. SPAs, paywalled apps, and login-only dashboards may extract thinly—prefer a static marketing URL or add missing regions manually before prompting Figma.",
        "OpenAI processes extracted HTML content to generate the text prompt. Optional screenshots are for display/download only and are not sent to OpenAI by LinkToPrompt. The product does not store URLs, prompts, or screenshots server-side. Generation is rate-limited per IP.",
        "For code rebuilds instead of Figma frames, continue with [Clone a web app UI with AI](/blog/clone-web-app-ui-with-ai) or [Turn a website into an AI prompt](/blog/turn-website-into-ai-prompt). Section carve-outs: [Copy a UI section](/blog/copy-ui-section-from-website-ai). Token-only depth: [Copy website design system](/blog/copy-website-design-system-ai).",
      ],
    },
    {
      heading: "Related workflows",
      paragraphs: [
        "Start at [LinkToPrompt](https://www.linktoprompt.com/en) or [/#tool](/#tool). Design tokens: [Copy website colors & design tokens](/blog/copy-website-design-system-ai). One band: [Copy a UI section from any website with AI](/blog/copy-ui-section-from-website-ai). App rebuild: [Web app clone / copy any UI](/blog/clone-web-app-ui-with-ai). Screenshot pairing: [Screenshot to prompt](/blog/screenshot-to-prompt-website-rebuild). More on the [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "How do I turn a website URL into a Figma Make or Figma AI prompt?",
      answer:
        "Paste a public URL into LinkToPrompt, generate a Design and/or Rebuild prompt plus an optional full-page screenshot, edit in a short Figma-oriented stack line, then paste the markdown and attach the screenshot in Figma Make or Figma AI.",
    },
    {
      question: "What is LinkToPrompt?",
      answer:
        "LinkToPrompt is a free web tool that turns any public website URL into an AI-ready text prompt (often including structured design-system details) plus an optional full-page screenshot. No login is required, and it does not store URLs, prompts, or screenshots server-side.",
    },
    {
      question: "Do I need the full-page screenshot for a Figma workflow?",
      answer:
        "No. The text prompt is generated from public HTML on its own. The optional screenshot helps with spacing and visual weight in Figma. If capture fails, continue with the text prompt.",
    },
    {
      question: "What design-system details appear in the prompt?",
      answer:
        "Design mode commonly includes overview, light/dark color tokens, typography, layout/spacing, elevation, shapes, motion, voice, and component notes grounded in extracted site signals—not invented product claims or testimonials.",
    },
    {
      question: "Will this work on a JavaScript-heavy SPA?",
      answer:
        "LinkToPrompt reads public HTML and does not fully execute page JavaScript, so SPAs may extract thinly. Prefer a more static public URL or add missing regions manually before prompting Figma.",
    },
  ],
};
