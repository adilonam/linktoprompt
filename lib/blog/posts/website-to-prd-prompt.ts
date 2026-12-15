import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "website-to-prd-prompt",
  title: "Website to PRD: Product Spec Prompt for AI Builders",
  description:
    "Website to PRD: turn any public web app URL into a product-spec prompt plus optional screenshot—stories, requirements, and acceptance criteria for AI builders.",
  publishedAt: "2026-12-15",
  keywords: [
    "website to PRD",
    "website to product spec",
    "PRD prompt",
    "product requirements prompt",
    "URL to PRD",
    "web app to product spec",
    "AI product spec",
    "LinkToPrompt",
    "full-page screenshot",
  ],
  readingTime: "12 min",
  sections: [
    {
      heading: "Short answer: website to PRD from a public URL",
      paragraphs: [
        "A **website to PRD** workflow turns a public web app or marketing URL into a **product-spec prompt**—problem statement, users, jobs-to-be-done, screen requirements, data fields, and acceptance criteria—before you ask an AI builder to write code. Paste the URL into [LinkToPrompt](https://www.linktoprompt.com/) (or [the homepage tool](/#tool)), generate an AI-ready text prompt plus an **optional full-page screenshot**, then reshape that export into a PRD the builder can execute. If capture fails, the **text prompt still works**.",
        "This is not the same as a pixel rebuild brief. Rebuild guides freeze labels and layout for UI cloning; a PRD freezes **product intent**—who it is for, what must work, and what is out of scope—so Cursor, Claude, Copilot, Lovable, Bolt, or v0 does not invent features from a pretty screenshot alone.",
        "Start with extraction basics in [How to turn a website into an AI prompt](/blog/turn-website-into-ai-prompt). Prefer a structure teardown before requirements? See [How to reverse engineer a website with AI](/blog/reverse-engineer-website-with-ai). When you are ready to code the UI, continue with [Web app clone: copy any UI with AI](/blog/clone-web-app-ui-with-ai), [How to clone a website with Cursor](/blog/clone-website-with-cursor), or [Website to Lovable, Bolt & v0 prompt](/blog/website-to-lovable-bolt-v0-prompt). Spec discipline after the PRD: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "When a PRD prompt beats a rebuild prompt",
      paragraphs: [
        "Use a **product-spec prompt** when the live page is a reference for *what the product does*, not a design you must match pixel-for-pixel. Typical cases: competitive teardown into your own roadmap, turning a competitor marketing site into backlog stories, or briefing an AI builder before you pick a stack.",
        "Stay with a rebuild or design export when fidelity of layout, CTAs, and visual hierarchy is the goal—those paths are covered in [landing page prompt for AI coding tools](/blog/rebuild-landing-page-prompt) and [copy website colors and fonts with AI](/blog/copy-website-design-system-ai).",
        "Honest product limits still apply: LinkToPrompt reads **public HTML** only, does not fully run JavaScript-heavy apps, and does not store URLs, prompts, or screenshots server-side. Prefer a public marketing, pricing, or docs URL where copy appears in the initial document.",
      ],
      bullets: [
        "PRD first: unclear scope, many stakeholders, or greenfield rebuild in your brand",
        "Rebuild first: one screen, match section order and labels closely",
        "Design first: tokens and visual roles without full product language",
        "Always edit the LinkToPrompt export before you call it a PRD",
      ],
    },
    {
      heading: "Step 1: Generate the page brief (+ optional screenshot)",
      paragraphs: [
        "Open [/#tool](/#tool). Paste one **public http(s) URL**. Choose **Rebuild** when you want regions, CTAs, and field-like labels; choose **Context** when you mainly need readable narrative for research. Set the target tool to the builder you will brief next (Cursor, Lovable, Bolt, v0, ChatGPT, Claude, or generic).",
        "Generate, then skim the markdown: fix product names, delete noisy footer/legal lines, and note missing regions that were client-rendered. Download the optional full-page screenshot when it appears—attach it later as visual grounding, not as a substitute for requirements. Screenshots are not sent to OpenAI by LinkToPrompt.",
        "For a product tour of fetch → extract → generate, see [How it works](/how-it-works). For free capture alternatives, see [Free full-page website screenshot from any URL](/blog/full-page-website-screenshot-free).",
      ],
      bullets: [
        "One URL / one primary screen per first PRD pass",
        "Edited markdown is the source of truth; the live site can change tomorrow",
        "Screenshot optional; text prompt is required for the PRD skeleton",
      ],
    },
    {
      heading: "Step 2: Reshape the export into a PRD skeleton",
      paragraphs: [
        "Keep the LinkToPrompt sections as **evidence**, then rewrite the top of the document as a product spec. A reliable skeleton looks like this:",
      ],
      bullets: [
        "Problem: one paragraph on the user pain the page implies",
        "Users & jobs: who lands here and what they try to finish",
        "In scope / out of scope: screens, auth, payments, admin—be explicit",
        "Functional requirements: numbered behaviors inferred from CTAs, forms, and nav",
        "Content & data: fields, lists, empty states, mock fixtures only",
        "Non-functional: stack, accessibility, responsive breakpoints you care about",
        "Acceptance criteria: checklist strings tied to the prompt (no invented metrics)",
        "Reference: cleaned LinkToPrompt markdown + optional screenshot attach note",
      ],
    },
    {
      heading: "Step 3: Write requirements AI builders can execute",
      paragraphs: [
        "Translate visible UI into **testable requirements**, not vibes. “Primary CTA starts trial” becomes “Primary button label matches the reference string; click opens `/signup` stub with mock success.” Forms become field lists: name, type, required, validation hint.",
        "Forbid invented social proof: if the reference shows testimonials or stats you will not ship, mark them as **placeholders to replace** or **omit in v1**. Never ask the model to invent ratings, user counts, or awards.",
        "Name file or route boundaries when the destination is a coding agent: `app/page.tsx`, `components/hero.tsx`, `lib/mock-data.ts`. Builder-first tools (Lovable, Bolt, v0) prefer product language and screen names over file paths—see [Website to Lovable, Bolt & v0 prompt](/blog/website-to-lovable-bolt-v0-prompt).",
        "For IDE agents, save the PRD as `docs/prd-reference.md` and @-mention it in [Cursor](/blog/clone-website-with-cursor) or [GitHub Copilot agent mode](/blog/clone-website-with-github-copilot). Exporting a finished builder preview into App Router later? See [Lovable.dev to Next.js: AI prompt workflow](/blog/lovable-to-nextjs-prompt).",
      ],
    },
    {
      heading: "Example PRD prompt block (fill from your export)",
      paragraphs: [
        "After cleanup, prepend a short block like the following, then paste the LinkToPrompt body under a `## Reference page extraction` heading:",
      ],
      bullets: [
        "Goal: rebuild this single public screen as our product demo with mock data",
        "Users: first-time visitor evaluating the offer; job = understand value and take the primary CTA",
        "Out of scope: auth, billing, live APIs, admin, multi-page nav beyond listed links",
        "Stack: Next.js App Router, TypeScript, Tailwind (or your builder default)",
        "Acceptance: H1 and primary CTA match the reference strings; section order matches; no invented stats",
        "Visual: use the optional screenshot for spacing/weight only when attached",
      ],
    },
    {
      heading: "Review checklist before you hand off to an AI builder",
      paragraphs: [
        "Confirm every acceptance line maps to something in the cleaned extraction or your own product voice—not to guessed competitor metrics. Confirm non-goals appear twice: once in the PRD header and once in the first chat message to the builder.",
        "If the page is mainly a conversion landing, merge conversion structure from [Landing page prompt for AI coding tools](/blog/rebuild-landing-page-prompt). If you still need a fill-in clone skeleton after the PRD, use [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template).",
        "Stop conditions belong in the same file: what “done” means, what not to refactor, and which tests or manual checks to run. Expand that layer with [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Related workflows",
      paragraphs: [
        "Extraction overview: [How to turn a website into an AI prompt](/blog/turn-website-into-ai-prompt). Structure teardown: [Reverse engineer a website with AI](/blog/reverse-engineer-website-with-ai). UI clone paths: [Web app clone](/blog/clone-web-app-ui-with-ai), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf or Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini](/blog/clone-website-with-gemini).",
        "Builders: [Lovable, Bolt & v0](/blog/website-to-lovable-bolt-v0-prompt), [Lovable to Next.js](/blog/lovable-to-nextjs-prompt). Chat context: [ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Free captures: [Full-page website screenshot](/blog/full-page-website-screenshot-free). Browse the [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "What does “website to PRD” mean?",
      answer:
        "It means turning a public website or web app URL into a product requirements-style prompt—users, scope, requirements, and acceptance criteria—so an AI builder can implement your product rather than guessing from a bare URL or screenshot alone.",
    },
    {
      question: "How is a PRD prompt different from a rebuild prompt?",
      answer:
        "A rebuild prompt emphasizes layout regions, labels, and visual hierarchy for cloning a screen. A PRD prompt emphasizes product intent, scope, and testable requirements. You often start from the same LinkToPrompt export and rewrite the top of the document.",
    },
    {
      question: "Does LinkToPrompt output a finished PRD automatically?",
      answer:
        "No. It generates an AI-ready page brief from public HTML plus an optional full-page screenshot. You reshape that brief into PRD sections and acceptance criteria before handing it to a builder.",
    },
    {
      question: "Do I need the screenshot for a website-to-PRD workflow?",
      answer:
        "No. The text prompt is enough to draft requirements. Attach the optional screenshot when you want visual grounding for spacing and hierarchy. If capture fails, continue with the text prompt.",
    },
    {
      question: "Which LinkToPrompt mode should I use for a PRD?",
      answer:
        "Use Rebuild when CTAs, forms, and section structure matter for requirements. Use Context when you mainly need readable page narrative for research. Many teams run Rebuild once, then edit the export into PRD headings.",
    },
    {
      question: "Can I use this for authenticated product dashboards?",
      answer:
        "LinkToPrompt only fetches public HTML. For login-only apps, use a public marketing or docs URL, or paste the missing regions into the PRD yourself.",
    },
    {
      question: "Will the AI invent metrics or testimonials in the PRD?",
      answer:
        "It might unless you forbid it. State that stats, awards, and quotes must come from the cleaned reference or your own approved copy—and delete anything invented during review.",
    },
  ],
};
