import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "bolt-to-nextjs-prompt",
  title: "Bolt.new to Next.js Conversion Prompt",
  description:
    "Bolt.new to Next.js conversion prompt: paste a public Bolt preview URL into LinkToPrompt for AI Markdown + optional screenshot, then scaffold App Router.",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  keywords: [
    "bolt to next.js",
    "bolt.new to next.js",
    "bolt.new to next.js conversion prompt",
    "convert bolt app to next.js",
    "bolt to Next.js prompt",
    "Lovable to Next.js",
    "v0 to Next.js",
    "Next.js App Router",
    "URL to prompt",
    "LinkToPrompt",
    "full-page screenshot",
  ],
  readingTime: "11 min",
  sections: [
    {
      heading:
        "TL;DR: what is a Bolt.new to Next.js conversion prompt?",
      paragraphs: [
        "**TL;DR —** A **Bolt.new to Next.js conversion prompt** starts by pasting your **public Bolt preview URL** into [LinkToPrompt](https://www.linktoprompt.com/en) (or [/#tool](/#tool)). You get an AI-ready Markdown brief of the visible page plus an **optional full-page screenshot**. Edit in a Next.js App Router stack line, then paste into Cursor, Claude Code, or Copilot to scaffold `app/layout.tsx` / `app/page.tsx`. Free, no login. If capture fails, the **text prompt still works**.",
        "This is **not** a Bolt source exporter. LinkToPrompt reads **public HTML**, builds the brief with OpenAI, and leaves code generation to your agent. Lovable-first sibling: [Lovable.dev to Next.js](/blog/lovable-to-nextjs-prompt). Any-URL App Router rebuild (not a builder migration): [HTML to Next.js conversion prompt](/blog/url-to-nextjs-prompt). Bolt paste-inside-builder path: [Clone a website with Bolt.new](/blog/clone-website-with-bolt).",
      ],
    },
    {
      heading:
        "When should you migrate a Bolt.new preview into Next.js App Router?",
      paragraphs: [
        "Bolt is great for fast UI prototypes. Teams often want a **repo they own** next: App Router routes, shared components, CI, and deploy control on Vercel or elsewhere. Export buttons and “download code” options vary by builder and plan; a frozen **page-shaped prompt** still helps even when you already have some generated files.",
        "Use this path when you care about **matching the live Bolt preview**—section order, labels, CTAs, and layout cues—inside a fresh or existing Next.js codebase. Skip it if the demo should stay inside Bolt only.",
      ],
      bullets: [
        "You have a public Bolt.new (or similar builder) preview URL",
        "You want Next.js App Router + TypeScript + Tailwind as the target stack",
        "You will edit the prompt before asking an agent to write files",
        "You accept that backends, auth, and hidden JS logic are out of scope",
      ],
    },
    {
      heading:
        "How do you turn a Bolt.new URL into a Next.js conversion prompt?",
      paragraphs: [
        "**1. Publish or open the preview.** Use a public http(s) URL where important copy appears without login. Private workspaces and localhost are out of scope for LinkToPrompt.",
        "**2. Generate in LinkToPrompt.** Open [/#tool](/#tool), paste the Bolt preview URL, choose **Rebuild this web app**, set the target tool to **Cursor** (or **generic**), and keep the optional screenshot enabled if you plan to attach an image. Generate, then skim for missing hero copy, wrong nav labels, or noisy footers.",
        "**3. Edit for Next.js App Router.** Prepend a short stack block naming `app/layout.tsx`, `app/page.tsx`, Server Components by default, Client Components only for interactivity, Metadata API, TypeScript, and Tailwind. List **non-goals**: no auth, mock data only, no invented stats or testimonials.",
        "**4. Scaffold in your agent.** In Cursor, Claude Code, or GitHub Copilot agent mode, open an empty (or existing) App Router repo. Paste the cleaned prompt and attach the screenshot when the tool accepts images. Ask for a plan first—routes, components, mock fixtures—then implementation.",
        "**5. Iterate with checklist diffs.** Compare nav labels and CTA verbs to the prompt. Reply with mismatches (“Feature grid is three cards, not four”) instead of “make it closer.” Structure first; visual polish second against the screenshot.",
      ],
      bullets: [
        "One Bolt screen or landing per first App Router pass",
        "Edited markdown in-repo (for example `reference/bolt-preview.md`)",
        "Screenshot optional; text prompt is required",
        "Acceptance criteria before polish passes",
      ],
    },
    {
      heading:
        "What does a copyable Bolt.new → Next.js prompt template look like?",
      paragraphs: [
        "After you generate and trim the LinkToPrompt export, paste a header like this above the rebuild sections, then @-mention the file in your agent:",
      ],
      bullets: [
        "Goal: Rebuild this public Bolt preview as Next.js App Router + Tailwind; mock data only",
        "Stack: TypeScript; `app/layout.tsx` (fonts, global CSS, chrome); `app/page.tsx` for this screen; Server Components by default; `'use client'` only for menus/forms/dialogs; Metadata API for title/description from this brief",
        "Non-goals: auth, payments, real APIs, CMS, pixel-perfect animation, invented testimonials or metrics",
        "Reference: paste the LinkToPrompt Rebuild bands (nav, hero, sections, CTAs, footer) under `## Reference spec`",
        "Tokens: primary/secondary color roles and font families if present; otherwise note unknowns",
        "Acceptance: section order matches; H1 and primary CTA strings match; no invented stats",
      ],
    },
    {
      heading:
        "How is Bolt → Next.js different from Lovable → Next.js or HTML → Next.js?",
      paragraphs: [
        "The LinkToPrompt export is the same kind of frozen brief. The difference is **which URL you start from** and how you frame the migration. Process facts only—no rankings.",
      ],
      table: {
        headers: [
          "Guide",
          "Typical source URL",
          "Primary ask",
          "Related post",
        ],
        rows: [
          [
            "Bolt.new → Next.js",
            "Public Bolt preview / deploy URL",
            "Migrate builder preview into App Router repo you own",
            "This guide",
          ],
          [
            "Lovable.dev → Next.js",
            "Public Lovable preview URL",
            "Same migration pattern; Lovable-first wording",
            "Lovable.dev to Next.js",
          ],
          [
            "HTML → Next.js (any URL)",
            "Any public marketing/docs URL",
            "App Router rebuild brief from public HTML (not builder-specific)",
            "HTML to Next.js conversion prompt",
          ],
          [
            "Clone inside Bolt",
            "Competitor or reference site URL",
            "Stay in Bolt.new and rebuild sections there",
            "Clone a website with Bolt.new",
          ],
        ],
      },
    },
    {
      heading: "What are the honest limits of this conversion workflow?",
      paragraphs: [
        "LinkToPrompt describes the **visible public page**. It does **not** export Bolt project source, server actions, database schemas, or proprietary builder config. It does **not** fully run JavaScript-heavy shells; SPAs may extract thinly—prefer a marketing or docs URL, or add missing regions by hand.",
        "The optional full-page screenshot is visual grounding only. Screenshots are **not** sent to OpenAI by LinkToPrompt; OpenAI processes extracted HTML content for the text prompt. LinkToPrompt does not store URLs, prompts, or screenshots server-side.",
        "Copyright, trademarks, and trade dress still apply. Rebuild with your own product identity unless you have rights to the reference UI and copy.",
      ],
    },
    {
      heading: "Which related workflows pair with a Bolt to Next.js prompt?",
      paragraphs: [
        "Start at [LinkToPrompt](https://www.linktoprompt.com/en) or [/#tool](/#tool). Lovable sibling: [Lovable.dev to Next.js](/blog/lovable-to-nextjs-prompt). Any-URL App Router: [HTML to Next.js](/blog/url-to-nextjs-prompt). Stay in Bolt: [Clone with Bolt.new](/blog/clone-website-with-bolt). Cursor habits: [Clone with Cursor](/blog/clone-website-with-cursor). Spec stop conditions: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools). More on the [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "What is a Bolt.new to Next.js conversion prompt?",
      answer:
        "It is an AI-ready Markdown brief of a public Bolt preview page—generated by pasting the live URL into LinkToPrompt—plus an optional full-page screenshot. You paste that brief into Cursor or another agent and ask it to scaffold Next.js App Router + Tailwind. It is not a download of Bolt’s private source.",
    },
    {
      question: "How do I get a Bolt to Next.js conversion prompt?",
      answer:
        "Publish or open the public Bolt preview URL, paste it into LinkToPrompt with Rebuild mode, copy the Markdown, prepend a Next.js App Router + TypeScript + Tailwind stack line (layout.tsx, page.tsx, Server vs Client, Metadata API), then paste into Cursor, Claude Code, or Copilot and ask for a plan before files.",
    },
    {
      question: "Can LinkToPrompt export my Bolt.new source code?",
      answer:
        "No. It fetches public HTML and generates an AI-ready text prompt (plus an optional full-page screenshot). Your coding agent uses that brief to scaffold Next.js—it does not receive the builder’s private project files.",
    },
    {
      question: "Does the screenshot have to succeed to convert Bolt to Next.js?",
      answer:
        "No. The text prompt is generated on its own. Attach the full-page screenshot when available for spacing and visual weight; if capture fails, continue with the markdown and note visual gaps yourself.",
    },
    {
      question: "How is this different from the Lovable to Next.js or HTML to Next.js guides?",
      answer:
        "This guide starts from a Bolt.new preview URL and targets App Router migration. The Lovable guide is Lovable-first with the same idea. The HTML to Next.js guide is for any public website URL when you are not migrating a specific builder preview.",
    },
    {
      question: "Will this recreate auth, databases, or API routes from Bolt?",
      answer:
        "No. The prompt describes what is visible on the public page. List non-goals (no auth, mock data only) so the agent does not invent a half backend. Wire real data in a later pass.",
    },
    {
      question: "Does this work for Lovable and v0 previews too?",
      answer:
        "Yes. Any public preview URL can be pasted the same way. Prefer the Lovable-specific guide when your wording and keywords are Lovable-first; use this guide when Bolt.new is the source.",
    },
  ],
};
