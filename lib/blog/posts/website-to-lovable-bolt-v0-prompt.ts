import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "website-to-lovable-bolt-v0-prompt",
  title: "Website to Lovable, Bolt.new, or v0 Prompt (+ Screenshot)",
  description:
    "Turn any public website URL into a Lovable, Bolt.new, or v0 prompt plus an optional full-page screenshot—AI-ready markdown for app shells, landings, and shop pages.",
  publishedAt: "2026-12-04",
  updatedAt: "2026-12-21",
  keywords: [
    "website to Lovable",
    "website to Bolt",
    "website to v0",
    "Lovable prompt",
    "Bolt prompt",
    "v0 prompt",
    "bolt.new lovable ai",
    "bolt.new lovable ai shop builder prompt",
    "lovable.dev to next.js conversion prompt",
    "AI app builder",
    "URL to prompt",
    "website to prompt",
    "LinkToPrompt",
  ],
  readingTime: "11 min",
  sections: [
    {
      heading: "Short answer: website URL → Lovable / Bolt.new / v0 prompt + screenshot",
      paragraphs: [
        "A **website to Lovable**, **Bolt.new**, or **v0** prompt starts the same way: paste a public URL into [LinkToPrompt](https://www.linktoprompt.com/) (or [the homepage tool](/#tool)), choose **Rebuild** (or **Design**), set the target tool, and copy the AI-ready markdown plus an **optional full-page screenshot**. Use it for landings, app shells, dashboards, or shop pages—not only storefronts. A one-line “clone this SaaS landing page” ask leaves builders guessing labels and section order; a frozen **website-to-prompt** brief locks what the public HTML actually shows.",
        "Keep the optional full-page screenshot on and download it to attach beside the text when the builder accepts images—or capture with browser tools as in [screenshot my website free](/blog/full-page-website-screenshot-free). If the image is unavailable, the text prompt still works.",
        "Tool-specific deep dives that share this export: [Clone a website with Bolt.new](/blog/clone-website-with-bolt) for a Bolt-only paste-and-iterate path; [Clone a website with Lovable](/blog/clone-website-with-lovable) for lovable.dev chat + Knowledge tips; [Clone a website with v0](/blog/clone-website-with-v0) for Tailwind/shadcn iteration; [Lovable.dev to Next.js: AI prompt workflow](/blog/lovable-to-nextjs-prompt) when a builder preview must become App Router.",
        "This guide is a paste-and-iterate path across those three builders. Need a **product-spec / PRD** brief before UI generation? See [Website to PRD: product spec prompt for AI builders](/blog/website-to-prd-prompt). Rebuilding a **shop / storefront** page specifically? See [Rebuild an online store with Bolt or Lovable](/blog/rebuild-online-store-bolt-lovable). One component band (navbar, hero, pricing)? See [Copy a UI section from any website with AI](/blog/copy-ui-section-from-website-ai). For a reusable **web app clone prompt** skeleton, see [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template). Modernizing your own site (not cloning a competitor)? See [Redesign your website with AI](/blog/redesign-website-with-ai-prompt). For Cursor, see [How to clone a website with Cursor](/blog/clone-website-with-cursor). For Claude Code, see [How to clone a website with Claude Code](/blog/clone-website-with-claude-code). For Windsurf or Replit Agent, see [Clone a website with Windsurf or Replit Agent](/blog/clone-website-with-windsurf-replit-agent). For a broader multi-tool UI playbook, see [Clone a web app UI with AI](/blog/clone-web-app-ui-with-ai). More guides live on the [Blog](/blog).",
      ],
    },
    {
      heading: "Step 1: Generate the prompt (and optional screenshot)",
      paragraphs: [
        "Open [/#tool](/#tool). Paste a **public http(s) URL** where the important copy and layout appear in the initial HTML—marketing pages and docs usually work better than heavily client-rendered shells.",
        "Choose mode **Rebuild this web app** when you want structure, regions, and CTAs. Choose **Copy the design** when you mainly need colors, type, and spacing cues. Set the target tool to **Lovable**, **Bolt**, or **v0** so the framing text matches that builder. Leave the optional screenshot enabled if you plan to attach a visual reference.",
        "Generate, then skim the markdown: fix product names, delete noisy footer/legal noise, and add one stack line if needed (“React + Tailwind,” “keep layout desktop-first”). Download the screenshot when it appears. If the image fails, the **text prompt still works**—generation does not depend on the screenshot.",
      ],
      bullets: [
        "One public reference URL per first pass",
        "Target tool set to Lovable, Bolt, or v0 before generate",
        "Edit the markdown before you paste into a builder",
        "Screenshot optional; text prompt is the core deliverable",
      ],
    },
    {
      heading: "Step 2: What to paste into Lovable",
      paragraphs: [
        "In Lovable’s chat, paste the **edited LinkToPrompt export** as the first message. Lead with a one-line goal: “Rebuild this single screen as a demo with mock data; no auth.” Then paste the full markdown block.",
        "If Lovable accepts images in your session, attach the downloaded full-page screenshot in the **same** turn. Tell it: use the text for exact strings and section order; use the image for spacing and visual weight; do not invent pricing, testimonials, or metrics that are not in the prompt.",
        "Scope the first ask tightly: one landing page or one app screen. Ask Lovable to list the sections it will build before writing code, then confirm. Follow up with diffs (“Hero H1 must match the prompt string,” “Feature grid is three cards, not four”) instead of “make it closer.”",
      ],
    },
    {
      heading: "Step 3: What to paste into Bolt",
      paragraphs: [
        "Bolt works well when the prompt reads like a **product brief**: screen name, user goal, fields, and primary actions. Keep the LinkToPrompt rebuild body, then prepend two short lines: the stack you want and explicit non-goals (no payments, no live APIs, mock rows only).",
        "Paste the cleaned prompt into Bolt’s builder chat. Attach the screenshot when the UI allows images; otherwise copy two visual notes from the capture into bullets (content width feel, card density, hero crop).",
        "After the first generation, compare nav labels and CTA verbs to the prompt. Reply with a checklist of mismatches rather than a full rewrite. For design-token polish, generate a short Design-mode excerpt from the same URL and paste only the token section—see [Copy a website’s design system with AI](/blog/copy-website-design-system-ai).",
      ],
    },
    {
      heading: "Step 4: What to paste into v0",
      paragraphs: [
        "v0 tends to shine on **component-sized** prompts. Trim the LinkToPrompt export to the bands you care about first—hero, feature grid, pricing strip—rather than dumping a long multi-page dump into one message.",
        "Put design tokens near the top (primary color hex if present, font family, border radius). Paste into v0, attach the screenshot if available, and ask for a single React page or component group that matches the section order in the text.",
        "Treat v0 as a layout accelerator: export the code into your repo, then fix responsive gaps and accessibility locally. Iterate with local preview screenshots plus the original prompt—not by asking v0 to “open” the live competitor URL mid-thread.",
      ],
    },
    {
      heading: "Example prompt structure that builders follow",
      paragraphs: [
        "Before you paste into Lovable, Bolt, or v0, shape the LinkToPrompt export into a short brief the builder can execute. A reliable skeleton looks like this:",
      ],
      bullets: [
        "Goal: one sentence (“Rebuild this single marketing screen as a demo with mock data”)",
        "Stack: React + Tailwind (or whatever the builder defaults to), no auth, no live APIs",
        "Non-goals: payments, admin, multi-page nav beyond what the prompt lists",
        "Reference: the cleaned LinkToPrompt markdown (sections, CTAs, labels)",
        "Visual: attach the optional full-page screenshot when the UI accepts images",
        "Acceptance: H1 matches, CTA verbs match, section order matches, no invented stats",
      ],
    },
    {
      heading: "Tips for iterating without losing the reference",
      paragraphs: [
        "Keep the cleaned markdown in a file (`reference.md`) so every follow-up quotes the same source of truth. When the builder drifts, paste only the mismatched section—not the whole document again—and cite acceptance criteria: “Primary CTA label matches the prompt,” “Sidebar has five items listed in the rebuild section.”",
        "Separate **structure** passes from **visual** passes. First match headings, CTAs, and card counts; then adjust spacing and color against the screenshot. Mixing both in every message invites the model to rewrite working layout.",
        "Honest limits: LinkToPrompt reads public HTML and does not fully run JavaScript-heavy apps; it does not store your URLs, prompts, or screenshots server-side; OpenAI processes extracted content for the text prompt, and screenshots are not sent to OpenAI by LinkToPrompt. For a general engineering checklist after the paste, use [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
      bullets: [
        "One screen per generation when possible",
        "Structure first, polish second",
        "Checklist replies beat vague “make it better”",
        "Verify facts from the prompt before shipping copy",
      ],
    },
    {
      heading: "Related workflows",
      paragraphs: [
        "Dedicated builder paths: [Clone a website with Bolt.new](/blog/clone-website-with-bolt), [Clone a website with Lovable](/blog/clone-website-with-lovable), [Clone a website with v0](/blog/clone-website-with-v0). Building a storefront or product grid? See [Rebuild an online store with Bolt or Lovable](/blog/rebuild-online-store-bolt-lovable). Building in a local agent instead? See [How to clone a website with Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf or Replit Agent](/blog/clone-website-with-windsurf-replit-agent), or [Gemini / Google AI Studio](/blog/clone-website-with-gemini). Exporting a Lovable/Bolt/v0 app into Next.js App Router? See [Lovable.dev to Next.js: AI prompt workflow](/blog/lovable-to-nextjs-prompt).",
        "Need a reusable skeleton first? See [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template). Prefer a teardown before paste? See [How to reverse engineer a website with AI](/blog/reverse-engineer-website-with-ai). Spec checklist: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools). Free captures: [Full-page website screenshot](/blog/full-page-website-screenshot-free). Browse the [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Can LinkToPrompt generate a Bolt.new or Lovable AI builder prompt from a website?",
      answer:
        "Yes. Paste a public URL, set the target tool to Lovable, Bolt, or v0, and copy the AI-ready markdown (plus an optional full-page screenshot). The same cleaned text pastes into any of the three builders.",
    },
    {
      question: "Is this a Bolt.new / Lovable AI shop builder prompt?",
      answer:
        "It can be. Use Rebuild mode on a public shop, collection, or product URL, then paste into Bolt or Lovable with mock products and no live checkout. For a shop-focused checklist, see the online-store guide linked in this article.",
    },
    {
      question: "Do I need the screenshot for Lovable, Bolt, or v0?",
      answer:
        "No. The text prompt is generated on its own. The full-page screenshot is optional visual grounding. If the screenshot is unavailable, continue with the text prompt and note any visual unknowns yourself.",
    },
    {
      question: "How do I turn a Lovable.dev app into a Next.js conversion prompt?",
      answer:
        "Generate a Rebuild prompt from the public Lovable preview URL, then follow the Lovable.dev to Next.js guide: paste that brief into Cursor or another agent and ask for an App Router scaffold.",
    },
    {
      question: "Should I use Rebuild or Design mode for these tools?",
      answer:
        "Use Rebuild when you want section structure, CTAs, and component regions. Use Design when you mainly need colors, type, and spacing. Many workflows run Rebuild first, then paste a short Design excerpt for tokens.",
    },
    {
      question: "Will Lovable, Bolt, or v0 fetch the live website for me?",
      answer:
        "Do not rely on that. Paste the LinkToPrompt markdown (and attach the screenshot when you can) so the builder has a frozen page-shaped brief instead of a bare URL.",
    },
    {
      question: "Can I use this workflow for a shop or storefront page?",
      answer:
        "Yes for a single public product listing, collection, or shop landing page where copy appears in the HTML. Scope the first pass to one screen, use mock products and prices from the prompt, and skip live checkout. See the dedicated online-store guide for Bolt and Lovable shop prompts.",
    },
    {
      question: "Is this the same as cloning a competitor pixel-perfect?",
      answer:
        "No. The workflow gives a specification aid for rebuilding with your own product identity. Copyright, trademark, and trade dress still apply to distinctive designs. Use references for learning and prototyping unless you have permission.",
    },
    {
      question: "What if Bolt.new or Lovable invents testimonials or metrics?",
      answer:
        "Reply with a checklist: delete any stats, awards, or quotes that are not in the LinkToPrompt text. Prefer “match the prompt strings” over “make it more persuasive.”",
    },
  ],
};
