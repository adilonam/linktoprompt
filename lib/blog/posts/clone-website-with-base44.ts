import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "clone-website-with-base44",
  title: "Clone a Website With Base44 (+ Screenshot)",
  description:
    "Clone a website with Base44: paste a public URL into LinkToPrompt for a Base44-ready prompt plus optional full-page screenshot, then rebuild in Base44’s AI chat. Free, no login.",
  publishedAt: "2027-01-01",
  updatedAt: "2027-01-01",
  keywords: [
    "clone a website with Base44",
    "clone website with Base44",
    "Base44 website clone prompt",
    "Base44 AI website builder",
    "URL to Base44 prompt",
    "website to prompt",
    "LinkToPrompt",
    "full-page screenshot",
  ],
  readingTime: "11 min",
  sections: [
    {
      heading: "TL;DR: public URL → Base44 prompt + optional screenshot",
      paragraphs: [
        "**Short answer:** To **clone a website with Base44**, paste any public URL into [LinkToPrompt](https://www.linktoprompt.com/en) (or [/#tool](/#tool)), copy the AI-ready text prompt and optional full-page screenshot, then paste that brief into [Base44](https://base44.com/) and iterate in AI chat. Free, no login on LinkToPrompt. If the screenshot fails, the **text prompt still works**.",
        "**Base44** is a no-code AI platform for building websites, apps, and AI agents: you describe what you want in plain language, and Base44 generates design, layout, pages, and functionality, with built-in hosting so you can publish to a live URL. LinkToPrompt freezes what a **public** reference page actually shows so Base44 is not guessing from a bare “clone this site” line.",
        "Prefer Lovable, Bolt, or v0 instead? See [Clone a website with Lovable](/blog/clone-website-with-lovable), [Clone a website with Bolt.new](/blog/clone-website-with-bolt), or the side-by-side [Website to Lovable, Bolt or v0 prompt](/blog/website-to-lovable-bolt-v0-prompt). IDE agents: [Clone a website with Cursor](/blog/clone-website-with-cursor).",
      ],
    },
    {
      heading: "What is Base44 useful for in this workflow?",
      paragraphs: [
        "Base44’s website builder is designed for chat-driven creation: describe the business, pages, and tone; generate a working site; then reshape sections, copy, colors, and forms in conversation. Official docs also describe starting from a prompt, plan mode, a Figma frame, or an existing URL you own.",
        "For a **competitor or reference** page you do not control, do not rely on Base44 alone to invent accurate labels mid-chat. Generate a LinkToPrompt brief from the public HTML first, then paste that frozen markdown into Base44 so section order and CTA verbs stay grounded.",
        "Publish when ready on Base44’s hosting (including a free `.base44.app` address on their platform). Custom domains and plan details live in Base44’s own docs—verify there before you promise a specific plan feature.",
      ],
      bullets: [
        "Plain-language prompts → full website shells in Base44",
        "Iterate design, copy, and forms in AI chat",
        "LinkToPrompt supplies the grounded reference brief",
        "Optional full-page screenshot for visual weight",
      ],
    },
    {
      heading: "Copyright and trademarks: rebuild patterns, not brand assets",
      paragraphs: [
        "Use a reference site to **learn layout and information architecture**—section order, hierarchy, interaction patterns—for your own product or for learning. Do not ship another company’s logos, trademarks, proprietary illustrations, or verbatim marketing claims as if they were yours.",
        "In practice: replace brand names and product CTAs with your copy; keep third-party assets out of production; use mock data instead of scraping private or authenticated content. LinkToPrompt only reads **public HTML** and does not grant rights to reuse the reference site.",
        "Respect Base44’s terms and the reference site’s terms of service. Rebuild for learning or for sites you own; do not treat this workflow as permission to copy a competitor pixel-for-pixel.",
      ],
      bullets: [
        "Rebuild layout and IA for your project or learning",
        "Swap in your branding, copy, and imagery before publishing",
        "Skip paywalled, login-only, or non-public pages",
        "One public URL per first Base44 pass",
      ],
    },
    {
      heading: "Step-by-step: paste URL → prompt (+ screenshot) → Base44",
      paragraphs: [
        "**1. Pick one public screen.** Choose a marketing page, docs page, or simple landing URL where headings and CTAs appear in the initial HTML. Heavy client-rendered shells may extract thinly because LinkToPrompt does not fully run page JavaScript.",
        "**2. Generate in LinkToPrompt.** Open [/#tool](/#tool). Mode: **Rebuild this web app** for regions and CTAs, or **Copy the design** for colors and type. Target: **Generic**, **ChatGPT**, or **Claude** (all produce paste-ready briefs Base44 can follow). Keep the optional screenshot enabled if you plan to attach an image.",
        "**3. Edit the markdown.** Fix product names, trim noisy footer/legal lines, add constraints (“single marketing page,” “mock contact form only”), and list **non-goals** (no auth, no live payments). Save the brief somewhere durable.",
        "**4. Save the screenshot when it appears.** Download the full-page image. If capture fails, continue with the text prompt—prompt generation does not depend on the screenshot.",
        "**5. Brief Base44.** In Base44, start from a prompt (or continue an existing project chat). Paste the cleaned markdown. If the session accepts images, attach the screenshot in the same turn. Ask Base44 to rebuild **one screen** that matches section order and CTA labels from the brief, then iterate in chat for polish.",
      ],
      bullets: [
        "Edited markdown beats a one-off chat paste you cannot reuse",
        "Explicit non-goals stop surprise backends and checkout flows",
        "Acceptance checks tied to strings in the prompt",
        "Screenshot optional; text is the core deliverable",
      ],
    },
    {
      heading: "Copy-paste brief Base44 can follow",
      paragraphs: [
        "Paste this block after your cleaned LinkToPrompt export (or merge the export under “Reference spec”). Adjust goals to match your product.",
        "**Goal** — Rebuild the single reference screen as a Base44 website demo with mock data for my product. Match section order and primary CTA labels from the reference spec. Do not invent pricing, testimonials, ratings, metrics, or awards.",
        "**Reference spec** — Paste the LinkToPrompt Rebuild (and optional Design token) markdown here. Treat it as normative for labels and hierarchy.",
        "**Visual reference** — If a full-page screenshot is attached, use it for spacing, alignment, and visual weight only. Prefer text strings from the markdown when they disagree with OCR guesses.",
        "**Base44 notes** — Build a lean multi-section page first; add About/Contact or extra pages only when I ask. Prefer a contact or lead form only if the reference shows one. Keep navigation labels aligned to the brief.",
        "**Non-goals** — No authentication, no live payment providers, no copying third-party logos or trademarked wordmarks into the UI.",
        "**Process** — (1) Outline sections, (2) implement structure and copy, (3) align spacing to the screenshot if present, (4) stop and summarize mismatches against the acceptance list.",
        "**Acceptance checklist** — Primary nav labels match the spec; hero H1 and primary CTA match the spec; section count and order match; no invented stats or testimonials; own branding only.",
        "For a longer fill-in skeleton, use [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template). For stop conditions, see [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Tips for iterating in Base44 without losing the reference",
      paragraphs: [
        "Separate **structure** passes from **visual** passes. First match headings, CTAs, and card counts to the markdown; then adjust spacing and color against the screenshot. Mixing both in every message invites rewrites of working layout.",
        "Keep one source of truth: the edited LinkToPrompt file. When Base44 drifts, paste only the mismatched section and cite acceptance criteria—“Primary CTA label matches the prompt,” “Feature grid is three cards, not four.”",
        "Base44 can reshape design, copy, sections, and forms in chat after the first build. Use that strength for polish—not for re-discovering the reference page’s labels.",
        "Honest product limits: LinkToPrompt reads public HTML only; does not fully run JavaScript-heavy pages; does not store URLs, prompts, or screenshots server-side; OpenAI processes extracted content for the text prompt; screenshots are not sent to OpenAI by LinkToPrompt.",
      ],
      bullets: [
        "One screen per generation when possible",
        "Plan → implement → checklist diffs",
        "Structure first, polish second",
        "Verify facts from the prompt before publishing copy",
      ],
    },
    {
      heading: "Related workflows",
      paragraphs: [
        "Comparing chat builders? See [Turn any website into a Lovable, Bolt, or v0 prompt](/blog/website-to-lovable-bolt-v0-prompt), [Clone a website with Lovable](/blog/clone-website-with-lovable), and [Clone a website with Bolt.new](/blog/clone-website-with-bolt).",
        "Need App Router file boundaries after a builder preview? See [Website URL to Next.js App Router prompt](/blog/url-to-nextjs-prompt). Prefer an IDE agent? See [Clone a website with Cursor](/blog/clone-website-with-cursor) or [Gemini / Google AI Studio](/blog/clone-website-with-gemini).",
        "Start again anytime from [the homepage tool](/#tool) or browse the [Blog](/blog) for more website-to-prompt guides.",
      ],
    },
  ],
  faq: [
    {
      question: "How do I clone a website with Base44 using a URL?",
      answer:
        "Paste a public URL into LinkToPrompt, choose Rebuild or Copy the design, copy the Markdown prompt (and optional full-page screenshot), paste into Base44’s prompt or AI chat, then iterate section by section with checklist replies.",
    },
    {
      question: "Can Base44 start from an existing URL by itself?",
      answer:
        "Base44 documents a path to start from an existing URL you own and refine it. For a public reference page you do not control, generate a LinkToPrompt brief first so labels and section order stay grounded when you paste into Base44.",
    },
    {
      question: "Does the screenshot have to succeed?",
      answer:
        "No. LinkToPrompt generates the text prompt even when the screenshot is unavailable. Attach the image when you have it; otherwise proceed with text and note visual gaps yourself.",
    },
    {
      question: "Which LinkToPrompt mode should I use for Base44?",
      answer:
        "Use Rebuild for structure and CTAs; Design for tokens and visual hierarchy. Many workflows run both and merge the sections before pasting into Base44.",
    },
    {
      question: "Is LinkToPrompt free, and do I need an account?",
      answer:
        "LinkToPrompt is free to use in the browser with no login. It does not store URLs, prompts, or screenshots server-side. Base44 has its own account and plan requirements—check base44.com for those.",
    },
    {
      question: "Is this the same as copying another site’s branding?",
      answer:
        "No. Use the workflow to rebuild layout and structure for your own project or for learning. Replace logos, trademarks, and distinctive brand assets unless you have permission.",
    },
    {
      question: "Will this work on a JavaScript-heavy SPA?",
      answer:
        "LinkToPrompt reads public HTML and does not fully execute page JavaScript, so SPAs may extract thinly. Prefer a static marketing or docs URL, or add missing regions manually before you brief Base44.",
    },
  ],
};
