import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "redesign-website-with-ai-prompt",
  title: "AI Website Redesign From URL (+ Screenshot)",
  description:
    "AI website redesign from URL: paste your public page for a structured rebuild prompt plus optional full-page screenshot. Free; text works if capture fails.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-30",
  keywords: [
    "AI website redesign from URL",
    "redesign website with AI",
    "modernize website with AI",
    "website redesign prompt",
    "rebuild old website with AI",
    "URL to redesign prompt",
    "AI website redesign",
    "v0 redesign",
    "Lovable redesign",
    "Bolt redesign",
    "Cursor website redesign",
    "LinkToPrompt",
    "full-page screenshot",
  ],
  readingTime: "11 min",
  sections: [
    {
      heading: "TL;DR: AI website redesign from URL (+ optional screenshot)",
      paragraphs: [
        "**Short answer:** For an **AI website redesign from URL**, paste your **own public page URL** into [LinkToPrompt](https://www.linktoprompt.com/en) (or [/#tool](/#tool)). You get a structured **rebuild/design prompt** that freezes today’s structure, copy, and layout cues, plus an **optional full-page screenshot**. Paste both into v0, Lovable, Bolt, Cursor, or another coding tool and ask for a **modern rebuild**—same information architecture, refreshed UI. Free, no login. If the screenshot is unavailable, the **text prompt still works**.",
        "**LinkToPrompt** is a free web tool that turns a public URL into an AI-ready text prompt from extracted public HTML (via OpenAI), often including structured design-system details, with an optional full-page screenshot. It does not store URLs, prompts, or screenshots server-side.",
        "This is different from cloning a competitor. You are modernizing **your** site: keep product names, CTAs, and section jobs; replace outdated chrome, typography, and spacing. Targeting Next.js App Router files next? See [Website URL to Next.js App Router prompt](/blog/url-to-nextjs-prompt). Landing-page conversion structure: [Landing page prompt](/blog/rebuild-landing-page-prompt). Builder paste: [Lovable, Bolt, or v0 prompt](/blog/website-to-lovable-bolt-v0-prompt).",
      ],
    },
    {
      heading: "Why does a frozen prompt beat “redesign this site” in chat?",
      paragraphs: [
        "Most models cannot reliably browse your live site mid-chat. A bare URL or “my site feels dated” produces generic hero-plus-three-columns templates and invented stats. A LinkToPrompt export freezes **what exists today**—nav labels, section order, button verbs—so the redesign prompt can say what to keep versus what to restyle.",
        "The optional full-page screenshot grounds visual weight: dense vs airy, card vs open layout, hero crop. Pair text (labels and hierarchy) with the image (spacing and look). Free capture options: [Screenshot my website free](/blog/full-page-website-screenshot-free).",
        "Honest limits: LinkToPrompt reads **public HTML** only and does not fully run JavaScript-heavy apps; it does not store URLs, prompts, or screenshots server-side; OpenAI processes extracted content for the text prompt; screenshots are not sent to OpenAI by LinkToPrompt.",
      ],
      bullets: [
        "Keep: product name, primary CTAs, section jobs, legal/pricing facts you still stand behind",
        "Change: type scale, color roles, spacing, component chrome, mobile nav pattern",
        "Forbid: invented testimonials, fake metrics, new pricing tiers not in your brief",
        "One public page per first redesign pass (home, pricing, or product—not the whole domain)",
      ],
    },
    {
      heading:
        "How do you turn an old URL into a modern rebuild prompt + screenshot?",
      paragraphs: [
        "**1. Pick the page to modernize.** Start with the homepage or the highest-traffic landing URL where important copy appears in the initial HTML.",
        "**2. Generate in LinkToPrompt.** Open [/#tool](/#tool). Mode: **Rebuild this web app** for regions and CTAs, then optionally **Copy the design** for colors/type you want to *replace* (so you know the baseline). Target: **v0**, **Lovable**, **Bolt**, **Cursor**, or **generic**. Keep the optional screenshot enabled.",
        "**3. Edit into a redesign brief.** Prepend goals: “Modernize UI; keep IA and CTA verbs; stack Next.js App Router + Tailwind” (or your stack). List **keep** vs **replace** explicitly. Add non-goals (no new auth, no new pricing tiers). Download the screenshot when it appears.",
        "**4. Paste into your AI tool.** Attach the screenshot when the tool accepts images. Ask for a short plan first (components, tokens, mobile nav), then implementation. Iterate with checklists (“H1 string matches prompt,” “primary CTA verb unchanged”) rather than “make it prettier.”",
      ],
    },
    {
      heading: "Should you use Rebuild or Design mode for a redesign?",
      paragraphs: [
        "Use **Rebuild** to lock section order and labels before any visual change. Use **Design** when you want a token inventory of the *old* site so you can instruct the model which tokens to retire (e.g., “replace primary #… with our new brand blue; keep heading hierarchy”). Many teams merge both exports into one `redesign-spec.md`.",
        "If you mainly need a product-spec layer before UI, start with [Website to PRD: product spec prompt for AI builders](/blog/website-to-prd-prompt). If you only need one band (navbar or hero), use [Copy a UI section from any website with AI](/blog/copy-ui-section-from-website-ai). When the redesign lands in App Router files, use [URL to Next.js App Router prompt](/blog/url-to-nextjs-prompt) for the stack header.",
      ],
    },
    {
      heading:
        "How do v0, Lovable, Bolt, and Cursor use the same redesign prompt?",
      paragraphs: [
        "**v0:** Trim to the bands you will restyle first; put new design tokens at the top; attach the screenshot; export into your repo for responsive polish.",
        "**Lovable / Bolt:** Lead with “redesign this single screen for our product; mock data only.” Paste the cleaned prompt and attach the image. Shop or collection pages: [Rebuild an online store with Bolt or Lovable](/blog/rebuild-online-store-bolt-lovable).",
        "**Cursor:** Save `references/old-page.md` and `references/old-page.png`, @-mention both, name file boundaries, and require acceptance checks against the keep-list. Full path: [Cursor clone prompt](/blog/clone-website-with-cursor).",
        "Moving a Lovable/Bolt/v0 preview into App Router later? See [Lovable.dev to Next.js: AI prompt workflow](/blog/lovable-to-nextjs-prompt). Copilot agent handoff: [Clone a website with GitHub Copilot](/blog/clone-website-with-github-copilot). Prefer chat analysis first? See [Website to prompt for ChatGPT & Claude](/blog/website-to-prompt-chatgpt-claude).",
      ],
    },
    {
      heading: "What should you check before you ship the redesign?",
      paragraphs: [
        "Confirm **information architecture**: same primary nav jobs and section order unless you intentionally cut a band. Confirm **copy fidelity** for pricing, legal, and CTAs you meant to keep. Confirm **no invented social proof**.",
        "Check mobile yourself; agents often ship desktop-first. Compare the new UI against the old full-page screenshot for hierarchy—not for pixel-perfect sameness.",
        "When the live site changes, regenerate from LinkToPrompt and merge diffs into your redesign brief instead of stacking contradictory chat turns. Related: [Turn a website into an AI prompt](/blog/turn-website-into-ai-prompt), [Copy any UI](/blog/copy-ui-section-from-website-ai), [HTML to Next.js conversion prompt](/blog/url-to-nextjs-prompt). Browse more on the [Blog](/blog) or open [/#tool](/#tool).",
      ],
    },
  ],
  faq: [
    {
      question: "How do I do an AI website redesign from a URL?",
      answer:
        "Paste your public page URL into LinkToPrompt, generate a Rebuild (and optional Design) prompt plus optional full-page screenshot, edit a keep-vs-replace brief, then paste into v0, Lovable, Bolt, or Cursor and iterate against acceptance checks. Free, no login.",
    },
    {
      question: "What is LinkToPrompt?",
      answer:
        "LinkToPrompt is a free web tool that turns any public website URL into an AI-ready text prompt (often including structured design-system details) plus an optional full-page screenshot. It does not store URLs, prompts, or screenshots server-side.",
    },
    {
      question: "Is this the same as cloning someone else’s site?",
      answer:
        "No. This workflow modernizes your own public page: keep your product facts and section jobs, refresh the UI. Cloning a third-party site for learning still requires care with trademarks and distinctive design.",
    },
    {
      question: "Do I need the screenshot to redesign with AI?",
      answer:
        "No. The text prompt is generated on its own. The full-page screenshot helps with spacing and visual weight. If capture fails, continue with the text prompt and note visual goals yourself.",
    },
    {
      question: "Should I use Rebuild or Design mode for a redesign?",
      answer:
        "Rebuild first to freeze structure and CTAs. Design helps inventory old tokens you plan to replace. Many teams merge both into one redesign brief.",
    },
    {
      question: "Can AI redesign a JavaScript-heavy SPA from my URL?",
      answer:
        "LinkToPrompt reads public HTML and does not fully execute page JavaScript, so SPAs may extract thinly. Prefer a more static public URL or add missing regions manually before prompting.",
    },
    {
      question: "Does LinkToPrompt store my old site URL or redesign prompt?",
      answer:
        "No. There are no accounts and no server-side store of URLs, prompts, or screenshots. Save the brief in your repo if you need version history.",
    },
  ],
};
