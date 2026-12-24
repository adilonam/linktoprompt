import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "copy-ui-section-from-website-ai",
  title: "Copy Any UI Section From a Website (Prompt + Screenshot)",
  description:
    "Copy any UI section from a website with AI: URL → navbar, hero, pricing, or footer prompt plus optional full-page screenshot for Cursor, v0, Lovable, or Bolt.",
  publishedAt: "2026-12-16",
  updatedAt: "2026-12-24",
  keywords: [
    "copy any ui",
    "copy ui",
    "ui copy",
    "copy ui from website with ai",
    "copy navbar with ai",
    "copy hero section with ai",
    "copy pricing table with ai",
    "copy footer with ai",
    "UI component prompt",
    "section rebuild prompt",
    "Cursor",
    "v0",
    "Lovable",
    "Bolt",
    "LinkToPrompt",
    "full-page screenshot",
  ],
  readingTime: "11 min",
  sections: [
    {
      heading:
        "TL;DR: copy any UI section from a website—prompt + optional screenshot",
      paragraphs: [
        "**LinkToPrompt** is a free web tool (no login) that turns any public website URL into an AI-ready text prompt plus an optional full-page screenshot. To **copy any UI section from a website with AI** without rebuilding the entire page, paste the URL at [LinkToPrompt](https://www.linktoprompt.com/en) (or [/#tool](/#tool)), generate, then tell Cursor, v0, Lovable, or Bolt which band to implement—navbar, hero, pricing, footer, feature grid, or FAQ—and what to ignore. If capture fails, the **text prompt still works**.",
        "This is different from a full-screen **web app clone** or a whole **landing page rebuild**. Those guides freeze many regions at once. Here you freeze **one component boundary**, so the model ships a reusable piece instead of a sprawling page draft.",
        "Full-page clones: [Web app clone: copy any UI with AI](/blog/clone-web-app-ui-with-ai). shadcn/ui + Tailwind mapping: [URL to shadcn/ui + Tailwind prompt](/blog/url-to-shadcn-tailwind-prompt). Dedicated v0 rebuilds: [Clone a website with v0](/blog/clone-website-with-v0). Conversion landings: [Landing page prompt for AI coding tools](/blog/rebuild-landing-page-prompt). Design tokens only: [Copy website colors and fonts with AI](/blog/copy-website-design-system-ai). Extraction basics: [How to turn a website into an AI prompt](/blog/turn-website-into-ai-prompt).",
      ],
    },
    {
      heading: "Why section-scoped prompts beat “copy any UI” dumps",
      paragraphs: [
        "A vague “copy any UI” ask often produces a full page of invented cards. A section-scoped prompt names the **region**, lists **labels and structure** from the LinkToPrompt export, and states **non-goals** (no footer, no auth, no second CTA band).",
        "Builders like v0 and Lovable also respond better to component-sized briefs. Cursor and Bolt handle larger specs, but one section per pass still reviews faster and keeps diffs small.",
        "Honest product limits: LinkToPrompt reads **public HTML**, does not fully run JavaScript-heavy apps, and does not store URLs, prompts, or screenshots server-side. OpenAI processes extracted content for the text prompt; screenshots are not sent to OpenAI by LinkToPrompt.",
      ],
      bullets: [
        "One section per first prompt (navbar **or** hero **or** pricing—not all three)",
        "Edited LinkToPrompt markdown as evidence; your stack/non-goals on top",
        "Optional full-page screenshot for spacing/weight of that band only",
        "Acceptance criteria that mention only that section’s labels",
      ],
    },
    {
      heading: "Step 1: Generate the page brief, then carve out one band",
      paragraphs: [
        "Open [/#tool](/#tool). Paste one **public http(s) URL**. Use **Rebuild** when you need region order, CTAs, and field-like labels; use **Design** when you mainly need color/type roles for the same band. Pick the target tool you will paste into next.",
        "Generate, download the optional screenshot when it appears, then **edit the markdown**: delete bands you are not cloning this turn. Keep the chosen section’s headings, button labels, and nested items. Add a one-line scope header: “Implement only the site header / sticky nav. Ignore hero and below.”",
        "If the export is thin because the section is client-rendered, note missing items yourself from the screenshot or a quick visual pass—do not invent competitor pricing or testimonials. More on the pair of artifacts: [Screenshot to prompt](/blog/screenshot-to-prompt-website-rebuild).",
      ],
    },
    {
      heading: "Navbar / header: what to put in the prompt",
      paragraphs: [
        "List **logo treatment** (text wordmark vs image placeholder), **primary nav labels in order**, **utility links** (Login, Docs), and **primary CTA** text. Say whether the bar is sticky, and whether mobile uses a hamburger drawer.",
        "Non-goals matter: “No search. No locale switcher. No mega-menu—flat links only.” Otherwise agents add chrome you never asked for.",
        "In Cursor, ask for `components/site-header.tsx` (or equivalent) and a tiny mock `navItems` array. In v0/Lovable/Bolt, name the screen “Header only” and paste the trimmed LinkToPrompt block under a `## Reference header` heading.",
      ],
      bullets: [
        "Exact nav label strings from the export",
        "Desktop vs mobile behavior in one sentence each",
        "CTA button label and whether it is outline or solid",
        "Stop when labels and order match; polish spacing second",
      ],
    },
    {
      heading: "Hero: headline, subhead, CTAs, visual anchor",
      paragraphs: [
        "Restate **H1, subhead, primary CTA, secondary CTA** from the cleaned export. Describe the visual anchor type (product shot, illustration, abstract panel)—not “nice image on the right.”",
        "State content width and stacking: “Two columns on `lg`, stack on mobile; CTA row under subhead.” Attach the optional screenshot and tell the model the text prompt wins for strings; the image wins for density and alignment.",
        "If you only need the hero for a landing experiment, do not also request pricing in the same message—use [Landing page prompt for AI coding tools](/blog/rebuild-landing-page-prompt) when you are ready to map the full conversion arc.",
      ],
    },
    {
      heading: "Pricing table and footer: structured lists beat vibes",
      paragraphs: [
        "**Pricing:** Enumerate plan names, price strings as shown (or mark as placeholders to rewrite), feature rows, and which plan is highlighted. Forbid invented discounts, “most popular” badges, or fake review counts unless they appear in your edited prompt.",
        "**Footer:** Group link columns by heading, note newsletter field yes/no, and social icon placeholders. Footers balloon when agents invent sitemap depth—cap column count in the prompt.",
        "For token-level color/type that should match the rest of your app, append a short Design-mode excerpt or see [Copy website colors and fonts with AI](/blog/copy-website-design-system-ai).",
      ],
    },
    {
      heading: "Paste patterns for Cursor, v0, Lovable, and Bolt",
      paragraphs: [
        "**Cursor:** Save the trimmed section as `docs/reference-header.md` (or hero/pricing/footer), @-mention it, and request one file boundary. Iterate with label checklists, not “make it prettier.” Cursor-specific habits: [How to clone a website with Cursor](/blog/clone-website-with-cursor).",
        "**v0:** Paste a short stack line + the single-section reference. Ask for one component export. Re-run with a cropped note from the screenshot if spacing drifts.",
        "**Lovable / Bolt:** Frame the section as a named screen region with mock data only. Disable auth/billing templates if you only need UI. Builder paste path for full pages: [Website to Lovable, Bolt & v0 prompt](/blog/website-to-lovable-bolt-v0-prompt).",
        "Across tools, add stop conditions from [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools) so the agent does not expand into neighboring sections.",
      ],
    },
    {
      heading: "Related workflows",
      paragraphs: [
        "Need the whole screen instead of one band? See [Web app clone: copy any UI with AI](/blog/clone-web-app-ui-with-ai) or the fill-in [web app clone prompt template](/blog/web-app-clone-prompt-template). Prefer shadcn/ui primitives? See [URL to shadcn/ui + Tailwind prompt](/blog/url-to-shadcn-tailwind-prompt). Prefer a product-spec before UI? See [Website to PRD](/blog/website-to-prd-prompt).",
        "Agent handoffs: [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code). Free captures: [Screenshot my website / full-page capture](/blog/full-page-website-screenshot-free). Browse the [Blog](/blog), or open [LinkToPrompt](https://www.linktoprompt.com/en) to generate a section prompt now.",
      ],
    },
  ],
  faq: [
    {
      question: "How do I copy any UI section from a website with AI?",
      answer:
        "Paste a public URL into LinkToPrompt, generate an AI-ready text prompt plus optional full-page screenshot, delete every section you are not rebuilding, and paste the trimmed brief into Cursor, v0, Lovable, or Bolt with an explicit “implement only this band” instruction. Attach the screenshot for visual grounding when available.",
    },
    {
      question: "What is LinkToPrompt?",
      answer:
        "LinkToPrompt is a free web tool that turns any public website URL into an AI-ready text prompt (often including structured design-system details) plus an optional full-page screenshot. No login is required, and it does not store URLs, prompts, or screenshots server-side.",
    },
    {
      question: "Can I copy a navbar, hero, pricing table, or footer separately?",
      answer:
        "Yes. Treat each as its own prompt pass with its own acceptance criteria. Mixing several bands in one first message usually recreates a full-page draft and slows review.",
    },
    {
      question: "Does LinkToPrompt give both a prompt and a screenshot for a section?",
      answer:
        "LinkToPrompt always returns an AI-ready text prompt from public HTML for the page you paste. A full-page screenshot is optional and shown beside the prompt when capture succeeds—you then carve one section from that pair. If the screenshot fails, the text prompt still works.",
    },
    {
      question: "Is this the same as “copy any UI” for a whole web app?",
      answer:
        "No. Full-app or full-screen clones are covered in the web app clone guide. This article is for one component or page band at a time so you get a reusable section instead of an entire layout. For shadcn/ui + Tailwind mapping of those bands, see the URL to shadcn/ui guide.",
    },
    {
      question: "What if the section is missing from the HTML extract?",
      answer:
        "JavaScript-heavy sections may not appear in the initial HTML. Prefer a more static public URL, or manually list the visible labels from the screenshot before you prompt the coding tool.",
    },
    {
      question: "Is LinkToPrompt free for this workflow?",
      answer:
        "Yes. You can paste a public URL on the homepage tool without an account. Rate limits apply per IP; the product does not store your URLs, prompts, or screenshots server-side.",
    },
  ],
};
