import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "clone-website-with-lovable",
  title: "Clone a Website With Lovable (URL → Lovable Prompt + Screenshot)",
  description:
    "Clone a website with Lovable: paste a public URL into LinkToPrompt, generate a Lovable-ready Markdown prompt plus optional full-page screenshot, then rebuild section by section in lovable.dev.",
  publishedAt: "2026-12-20",
  updatedAt: "2026-12-20",
  keywords: [
    "clone website with Lovable",
    "lovable.dev website clone prompt",
    "turn website into Lovable prompt",
    "website URL to Lovable",
    "website to prompt",
    "Lovable prompt",
    "Lovable Knowledge",
    "URL to Lovable",
    "LinkToPrompt",
    "full-page screenshot",
  ],
  readingTime: "11 min",
  sections: [
    {
      heading: "Short answer: URL → Lovable prompt (+ screenshot)",
      paragraphs: [
        "To **clone a website with Lovable** (lovable.dev), paste a public URL into [LinkToPrompt](https://www.linktoprompt.com/) (or [the homepage tool](/#tool)), choose mode **Rebuild this web app** or **Copy the design**, set the target tool to **Lovable**, then copy the AI-ready Markdown prompt. Paste that brief into Lovable and optionally attach LinkToPrompt’s full-page screenshot in the same chat turn for layout fidelity. Iterate section by section (navbar, hero, pricing, dashboard), keep product rules in Lovable Knowledge when the project supports it, then refine with checklist replies—not vague “make it closer” asks.",
        "A bare “clone this site in Lovable” message leaves the model guessing labels and hierarchy. A frozen **website to prompt** / **lovable.dev website clone prompt** brief locks what the public HTML actually shows. Screenshots are **not** sent to OpenAI by LinkToPrompt; if capture fails, the **text prompt still works**.",
        "This guide is **Lovable-specific**. For a side-by-side builder comparison (Bolt, Lovable, and v0), see [Turn any website into a Lovable, Bolt, or v0 prompt](/blog/website-to-lovable-bolt-v0-prompt). For a dedicated v0 path, see [Clone a website with v0](/blog/clone-website-with-v0). Moving a Lovable preview into App Router: [Lovable.dev to Next.js](/blog/lovable-to-nextjs-prompt). Shop/storefront shells: [Rebuild an online store with Bolt or Lovable](/blog/rebuild-online-store-bolt-lovable). Browse more on the [Blog](/blog).",
      ],
    },
    {
      heading: "Why a dedicated Lovable workflow beats a vague “clone this URL”",
      paragraphs: [
        "Lovable is strong at chat-driven app and landing shells. It does not reliably crawl a live competitor mid-chat. Handing it a LinkToPrompt export—structure, CTA strings, and optional full-page image—turns “make something like this” into a grounded rebuild brief.",
        "LinkToPrompt fetches **public HTML**, builds the text prompt with OpenAI, and can show a full-page screenshot from its screenshot API. It does not fully run JavaScript-heavy SPAs; it does not store URLs, prompts, or screenshots server-side. Prefer marketing, docs, or landing URLs where headings and CTAs appear in the initial HTML.",
        "Respect copyrights and trademarks: rebuild layout and information architecture for your own product or for learning. Replace logos, distinctive brand assets, and verbatim marketing claims unless you have permission.",
      ],
      bullets: [
        "One public URL / one screen per first Lovable pass",
        "Target tool set to **Lovable** so framing matches the builder",
        "Optional full-page screenshot attached in the same chat turn when available",
        "Own branding before any public deploy",
      ],
    },
    {
      heading: "Step-by-step: paste URL → Lovable prompt → rebuild",
      paragraphs: [
        "**1. Paste a public URL in LinkToPrompt.** Open [/#tool](/#tool). Use a page where critical copy is in the initial HTML—not a login-only dashboard.",
        "**2. Choose mode and target tool `Lovable`.** Use **Rebuild this web app** for section order, regions, and CTAs. Use **Copy the design** when you mainly need colors, type roles, and spacing. Set target tool to **Lovable**. Pick your output language if needed.",
        "**3. Copy the Markdown (and screenshot).** Edit product names, trim noisy footer/legal lines, and add stack notes (“React + Tailwind,” “mock data only,” “no auth”). Download the full-page screenshot when it appears. If capture fails, continue with text only.",
        "**4. Paste into Lovable.** Put the cleaned Markdown in Lovable’s chat as the first message. Optionally attach the LinkToPrompt screenshot in the **same** turn. Ask Lovable to list the sections it will build before writing code, then confirm.",
        "**5. Iterate section by section.** Rebuild navbar, then hero, then pricing or dashboard bands. Reply with mismatches only—“Primary CTA label matches the prompt,” “Feature grid is three cards, not four”—instead of rewriting the whole brief.",
        "**6. Keep durable rules in Lovable Knowledge (when available).** Store stack defaults, non-goals, and “do not invent testimonials or metrics” rules in project Knowledge so later turns stay aligned without re-pasting the entire export.",
      ],
      bullets: [
        "Edited markdown beats a one-off chat paste you cannot reuse",
        "Screenshot optional; text is the core deliverable",
        "One band per iteration when the first full-screen pass drifts",
        "Acceptance checks tied to strings in the prompt",
      ],
    },
    {
      heading: "Section-by-section prompting tips for Lovable",
      paragraphs: [
        "Lead with a one-line goal, then the LinkToPrompt Rebuild (and optional Design) block. Example: “Rebuild this single marketing screen as a demo with mock data. React + Tailwind. No auth. Do not invent testimonials, metrics, or awards.”",
        "When Lovable drifts toward generic card grids, paste only the mismatched section and cite acceptance criteria—“Nav has five items listed in the rebuild section,” “H1 matches the prompt string.” Structure first; spacing and color second against the screenshot.",
        "For shop or collection pages, prefer the storefront checklist in [Rebuild an online store with Bolt or Lovable](/blog/rebuild-online-store-bolt-lovable). For App Router handoff after a Lovable preview, see [Lovable.dev to Next.js](/blog/lovable-to-nextjs-prompt). For stop conditions and non-goals, see [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Lovable Knowledge and context tips",
      paragraphs: [
        "Treat Lovable Knowledge (or any persistent project instructions) as the place for **durable constraints**: stack, mock-data rules, brand voice, and “never invent social proof.” Keep the **page-specific** LinkToPrompt export in chat (or a pinned file) so Knowledge stays short and reusable across screens.",
        "When you start a second screen from the same product, generate a fresh LinkToPrompt brief for that URL, then reuse the same Knowledge rules. Do not ask Lovable to “remember” a competitor URL—paste the frozen markdown again.",
        "If you later move the preview into a repo you own, the same cleaned brief becomes the conversion prompt in [Lovable.dev to Next.js](/blog/lovable-to-nextjs-prompt). Comparing builders side by side? Use [Website to Lovable, Bolt & v0 prompt](/blog/website-to-lovable-bolt-v0-prompt).",
      ],
    },
    {
      heading: "Honest limitations",
      paragraphs: [
        "LinkToPrompt reads **public HTML only**. Auth-gated pages, paywalls, and localhost URLs are out of scope. JavaScript-heavy SPAs may extract thinly because page JS is not fully executed—prefer a static marketing or docs URL, or add missing regions manually before pasting into Lovable.",
        "The optional screenshot grounds spacing and visual weight; it is never required for prompt generation, and LinkToPrompt does not send screenshots to OpenAI. Always replace third-party logos and distinctive branding before shipping.",
        "Comparing builders for full app/shop shells? Use [Website to Lovable, Bolt & v0 prompt](/blog/website-to-lovable-bolt-v0-prompt). Prefer Base44? See [Clone a website with Base44](/blog/clone-website-with-base44). Prefer a dedicated v0 path? See [Clone a website with v0](/blog/clone-website-with-v0). Start again from [the homepage tool](/#tool) or browse the [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "How do I clone a website with Lovable using a URL?",
      answer:
        "Paste a public URL into LinkToPrompt, choose Rebuild or Copy the design, set the target tool to Lovable, copy the Markdown prompt (and optional full-page screenshot), paste into Lovable, then iterate section by section with checklist replies.",
    },
    {
      question: "What is a lovable.dev website clone prompt?",
      answer:
        "It is an AI-ready Markdown brief—structure, labels, and layout cues from public HTML—optionally paired with a full-page screenshot. You paste that frozen brief into Lovable instead of hoping the model can browse the live site mid-chat.",
    },
    {
      question: "Should I use Rebuild or Copy the design for Lovable?",
      answer:
        "Use Rebuild for section order, regions, and CTAs. Use Copy the design for colors, type, and spacing. Many workflows run both and merge the sections before pasting into Lovable.",
    },
    {
      question: "Do I need to attach the full-page screenshot in Lovable?",
      answer:
        "No. The text prompt is generated from public HTML on its own. Attaching the screenshot in the same Lovable chat turn helps layout fidelity when capture succeeds. If the image is unavailable, continue with the text prompt.",
    },
    {
      question: "How should I use Lovable Knowledge with a LinkToPrompt export?",
      answer:
        "Put durable rules in Knowledge (stack, mock data, no invented testimonials). Keep the page-specific LinkToPrompt markdown in chat so each screen stays grounded without bloating Knowledge.",
    },
    {
      question: "Will this work on a JavaScript-heavy SPA or auth-gated page?",
      answer:
        "LinkToPrompt reads public HTML and does not fully execute page JavaScript, so SPAs may extract thinly. Auth-gated pages are out of scope. Prefer a public marketing or docs URL, or add missing regions manually.",
    },
    {
      question: "Is this the same as the Bolt / Lovable / v0 comparison guide?",
      answer:
        "No. That guide compares Bolt, Lovable, and v0 for app and shop building. This article is a dedicated Lovable workflow: LinkToPrompt → Lovable prompt (+ screenshot) → section iteration → optional Next.js handoff.",
    },
  ],
};
