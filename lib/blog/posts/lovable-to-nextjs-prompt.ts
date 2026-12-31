import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "lovable-to-nextjs-prompt",
  title: "Lovable.dev to Next.js Conversion Prompt",
  description:
    "Lovable.dev to Next.js conversion prompt from a public preview URL: AI-ready Markdown + optional full-page screenshot, then App Router scaffold in Cursor.",
  publishedAt: "2026-12-12",
  updatedAt: "2026-12-31",
  keywords: [
    "lovable to next.js",
    "lovable to next.js conversion prompt",
    "lovable.dev to next.js conversion prompt",
    "convert lovable app to next.js",
    "lovable to Next.js prompt",
    "Bolt to Next.js",
    "v0 to Next.js",
    "Next.js App Router",
    "URL to prompt",
    "LinkToPrompt",
  ],
  readingTime: "12 min",
  sections: [
    {
      heading:
        "TL;DR: what is a Lovable.dev to Next.js conversion prompt?",
      paragraphs: [
        "**TL;DR —** A **Lovable.dev to Next.js conversion prompt** (same idea for a **Lovable to Next.js conversion prompt**) starts by pasting the **deployed public preview URL** into [LinkToPrompt](https://www.linktoprompt.com/en) (or [/#tool](/#tool)). You get AI-ready Markdown that describes the visible page, plus an **optional full-page screenshot**. Paste that brief into Cursor, Claude Code, or another agent and ask for a **Next.js App Router** + Tailwind scaffold. Free, no login. If the screenshot is unavailable, the **text prompt still works**.",
        "This is not an exporter of Lovable/Bolt/v0 source. LinkToPrompt reads **public HTML**, builds a structured brief, and leaves code generation to your agent. Bolt-first sibling: [Bolt.new to Next.js](/blog/bolt-to-nextjs-prompt). Any-URL App Router rebuild: [HTML to Next.js conversion prompt](/blog/url-to-nextjs-prompt).",
        "Going the other direction—feeding a competitor or marketing URL into Lovable/Bolt/v0—is covered in [Website to Lovable, Bolt, or v0 prompt](/blog/website-to-lovable-bolt-v0-prompt). For Cursor file habits, see [Cursor clone prompt](/blog/clone-website-with-cursor). Prefer Gemini chat or AI Studio instead of an IDE agent? See [Clone a website with Gemini](/blog/clone-website-with-gemini). Spec discipline after the export: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools). Modernizing your own live site first? See [Redesign your website with AI](/blog/redesign-website-with-ai-prompt). For a reusable skeleton, see [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template).",
      ],
    },
    {
      heading: "When does this Lovable → Next.js workflow help?",
      paragraphs: [
        "Teams often prototype in Lovable, Bolt, or v0, then want a **repo they own**: App Router routes, shared components, CI, and deploy control on Vercel or elsewhere. Export buttons and “download code” options vary by builder and plan; a frozen **page-shaped prompt** still helps even when you already have some generated files.",
        "Use this path when you care about **matching the live preview**—section order, labels, CTAs, and layout cues—inside a fresh or existing Next.js codebase. Skip it if you only need a one-off demo that stays inside the builder.",
      ],
      bullets: [
        "You have a public Lovable/Bolt/v0 preview URL",
        "You want Next.js App Router + Tailwind as the target stack",
        "You will edit the prompt before asking an agent to write files",
        "You accept that backends, auth, and hidden JS logic are out of scope",
      ],
    },
    {
      heading: "How do you go from a Lovable preview URL to a Next.js scaffold?",
      paragraphs: [
        "**1. Publish or open the preview.** Use a public http(s) URL where the important copy appears without login. Private workspaces and localhost are out of scope for LinkToPrompt.",
        "**2. Generate the prompt.** Open [/#tool](/#tool), paste the URL, choose **Rebuild this web app**, set the target tool to **Cursor** (or **generic**), and keep the optional screenshot enabled if you plan to attach an image. Generate, then skim the markdown for missing hero copy, wrong nav labels, or noisy footers.",
        "**3. Edit for Next.js.** Prepend a short stack block: “Next.js App Router, TypeScript, Tailwind CSS. Create `app/page.tsx` and focused components under `components/`. Use mock data only; no auth; no live APIs.” Keep component names functional (`Hero`, `PricingCard`) and list non-goals explicitly.",
        "**4. Scaffold in your agent.** In Cursor or Claude Code, create or open an empty Next.js App Router repo. Paste the cleaned prompt (and attach the screenshot when the tool accepts images). Ask for a plan first: routes, components, and mock fixtures—then implementation.",
        "**5. Iterate with diffs.** Compare nav labels and CTA verbs to the prompt. Reply with checklist mismatches (“Feature grid is three cards, not four”) instead of “make it closer.” Structure first; visual polish second against the screenshot.",
      ],
      bullets: [
        "One screen or landing per first pass",
        "Edited markdown in-repo (for example `reference/lovable-preview.md`)",
        "Screenshot optional; text prompt is required",
        "Acceptance criteria before polish passes",
      ],
    },
    {
      heading: "Example prompt structure (after LinkToPrompt)",
      paragraphs: [
        "After you generate and trim the export, aim for a brief your agent can @-mention as a single file. A practical shape:",
      ],
      bullets: [
        "Goal: Rebuild this public preview as Next.js App Router + Tailwind; mock data only",
        "Stack: TypeScript, app/ directory, server components by default, client only where needed",
        "Non-goals: auth, payments, real APIs, CMS, pixel-perfect animation",
        "Reference: paste the LinkToPrompt rebuild sections (nav, hero, bands, CTAs, footer)",
        "Tokens: primary/secondary colors and font families if present; otherwise note unknowns",
        "Acceptance: section order matches; H1 and primary CTA strings match; no invented stats",
      ],
    },
    {
      heading: "Keeping components and Tailwind sane",
      paragraphs: [
        "Ask the agent to **map regions to components** before dumping a single huge `page.tsx`. Header, hero, feature grid, pricing, FAQ, and footer each deserve a file. Shared buttons and cards belong in `components/ui` or similar.",
        "Prefer **utility Tailwind** that mirrors spacing cues from the prompt and screenshot over inventing a second design system. If you need tokens extracted more carefully, run Design mode on the same URL and paste only the color/type block—see [Copy a website’s design system with AI](/blog/copy-website-design-system-ai).",
        "When the builder used generic card layouts, name props from the reference strings (`title`, `description`, `ctaLabel`) so Tailwind classes stay attached to real content, not placeholder Latin you later forget to replace.",
      ],
    },
    {
      heading: "Honest limits",
      paragraphs: [
        "LinkToPrompt describes the **visible public page**. It does **not** export Lovable/Bolt/v0 project source, server actions, database schemas, or proprietary builder config. It does **not** fully run JavaScript-heavy shells; SPAs may extract thinly—prefer a marketing or docs URL, or add missing regions by hand.",
        "The optional full-page screenshot is visual grounding only. Screenshots are **not** sent to OpenAI by LinkToPrompt; OpenAI processes extracted HTML content for the text prompt. LinkToPrompt does not store URLs, prompts, or screenshots server-side.",
        "Copyright, trademarks, and trade dress still apply. Rebuild with your own product identity unless you have rights to the reference UI and copy.",
      ],
    },
    {
      heading: "Related workflows",
      paragraphs: [
        "Start the conversion from [the homepage tool](/#tool). Bolt-first migration: [Bolt.new to Next.js](/blog/bolt-to-nextjs-prompt). For builder-first paste steps, see [Lovable, Bolt & v0 prompt from any website](/blog/website-to-lovable-bolt-v0-prompt). For multi-tool UI cloning, see [Web app clone prompt: copy any UI with AI](/blog/clone-web-app-ui-with-ai).",
        "Agent paths: [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code). Spec discipline: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools). Structure teardown: [How to reverse engineer a website with AI](/blog/reverse-engineer-website-with-ai). Browse the [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question:
        "What is a Lovable.dev to Next.js conversion prompt?",
      answer:
        "It is an AI-ready Markdown brief of a public Lovable (or Bolt/v0) preview page—generated by pasting the live URL into LinkToPrompt—plus an optional full-page screenshot. You paste that brief into Cursor or another agent and ask it to scaffold Next.js App Router + Tailwind. It is not a download of the builder’s private source.",
    },
    {
      question: "How do I get a Lovable to Next.js conversion prompt?",
      answer:
        "Publish or open the public preview URL, paste it into LinkToPrompt with Rebuild mode, download or copy the Markdown, prepend a Next.js App Router + TypeScript + Tailwind stack line, then paste into Cursor (or Claude Code) and ask for a plan before files.",
    },
    {
      question: "Can LinkToPrompt export my Lovable or Bolt source code?",
      answer:
        "No. It fetches public HTML and generates an AI-ready text prompt (plus an optional full-page screenshot). Your coding agent uses that brief to scaffold Next.js—it does not receive the builder’s private project files.",
    },
    {
      question: "Does the screenshot have to succeed to convert to Next.js?",
      answer:
        "No. The text prompt is generated on its own. Attach the full-page screenshot when available for spacing and visual weight; if capture fails, continue with the markdown and note visual gaps yourself.",
    },
    {
      question: "Which LinkToPrompt mode should I use?",
      answer:
        "Use Rebuild for section structure, CTAs, and component regions aimed at Next.js. Use Design when you mainly need colors, type, and spacing. Many conversions run Rebuild first, then paste a short Design excerpt for tokens.",
    },
    {
      question: "Will this recreate auth, databases, or API routes from Lovable?",
      answer:
        "No. The prompt describes what is visible on the public page. List non-goals (no auth, mock data only) so the agent does not invent a half backend. Wire real data in a later pass.",
    },
    {
      question: "Does this work for Bolt.new and v0 previews too?",
      answer:
        "Yes. Any public preview URL can be pasted the same way. Set your target stack to Next.js App Router in the edited prompt regardless of which builder hosted the preview.",
    },
  ],
};
