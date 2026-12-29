import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "landing-page-prompt-from-url",
  title: "Landing Page Prompt From a URL (AI Builders)",
  description:
    "Write a landing page prompt from a real reference URL for v0, Lovable, Bolt, or Cursor—plus an optional full-page screenshot. Free, no login.",
  publishedAt: "2026-12-29",
  updatedAt: "2026-12-29",
  keywords: [
    "landing page prompt",
    "prompt for landing page",
    "landing page prompt from URL",
    "landing page AI prompt",
    "v0 landing page prompt",
    "Lovable landing page prompt",
    "Bolt landing page prompt",
    "Cursor landing page prompt",
    "URL to landing page prompt",
    "LinkToPrompt",
    "full-page screenshot",
  ],
  readingTime: "10 min",
  sections: [
    {
      heading:
        "TL;DR: how do you write a landing page prompt from a URL?",
      paragraphs: [
        "**TL;DR —** A **landing page prompt** (or **prompt for landing page** rebuilds) works best when it starts from a **real public reference URL**, not a vague “make a modern landing page” ask. Paste the URL into [LinkToPrompt](https://www.linktoprompt.com/en) or [/#tool](/#tool) in **Rebuild** mode, generate an AI-ready text brief plus an **optional full-page screenshot**, edit stack/non-goals/CTAs, then paste into **v0, Lovable, Bolt, or Cursor**. Free, no login. If capture fails, the **text prompt still works**.",
        "This guide is the **URL → builder handoff**. For a deeper conversion-map / acceptance-criteria skeleton (hero, proof, FAQ, stop conditions), see [Landing page prompt for AI coding tools](/blog/rebuild-landing-page-prompt). Extraction basics: [Turn a website into an AI prompt](/blog/turn-website-into-ai-prompt).",
      ],
    },
    {
      heading:
        "Why start a landing page prompt from a real reference URL?",
      paragraphs: [
        "Bare “prompt for landing page” asks invite template layouts: generic hero, three feature cards, invent testimonials. A public URL freezes **section order, headlines, CTA verbs, and proof block shapes** from HTML you can actually see.",
        "LinkToPrompt fetches public HTML (with SSRF checks), extracts useful page signals, and uses OpenAI to shape a polished rebuild prompt for your target tool. The optional screenshot is a visual companion for spacing and density—it is **not** sent to OpenAI by LinkToPrompt, and generation of the text does not wait on capture success.",
        "Honest limits: JavaScript-heavy pages may extract thinly; login-only and localhost URLs are out of scope; URLs, prompts, and screenshots are not stored server-side. Product flow: [How it works](/how-it-works).",
      ],
      bullets: [
        "Reference URL → frozen labels and section order",
        "Optional full-page screenshot for visual weight",
        "Edit branding and non-goals before you paste into a builder",
        "Text prompt still works if the screenshot fails",
      ],
    },
    {
      heading:
        "How do you generate the landing page prompt in LinkToPrompt?",
      paragraphs: [
        "1. Open [LinkToPrompt](https://www.linktoprompt.com/en#tool)—no account.",
        "2. Paste one **public** marketing or landing URL where copy appears in the initial HTML.",
        "3. Choose **Rebuild this web app** (add **Copy the design** if you need token roles). Target **v0**, **Lovable**, **Bolt**, **Cursor**, or **generic**.",
        "4. Keep the optional screenshot on if your builder accepts images.",
        "5. Generate, then edit: primary CTA text, which proof blocks are placeholders, stack (“Next.js + Tailwind” or builder default), and non-goals (“single page, no auth, mock data only, no invented stats”).",
        "6. Paste the cleaned markdown into your builder; attach the screenshot in the same turn when available.",
      ],
    },
    {
      heading:
        "How should v0, Lovable, Bolt, and Cursor consume the same prompt?",
      paragraphs: [
        "The LinkToPrompt export is shared. What changes is **how you paste and what you ask next**. The table lists process facts only—no rankings or invented success rates.",
      ],
      table: {
        headers: [
          "Builder",
          "What to paste first",
          "Screenshot habit",
          "First follow-up ask",
        ],
        rows: [
          [
            "v0",
            "Short stack line + trimmed Rebuild block (hero → proof → CTA)",
            "Attach when the chat supports images",
            "One landing screen; export into your app afterward",
          ],
          [
            "Lovable",
            "Product language + section map; disable unused auth/db templates",
            "Attach when available; text alone is fine",
            "Single marketing page; mock data only",
          ],
          [
            "Bolt",
            "Same Rebuild brief; name routes/sections explicitly",
            "Attach when available; text alone is fine",
            "One page scope; no inventing pricing tiers",
          ],
          [
            "Cursor",
            "Save `references/landing-spec.md` (+ PNG) and @-mention both",
            "Normative for spacing; markdown for strings",
            "Map bands to `app/page.tsx` + components; plan then implement",
          ],
        ],
      },
    },
    {
      heading:
        "What belongs in every prompt for landing page rebuilds?",
      paragraphs: [
        "State the **single primary action** and secondary CTAs with exact button text from the export. List bands top-to-bottom: hero, social proof, feature grid, comparison or pricing teaser, FAQ, footer CTA.",
        "Mark sacred vs decorative: which strings must match the reference for QA, which you will rewrite in your brand voice. Forbid invented testimonials, awards, and metrics that are not in the text brief.",
        "Add responsive notes in prose (stack cards at `md`, sticky nav yes/no). For a fuller conversion checklist and acceptance criteria patterns, use [Landing page prompt for AI coding tools](/blog/rebuild-landing-page-prompt). Spec stop conditions: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
      bullets: [
        "Primary CTA verb + target (anchor or route)",
        "Section order matching the reference",
        "Placeholder rules for logos, quotes, and stats",
        "Explicit non-goals (auth, CMS, multi-page nav)",
      ],
    },
    {
      heading:
        "When should you attach the optional full-page screenshot?",
      paragraphs: [
        "Attach the image when spacing, hero crop, or card density matter and the builder accepts multimodal input. Keep the markdown as the source of truth for **labels and section order**; use the image for **look**.",
        "If capture fails, continue with the text prompt and note visual unknowns yourself. Free capture options and browser alternatives: [Free website thumbnail & homepage screenshot](/blog/full-page-website-screenshot-free). Pairing rationale: [Screenshot-only vs URL-to-prompt](/blog/screenshot-to-code-vs-url-to-prompt).",
      ],
    },
    {
      heading: "Which related guides should you read next?",
      paragraphs: [
        "Builder paste details: [Website to Lovable, Bolt, or v0 prompt](/blog/website-to-lovable-bolt-v0-prompt). Cursor file workflow: [Cursor copy / clone a website](/blog/clone-website-with-cursor). App Router scaffold: [HTML to Next.js conversion prompt](/blog/url-to-nextjs-prompt). Multi-tool UI clone: [Web app clone prompt](/blog/clone-web-app-ui-with-ai). Chat analysis first: [Website to prompt generator](/blog/website-to-prompt-chatgpt-claude).",
        "Start generating at [LinkToPrompt](https://www.linktoprompt.com/en) or [/#tool](/#tool). More on the [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "What is a landing page prompt (or prompt for landing page)?",
      answer:
        "It is a structured brief for AI builders that maps conversion sections, primary and secondary CTAs, proof blocks, and non-goals—best started from a public reference URL via LinkToPrompt Rebuild mode plus an optional full-page screenshot.",
    },
    {
      question: "How do I write a landing page prompt from a URL?",
      answer:
        "Paste a public landing or marketing URL into LinkToPrompt, generate a Rebuild prompt (and optional screenshot), edit stack, CTAs, and non-goals, then paste into v0, Lovable, Bolt, or Cursor. If the screenshot fails, continue with the text prompt.",
    },
    {
      question: "How is this different from the rebuild landing page prompt guide?",
      answer:
        "This article focuses on the URL → v0/Lovable/Bolt/Cursor handoff. The rebuild landing page prompt guide goes deeper on conversion maps, section inventory, and acceptance criteria after you already have a brief.",
    },
    {
      question: "Does LinkToPrompt give both a landing-page prompt and a screenshot?",
      answer:
        "Yes. Rebuild mode returns an AI-ready text prompt from public HTML, and an optional full-page screenshot appears beside it when capture succeeds. If the screenshot fails, the text prompt still works.",
    },
    {
      question: "Which LinkToPrompt mode should I use for a landing page?",
      answer:
        "Use Rebuild for section structure and CTAs; add Copy the design when you need color, type, and spacing roles. Many teams merge both into one prompt before pasting into a builder.",
    },
    {
      question: "Can I use the same prompt in v0, Lovable, Bolt, and Cursor?",
      answer:
        "Yes. Start from the same LinkToPrompt export, then adjust how you paste: trimmed blocks for v0/Lovable/Bolt, or in-repo markdown @-mentions for Cursor. Keep one primary CTA and the same non-goals across tools.",
    },
    {
      question: "Will this work on a JavaScript-heavy landing page?",
      answer:
        "LinkToPrompt reads public HTML and does not fully execute page JavaScript, so SPAs may extract thinly. Prefer a more static public URL or paste missing FAQ/pricing rows manually before prompting.",
    },
  ],
};
