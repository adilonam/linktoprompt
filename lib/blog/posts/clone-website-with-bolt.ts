import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "clone-website-with-bolt",
  title: "Clone a Website With Bolt.new (+ Screenshot)",
  description:
    "Clone a website with Bolt.new: paste a public URL into LinkToPrompt for a Bolt-ready Markdown prompt + optional full-page screenshot, then rebuild in bolt.new.",
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-31",
  keywords: [
    "clone website with Bolt",
    "bolt.new website clone prompt",
    "bolt.new ai website builder",
    "bolt.new lovable ai shop builder prompt",
    "turn website into Bolt prompt",
    "website URL to Bolt",
    "website to prompt",
    "Bolt prompt",
    "URL to Bolt.new",
    "LinkToPrompt",
    "full-page screenshot",
  ],
  readingTime: "11 min",
  sections: [
    {
      heading: "TL;DR: how do you clone a website with Bolt.new from a URL?",
      paragraphs: [
        "**TL;DR —** To **clone a website with Bolt.new**, paste a public URL into [LinkToPrompt](https://www.linktoprompt.com/) (or [the homepage tool](/#tool)), choose mode **Rebuild this web app** or **Copy the design**, set the target tool to **Bolt**, then copy the AI-ready Markdown prompt. Paste that brief into Bolt.new and optionally attach LinkToPrompt’s full-page screenshot in the same chat turn for layout fidelity. Iterate section by section. Free, no login. If capture fails, the **text prompt still works**.",
        "A bare “clone this site in Bolt” message leaves the model guessing labels and hierarchy. A frozen **website to prompt** / **bolt.new website clone prompt** brief locks what the public HTML actually shows. Screenshots are **not** sent to OpenAI by LinkToPrompt.",
        "This guide is **Bolt.new-specific** (stay inside the builder). Migrating a finished Bolt preview into a Next.js App Router repo you own? See [Bolt.new to Next.js](/blog/bolt-to-nextjs-prompt). For a side-by-side builder comparison (Bolt, Lovable, and v0), see [Turn any website into a Lovable, Bolt, or v0 prompt](/blog/website-to-lovable-bolt-v0-prompt). For shop/storefront shells, see [Rebuild an online store with Bolt or Lovable](/blog/rebuild-online-store-bolt-lovable). Dedicated siblings: [Clone a website with Lovable](/blog/clone-website-with-lovable) and [Clone a website with v0](/blog/clone-website-with-v0). Extraction basics: [Turn a website into an AI prompt](/blog/turn-website-into-ai-prompt). Browse more on the [Blog](/blog).",
      ],
    },
    {
      heading: "Why a dedicated Bolt.new workflow beats a vague “clone this URL”",
      paragraphs: [
        "Bolt.new is strong at scaffolding full app and landing shells from a product-shaped brief. It does not reliably crawl a live competitor mid-chat. Handing it a LinkToPrompt export—structure, CTA strings, and optional full-page image—turns “make something like this” into a grounded rebuild brief.",
        "LinkToPrompt fetches **public HTML**, builds the text prompt with OpenAI, and can show a full-page screenshot from its screenshot API. It does not fully run JavaScript-heavy SPAs; it does not store URLs, prompts, or screenshots server-side. Prefer marketing, docs, landing, or public shop URLs where headings and CTAs appear in the initial HTML.",
        "Respect copyrights and trademarks: rebuild layout and information architecture for your own product or for learning. Replace logos, distinctive brand assets, and verbatim marketing claims unless you have permission.",
      ],
      bullets: [
        "One public URL / one screen per first Bolt pass",
        "Target tool set to **Bolt** so framing matches the builder",
        "Optional full-page screenshot attached in the same chat turn when available",
        "Own branding before any public deploy",
      ],
    },
    {
      heading: "Step-by-step: paste URL → Bolt prompt → rebuild",
      paragraphs: [
        "**1. Paste a public URL in LinkToPrompt.** Open [/#tool](/#tool). Use a page where critical copy is in the initial HTML—not a login-only dashboard.",
        "**2. Choose mode and target tool `Bolt`.** Use **Rebuild this web app** for section order, regions, and CTAs. Use **Copy the design** when you mainly need colors, type roles, and spacing. Set target tool to **Bolt**. Pick your output language if needed.",
        "**3. Copy the Markdown (and screenshot).** Edit product names, trim noisy footer/legal lines, and add stack notes (“React + Tailwind,” “mock data only,” “no auth”). Download the full-page screenshot when it appears. If capture fails, continue with text only.",
        "**4. Paste into Bolt.new.** Put the cleaned Markdown in Bolt’s builder chat as the first message. Optionally attach the LinkToPrompt screenshot in the **same** turn. Ask Bolt to list the sections it will build before writing code, then confirm.",
        "**5. Iterate section by section.** Rebuild header/nav, then hero, then features, then pricing or a store/product grid, then footer. Reply with mismatches only—“Primary CTA label matches the prompt,” “Feature grid is three cards, not four”—instead of rewriting the whole brief.",
        "**6. Keep durable constraints in follow-ups.** Restate stack defaults, non-goals, and “do not invent testimonials or metrics” when the thread drifts. For a second screen from the same product, generate a fresh LinkToPrompt brief for that URL rather than asking Bolt to “remember” a competitor link.",
      ],
      bullets: [
        "Edited markdown beats a one-off chat paste you cannot reuse",
        "Screenshot optional; text is the core deliverable",
        "One band per iteration when the first full-screen pass drifts",
        "Acceptance checks tied to strings in the prompt",
      ],
    },
    {
      heading: "Practical prompt checklist for Bolt.new",
      paragraphs: [
        "Lead with a one-line goal, then the LinkToPrompt Rebuild (and optional Design) block. Example: “Rebuild this single marketing screen as a demo with mock data. React + Tailwind. No auth. Do not invent testimonials, metrics, or awards.”",
        "Shape the paste like a **product brief** Bolt follows well: screen name, user job, fields, and primary actions. Prepend stack and non-goals, then the cleaned LinkToPrompt body. Put design tokens near the top when you also ran Copy the design.",
        "When Bolt drifts toward generic card grids, paste only the mismatched section and cite acceptance criteria—“Nav has five items listed in the rebuild section,” “H1 matches the prompt string.” Structure first; spacing and color second against the screenshot.",
        "For shop or collection pages, prefer the storefront checklist in [Rebuild an online store with Bolt or Lovable](/blog/rebuild-online-store-bolt-lovable). For stop conditions and non-goals, see [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools). Comparing builders side by side? Use [Website to Lovable, Bolt & v0 prompt](/blog/website-to-lovable-bolt-v0-prompt).",
      ],
      bullets: [
        "Goal + stack + non-goals above the LinkToPrompt export",
        "Exact CTA strings from the prompt—not invented marketing copy",
        "Screenshot for spacing/weight; markdown for labels and order",
        "Checklist replies beat “make it more premium”",
      ],
    },
    {
      heading: "Honest limitations",
      paragraphs: [
        "LinkToPrompt reads **public HTML only**. Auth-gated pages, paywalls, and localhost URLs are out of scope. JavaScript-heavy SPAs may extract thinly because page JS is not fully executed—prefer a static marketing, docs, or public shop URL, or add missing regions manually before pasting into Bolt.",
        "The optional screenshot grounds spacing and visual weight; it is never required for prompt generation, and LinkToPrompt does not send screenshots to OpenAI. Always replace third-party logos and distinctive branding before shipping.",
        "Comparing builders for full app/shop shells? Use [Website to Lovable, Bolt & v0 prompt](/blog/website-to-lovable-bolt-v0-prompt). Prefer Base44? See [Clone a website with Base44](/blog/clone-website-with-base44). Prefer Lovable or v0? See [Clone a website with Lovable](/blog/clone-website-with-lovable) or [Clone a website with v0](/blog/clone-website-with-v0). Start again from [the homepage tool](/#tool) or browse the [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "How do I clone a website with Bolt.new using a URL?",
      answer:
        "Paste a public URL into LinkToPrompt, choose Rebuild or Copy the design, set the target tool to Bolt, copy the Markdown prompt (and optional full-page screenshot), paste into Bolt.new, then iterate section by section with checklist replies.",
    },
    {
      question: "What is a bolt.new website clone prompt?",
      answer:
        "It is an AI-ready Markdown brief—structure, labels, and layout cues from public HTML—optionally paired with a full-page screenshot. You paste that frozen brief into Bolt.new instead of hoping the model can browse the live site mid-chat.",
    },
    {
      question: "Should I use Rebuild or Copy the design for Bolt?",
      answer:
        "Use Rebuild for section order, regions, and CTAs. Use Copy the design for colors, type, and spacing. Many workflows run both and merge the sections before pasting into Bolt.new.",
    },
    {
      question: "Do I need to attach the full-page screenshot in Bolt.new?",
      answer:
        "No. The text prompt is generated from public HTML on its own. Attaching the screenshot in the same Bolt chat turn helps layout fidelity when capture succeeds. If the image is unavailable, continue with the text prompt.",
    },
    {
      question: "Can I use this for a Bolt.new / Lovable AI shop builder prompt?",
      answer:
        "Yes for a single public shop, collection, or product page. Set the target tool to Bolt, use Rebuild mode, keep mock products only, and skip live checkout. For a shop-focused checklist, see the online-store guide linked in this article.",
    },
    {
      question: "Will this work on a JavaScript-heavy SPA or auth-gated page?",
      answer:
        "LinkToPrompt reads public HTML and does not fully execute page JavaScript, so SPAs may extract thinly. Auth-gated pages are out of scope. Prefer a public marketing, docs, or shop URL, or add missing regions manually.",
    },
    {
      question: "Is this the same as the Bolt / Lovable / v0 comparison guide?",
      answer:
        "No. That guide compares Bolt, Lovable, and v0 for app and shop building. This article is a dedicated Bolt.new workflow: LinkToPrompt → Bolt prompt (+ screenshot) → section iteration.",
    },
  ],
};
