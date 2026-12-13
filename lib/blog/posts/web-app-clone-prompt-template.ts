import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "web-app-clone-prompt-template",
  title: "Web App Clone Prompt: Copy-Paste Template to Clone Any Site",
  description:
    "A reusable web app clone prompt template—goal, layout, components, tokens, stack, constraints—plus how to fill it from a URL with LinkToPrompt.",
  publishedAt: "2026-12-07",
  updatedAt: "2026-12-12",
  keywords: [
    "clone prompt",
    "web app clone",
    "web app clone prompt",
    "clone website with AI",
    "AI clone template",
    "URL to prompt",
    "LinkToPrompt",
    "Cursor",
    "v0",
    "Lovable",
    "Bolt",
  ],
  readingTime: "12 min",
  sections: [
    {
      heading: "What a “clone prompt” actually is",
      paragraphs: [
        "A **clone prompt** is a structured brief that tells an AI coding tool what to rebuild: the goal, pages or sections, layout, components, design tokens, interactions, tech stack, and hard constraints. Without that skeleton, “clone this web app” usually produces a generic dashboard—wrong labels, invented metrics, and purple-card defaults.",
        "This guide gives you a **copy-paste web app clone prompt template** you can reuse for any public reference page. Fill the blanks from a real site with [LinkToPrompt](https://www.linktoprompt.com/) (or [the homepage tool](/#tool)): paste a public URL, generate an AI-ready text prompt, and optionally download a full-page screenshot. Then adapt the same filled template for Cursor, GitHub Copilot, Claude Code, Windsurf, Replit Agent, v0, Lovable, Bolt, ChatGPT, or Claude.",
        "It is intentionally different from our tool-specific playbooks. For Cursor file boundaries and @-mentions, see [How to clone a website with Cursor](/blog/clone-website-with-cursor). For GitHub Copilot agent mode, see [How to clone a website with GitHub Copilot](/blog/clone-website-with-github-copilot). For Claude Code or Windsurf, see [How to clone a website with Claude Code](/blog/clone-website-with-claude-code). For Windsurf or Replit Agent, see [Clone a website with Windsurf or Replit Agent](/blog/clone-website-with-windsurf-replit-agent). For multi-tool UI iteration tactics, see [Web app clone prompt: copy any UI with AI](/blog/clone-web-app-ui-with-ai). Prefer a structure teardown before filling blanks? See [How to reverse engineer a website with AI](/blog/reverse-engineer-website-with-ai). Converting a Lovable/Bolt/v0 preview into Next.js? See [Lovable.dev to Next.js: AI prompt workflow](/blog/lovable-to-nextjs-prompt). Pair the filled template with [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools) and browse the [Blog](/blog) for more guides.",
      ],
    },
    {
      heading: "Copy-paste: web app clone prompt template",
      paragraphs: [
        "Create a `clone-prompt.md` (or paste into chat) with these **exact headings** in order. Replace the guidance under each heading with specifics from your reference page. Models follow stable headings more reliably than free-form prose.",
        "**Goal** — One sentence: which screen you are rebuilding and why (example: rebuild the public pricing page as a static Next.js demo with mock data).",
        "**Pages / sections (in order)** — Numbered list from top to bottom: header/nav labels; hero (headline, subcopy, primary and secondary CTAs); each content band; footer columns that matter.",
        "**Layout** — Viewport target (for example desktop-first at 1280px), grid or max content width, visual hierarchy (what is primary vs secondary), and spacing rhythm (for example an 8px base).",
        "**Components** — Name each building block with props or fields, variants, repeated card/list item shapes, and form fields with validation hints and submit labels.",
        "**Design tokens** — Primary and accent hex values, surface colors, font families by role (display / body / mono), radius, borders, and shadow notes.",
        "**Interactions** — Only what you need (hover, modal, accordion, tabs). List non-goals next to them (no auth, no live API, no payments).",
        "**Tech stack** — Framework, language, styling, and package manager you want in the output.",
        "**Constraints** — Match section order and CTA labels from this brief; do not invent pricing, testimonials, ratings, or metrics; mock data only with named fixtures; use your own branding—do not ship third-party trademarks; end with three to five acceptance checkboxes you can verify.",
        "Empty sections invite hallucination. If a token or interaction is unknown, write “unknown — leave simple” instead of deleting the heading.",
      ],
      bullets: [
        "Goal first: one screen or one flow per clone pass",
        "Sections listed in scroll order beat vague “make it similar”",
        "Tokens and stack as short lines the model can copy into theme files",
        "Constraints and acceptance criteria stop endless refactors",
      ],
    },
    {
      heading: "Fill the template from a real page with LinkToPrompt",
      paragraphs: [
        "Open [/#tool](/#tool). Paste a **public http(s) URL** where the important copy appears in the initial HTML—marketing pages and docs usually extract better than heavy client-only shells.",
        "Choose **Rebuild this web app** when you need section order, CTAs, and component regions. Run **Copy the design** on the same URL when you need colors, type, and spacing cues. Set the target tool to the builder you will paste into (Cursor, v0, Lovable, Bolt, ChatGPT, Claude, or generic). Leave the optional full-page screenshot enabled if you plan to attach a visual reference.",
        "Generate, then **edit** the markdown before it becomes your template fill: fix product naming, delete mega-menu noise, and mark regions you will skip. Map Rebuild output into **Pages / sections**, **Layout**, **Components**, and **Interactions**. Map Design output into **Design tokens**. Write **Goal**, **Tech stack**, and **Constraints** yourself—the extractor cannot know your repo rules.",
        "Download the screenshot when it appears and keep it beside `clone-prompt.md`. LinkToPrompt generates the text prompt with OpenAI from public HTML; the screenshot is optional visual grounding and is not sent to OpenAI by LinkToPrompt. If capture fails, the **text prompt still works**—fill visual unknowns manually. Free capture options are compared in [Free full-page website screenshot from any URL](/blog/full-page-website-screenshot-free); why the pair matters is in [Screenshot to prompt for website rebuilds](/blog/screenshot-to-prompt-website-rebuild).",
      ],
      bullets: [
        "One public reference URL per first clone pass",
        "Rebuild for structure; Design for tokens; merge by hand into the template",
        "Human-authored goal, stack, and non-goals",
        "Screenshot optional; edited text is the source of truth for labels",
      ],
    },
    {
      heading: "Adapt the filled template per tool",
      paragraphs: [
        "**Cursor:** Prepend file boundaries (`app/page.tsx`, `components/…`, `lib/mock-data.ts`). Ask for a short plan, then implementation. @-mention `clone-prompt.md` and attach the screenshot when the chat accepts images. Prefer surgical follow-ups that cite template headings. Details: [clone a website with Cursor](/blog/clone-website-with-cursor).",
        "**v0:** Trim to the bands you want in one generation (hero + one grid). Keep **Design tokens** at the top. Treat v0 as a layout accelerator; export into your repo for responsive and a11y polish.",
        "**Lovable / Bolt:** Lead with product language from **Goal** and **Components** (screen name, fields, mock rows). Paste the full filled template, attach the screenshot when allowed, and disable auth/payments in **Constraints**. Paste steps: [website to Lovable, Bolt or v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "**ChatGPT / Claude:** Use the template as analysis or rewrite context first (“summarize IA,” “draft an original alternative layout”) before any code ask. Context-mode exports from LinkToPrompt pair well; see [Website to prompt for ChatGPT and Claude](/blog/website-to-prompt-chatgpt-claude).",
        "Across tools, keep **structure passes** separate from **visual passes**: match section order and CTA strings first, then spacing and color against the screenshot. Sharpen stop conditions with [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Copyright and trademarks: rebuild your own design",
      paragraphs: [
        "A clone prompt is a **learning and prototyping** aid. Copyright, trademark, and trade dress still apply to distinctive designs, logos, copy, and brand assets. Do not ship another company’s marks, word-for-word marketing, or a confusingly similar product UI as if it were yours.",
        "Practical rule: use the reference to practice layout and component decomposition, then **replace branding**—name, logo, colors, and voice—with your own before any public or client-facing release. Prefer inventing original section copy when the exercise is “build a similar information architecture,” not “reproduce this brand.”",
        "LinkToPrompt does not grant rights to the sites you fetch. It only reads public HTML (with SSRF protections), does not fully run JavaScript-heavy pages, and does not store URLs, prompts, or screenshots server-side. Respect the reference site’s terms when you decide what to rebuild.",
      ],
    },
    {
      heading: "Quick checklist before you hit generate in the builder",
      paragraphs: [
        "Confirm the template’s **Goal** names one screen. Confirm **Pages / sections** match the cleaned LinkToPrompt export in order. Confirm **Constraints** ban invented social proof. Confirm tech stack matches the repo you will open.",
        "If extraction looks thin, switch to a more static public URL or add manual notes—see [Turn a website into an AI prompt](/blog/turn-website-into-ai-prompt). Then paste the filled clone prompt—not a bare URL—into your AI tool. For Bolt/Lovable storefronts, see [Rebuild an online store with Bolt or Lovable](/blog/rebuild-online-store-bolt-lovable). For Copilot agent mode, see [Clone a website with GitHub Copilot](/blog/clone-website-with-github-copilot). For stop conditions, see [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
      bullets: [
        "Filled template saved as a file you can reuse and diff",
        "Screenshot saved next to it when available",
        "Acceptance checkboxes you can tick without subjective “looks nice”",
        "Own branding plan before any public ship",
      ],
    },
  ],
  faq: [
    {
      question: "What is a web app clone prompt?",
      answer:
        "It is a structured brief—goal, sections, layout, components, design tokens, interactions, stack, and constraints—that an AI coding tool can follow to rebuild a screen. A reusable template keeps those headings consistent across projects.",
    },
    {
      question: "How do I fill a clone prompt from a live website?",
      answer:
        "Paste a public URL into LinkToPrompt, use Rebuild (and optionally Design) mode, edit the export, then map sections and tokens into the template. Add your own goal, stack, and non-goals. Download the optional full-page screenshot for visual reference.",
    },
    {
      question: "Does the screenshot have to succeed?",
      answer:
        "No. LinkToPrompt generates the text prompt even when the screenshot is unavailable. Continue with the edited text and note visual gaps yourself.",
    },
    {
      question: "Can I use the same clone prompt in Cursor, v0, Lovable, and Bolt?",
      answer:
        "Yes. Keep the same filled template as the source of truth. Adapt the preamble: file paths for Cursor, trimmed bands for v0, product/screen language for Lovable and Bolt.",
    },
    {
      question: "Is it legal to clone another web app’s UI?",
      answer:
        "Public pages can inform learning and private prototypes, but copyright, trademark, and trade dress still apply. Rebuild with your own branding and do not pass off another company’s identity as yours unless you have permission.",
    },
  ],
};
