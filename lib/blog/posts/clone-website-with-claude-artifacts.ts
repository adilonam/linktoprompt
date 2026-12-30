import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "clone-website-with-claude-artifacts",
  title: "Website Clone Prompt for Claude Artifacts (+ Shot)",
  description:
    "Website clone prompt / prompt to clone a website for Claude Artifacts: paste a public URL into LinkToPrompt for AI text + optional full-page screenshot.",
  publishedAt: "2026-12-30",
  updatedAt: "2026-12-30",
  keywords: [
    "website clone prompt",
    "prompt to clone a website",
    "clone prompt",
    "Claude Artifacts",
    "clone website with Claude Artifacts",
    "Artifacts website clone",
    "URL to prompt",
    "website to prompt",
    "LinkToPrompt",
    "v0",
    "Lovable",
    "Bolt",
    "Cursor",
    "full-page screenshot",
  ],
  readingTime: "11 min",
  sections: [
    {
      heading:
        "TL;DR: what is a website clone prompt for Claude Artifacts?",
      paragraphs: [
        "**TL;DR —** A **website clone prompt** (or **prompt to clone a website**) is a structured brief that freezes a public page’s section order, CTAs, and design cues so an AI tool can rebuild **one screen** for your product. For **Claude Artifacts**, paste a public URL into [LinkToPrompt](https://www.linktoprompt.com/en) (or [/#tool](/#tool)), generate an AI-ready text prompt plus an **optional full-page screenshot**, edit stack/non-goals, then paste into a Claude chat that can open an Artifact. Free, no login. If capture fails, the **text prompt still works**.",
        "This guide is the **URL → Claude Artifacts** handoff. Repo agents that edit files in place are different: [Claude Code](/blog/clone-website-with-claude-code), [Cursor](/blog/clone-website-with-cursor). A reusable fill-in skeleton (not Artifacts-specific): [Web app clone prompt template](/blog/web-app-clone-prompt-template). Builder paste for v0/Lovable/Bolt: [Website to Lovable, Bolt, or v0](/blog/website-to-lovable-bolt-v0-prompt).",
      ],
    },
    {
      heading:
        "Why does a frozen clone prompt beat “clone this website” in Claude?",
      paragraphs: [
        "A bare “clone this website” ask plus a URL often leaves Claude guessing labels, inventing cards, or waiting on browsing that may not return the HTML you expected. A **clone prompt** from LinkToPrompt freezes what the **public HTML** actually shows—nav labels, heading order, button verbs—so the Artifact can match structure instead of inventing a generic landing page.",
        "LinkToPrompt fetches public HTML (with SSRF checks), shapes an AI-ready brief with OpenAI, and can show an optional full-page screenshot beside the text. The screenshot is for **you** to attach in Claude when the chat accepts images; LinkToPrompt does **not** send screenshots to OpenAI. Prompt generation does not wait on capture success.",
        "Honest limits: JavaScript-heavy SPAs may extract thinly; login-only and localhost URLs are out of scope; URLs, prompts, and screenshots are not stored server-side. Product flow: [How it works](/how-it-works).",
      ],
      bullets: [
        "Edited markdown = source of truth for labels and section order",
        "Optional full-page screenshot = spacing and visual weight",
        "One public screen per first Artifact pass",
        "Text prompt still works if the screenshot fails",
      ],
    },
    {
      heading:
        "How do you generate a prompt to clone a website in LinkToPrompt?",
      paragraphs: [
        "1. Open [LinkToPrompt](https://www.linktoprompt.com/en#tool)—no account.",
        "2. Paste one **public** http(s) URL where structure appears in the initial HTML (marketing and docs pages usually work better than heavy client shells).",
        "3. Choose **Rebuild this web app** for regions and CTAs; add **Copy the design** when you need color/type/spacing roles. Target **Claude** or **generic**.",
        "4. Keep the optional screenshot on if you plan to attach an image in Claude.",
        "5. Generate, then edit: product name, primary CTA verbs, stack (“single-file React + Tailwind for an Artifact” or your preferred Artifact stack), and non-goals (“no auth, mock data only, no invented stats or testimonials”).",
        "6. Copy the cleaned markdown. Download the screenshot when it appears.",
      ],
    },
    {
      heading:
        "How should you paste the clone prompt into Claude Artifacts?",
      paragraphs: [
        "Start a Claude chat that can create an **Artifact** (interactive preview panel). Put **instructions first**, then the LinkToPrompt markdown under a clear heading such as `## Reference spec`. Ask Claude to open a single Artifact for **one screen**—not a multi-route app on the first pass.",
        "When the chat accepts images, attach the full-page screenshot in the **same turn** as the first build ask. Tell Claude: markdown wins for strings and section order; the image wins for spacing and visual weight. If the image is missing, continue with text and note visual unknowns yourself.",
        "Follow-ups should be surgical—“match the H1 string in the spec,” “tighten the hero gap to match the screenshot”—not “redo the whole page.” When you outgrow Artifacts and need a repo, move the same brief into [Cursor](/blog/clone-website-with-cursor) or [Claude Code](/blog/clone-website-with-claude-code).",
      ],
      bullets: [
        "Instructions + non-goals above the pasted export",
        "One Artifact = one screen (or one primary band)",
        "Attach screenshot when available; do not block on it",
        "Acceptance checks tied to labels in the prompt",
      ],
    },
    {
      heading:
        "What belongs in every website clone prompt (copy-ready checklist)?",
      paragraphs: [
        "**Goal** — One sentence: which screen you are rebuilding and why (example: rebuild the public pricing page as a static Artifact demo with mock data for my product).",
        "**Pages / sections (in order)** — Numbered list from the cleaned LinkToPrompt export: header/nav labels; hero (headline, subcopy, CTAs); each content band; footer columns that matter.",
        "**Layout & stack** — Viewport target, content width, and the Artifact-friendly stack you want (for example a single React component with Tailwind classes). Name non-goals next to them.",
        "**Design tokens** — Primary/accent hex roles, type roles, radius notes from Design mode or your brand—not invented purple defaults.",
        "**Constraints** — Match section order and CTA labels from this brief; do not invent pricing, testimonials, ratings, or metrics; own branding only; end with three to five acceptance checkboxes.",
        "Need a longer fill-in skeleton with interactions headings? Use [Web app clone prompt template](/blog/web-app-clone-prompt-template). Stop conditions: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading:
        "How do Claude Artifacts compare to v0, Lovable, Bolt, and Cursor?",
      paragraphs: [
        "The LinkToPrompt **website clone prompt** is shared. What changes is **where you paste and what you ask next**. The table lists process facts only—no rankings or invented success rates.",
      ],
      table: {
        headers: [
          "Tool",
          "What to paste first",
          "Screenshot habit",
          "First follow-up ask",
        ],
        rows: [
          [
            "Claude Artifacts",
            "Stack + non-goals + trimmed Rebuild block; ask for one Artifact",
            "Attach when the chat supports images",
            "One screen; polish labels before expanding scope",
          ],
          [
            "v0",
            "Short stack line + trimmed bands (hero → proof → CTA)",
            "Attach when available",
            "One landing screen; export into your app afterward",
          ],
          [
            "Lovable / Bolt",
            "Product language + section map; disable unused auth/db templates",
            "Attach when available; text alone is fine",
            "Single marketing page; mock data only",
          ],
          [
            "Cursor",
            "Save `references/page-spec.md` (+ PNG) and @-mention both",
            "Normative for spacing; markdown for strings",
            "Map bands to files; plan then implement",
          ],
        ],
      },
    },
    {
      heading: "Which related guides should you read next?",
      paragraphs: [
        "Claude in the terminal/repo: [Clone a website with Claude Code](/blog/clone-website-with-claude-code). Chat analysis without an Artifact: [Website to prompt for ChatGPT & Claude](/blog/website-to-prompt-chatgpt-claude). Multi-tool UI clone: [Web app clone: copy any UI with AI](/blog/clone-web-app-ui-with-ai). One band only: [Copy any UI](/blog/copy-ui-section-from-website-ai).",
        "Start generating at [LinkToPrompt](https://www.linktoprompt.com/en) or [/#tool](/#tool). More on the [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "What is a website clone prompt (or prompt to clone a website)?",
      answer:
        "It is a structured brief—usually started from a public URL via LinkToPrompt—that freezes section order, CTAs, and design cues so an AI tool can rebuild one screen for your own product. For Claude Artifacts, you paste that brief into a Claude chat and ask for a single Artifact preview.",
    },
    {
      question: "How do I make a clone prompt for Claude Artifacts?",
      answer:
        "Paste a public URL into LinkToPrompt, generate a Rebuild (and optional Design) prompt plus optional full-page screenshot, edit stack and non-goals, then paste into a Claude chat that can open an Artifact. Attach the screenshot when the chat accepts images. If the screenshot fails, continue with the text prompt.",
    },
    {
      question: "Is this the same as Claude Code or the web app clone template?",
      answer:
        "No. This guide is the URL → Claude Artifacts paste path. Claude Code edits files in a repo. The web app clone prompt template is a reusable fill-in skeleton you can use across tools, including Artifacts.",
    },
    {
      question: "Does LinkToPrompt give both a clone prompt and a screenshot?",
      answer:
        "Yes. Every run produces an AI-ready text prompt from public HTML. A full-page screenshot is optional and shown beside the prompt when capture succeeds. If the screenshot fails, the text clone prompt still works.",
    },
    {
      question: "Can I use the same website clone prompt in v0, Lovable, Bolt, and Cursor?",
      answer:
        "Yes. Start from the same LinkToPrompt export, then adjust how you paste: one Artifact for Claude, trimmed blocks for v0/Lovable/Bolt, or in-repo markdown @-mentions for Cursor. Keep the same non-goals across tools.",
    },
    {
      question: "Will this work on a JavaScript-heavy website?",
      answer:
        "LinkToPrompt reads public HTML and does not fully execute page JavaScript, so SPAs may extract thinly. Prefer a more static public URL or paste missing labels manually before prompting Claude Artifacts.",
    },
    {
      question: "Is it okay to ship another site’s branding from the clone prompt?",
      answer:
        "No. Use the workflow to rebuild layout and structure for your own project or for learning. Replace logos, trademarks, and distinctive brand assets unless you have permission.",
    },
  ],
};
