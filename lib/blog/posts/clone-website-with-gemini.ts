import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "clone-website-with-gemini",
  title: "Clone Website With Gemini / AI Studio (+ Screenshot)",
  description:
    "Paste any public URL for a Gemini & Google AI Studio rebuild prompt plus optional full-page screenshot—free, no login. Text still works if capture fails.",
  publishedAt: "2026-12-14",
  updatedAt: "2026-12-26",
  keywords: [
    "clone website with Gemini",
    "Gemini website clone",
    "Google AI Studio prompt",
    "Gemini CLI",
    "URL to prompt",
    "website to prompt",
    "web app clone",
    "LinkToPrompt",
    "full-page screenshot",
  ],
  readingTime: "11 min",
  sections: [
    {
      heading: "TL;DR: public URL → Gemini / AI Studio prompt + optional screenshot",
      paragraphs: [
        "**Short answer:** Paste any public website URL into [LinkToPrompt](https://www.linktoprompt.com/en) (or [/#tool](/#tool)), copy the AI-ready text prompt and optional full-page screenshot, then rebuild one screen in the **Gemini** app, **Google AI Studio**, or **Gemini CLI**. Free, no login. A bare “clone this site” message leaves the model guessing; a frozen brief keeps labels and layout grounded. If the screenshot fails, the **text prompt still works**.",
        "**LinkToPrompt** is a free web tool that turns a public URL into an AI-ready text prompt from extracted public HTML (via OpenAI), with an optional full-page screenshot for display/download. It does not store URLs, prompts, or screenshots server-side, and it does not fully execute JavaScript-heavy SPAs. Screenshots are **not** sent to OpenAI by LinkToPrompt.",
        "Prefer an IDE agent? See [Clone a website with Cursor](/blog/clone-website-with-cursor). Need a Next.js App Router stack header? See [Website URL to Next.js App Router prompt](/blog/url-to-nextjs-prompt). Chat analysis first: [Website to ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Reusable skeleton: [Web app clone prompt template](/blog/web-app-clone-prompt-template).",
      ],
    },
    {
      heading: "Copyright and trademarks: rebuild patterns, not brand assets",
      paragraphs: [
        "Use a reference site to **learn layout and information architecture**—section order, hierarchy, interaction patterns—for your own product. Do not ship another company’s logos, trademarks, proprietary illustrations, or verbatim marketing claims as if they were yours.",
        "In practice: replace brand names and product CTAs with your copy; keep third-party assets out of production; use mock data instead of scraping private or authenticated content. LinkToPrompt only reads **public HTML** and does not grant rights to reuse the reference site.",
        "If you are practicing, rebuild one screen at a time and document what you changed. That habit also keeps Gemini from “pixel-perfect clone” mode when you only needed a starting composition.",
      ],
      bullets: [
        "Rebuild layout and IA for your project or learning",
        "Swap in your branding, copy, and imagery before shipping",
        "Skip paywalled, login-only, or non-public pages",
        "One public URL per first Gemini pass",
      ],
    },
    {
      heading: "Step-by-step: paste URL → prompt (+ screenshot) → Gemini",
      paragraphs: [
        "**1. Pick one public screen.** Choose a marketing page, docs page, or simple landing URL where headings and CTAs appear in the initial HTML. Heavy client-rendered shells may extract thinly because LinkToPrompt does not fully run page JavaScript.",
        "**2. Generate in LinkToPrompt.** Open [/#tool](/#tool). Mode: **Rebuild this web app** for regions and CTAs, or **Copy the design** for colors and type. Target: **Generic**, **ChatGPT**, or **Claude** (all produce paste-ready briefs Gemini can follow). Keep the optional screenshot enabled if you plan to attach an image.",
        "**3. Edit the markdown.** Fix product names, trim noisy footer/legal lines, add stack constraints (“Next.js App Router, TypeScript, Tailwind”), and list **non-goals** (no auth, mock data only). Save the file somewhere durable—notes, Drive, or your repo.",
        "**4. Save the screenshot when it appears.** Download the full-page image. If capture fails, continue with the text prompt and note visual unknowns yourself—prompt generation does not depend on the screenshot.",
        "**5. Brief Gemini.** In the Gemini app, Google AI Studio, or Gemini CLI, paste the cleaned markdown. Attach the screenshot when the surface accepts images. Ask for a short plan that maps regions to files or components, then implement. Structure first, polish second.",
      ],
      bullets: [
        "Edited markdown beats a one-off chat paste you cannot reuse",
        "Explicit non-goals stop surprise backends",
        "Acceptance checks tied to strings in the prompt",
        "Screenshot optional; text is the core deliverable",
      ],
    },
    {
      heading: "Gemini app, Google AI Studio, and Gemini CLI",
      paragraphs: [
        "**Gemini app** — Paste the LinkToPrompt rebuild section, then attach the full-page screenshot if your chat supports images. Lead with instructions: treat the markdown as normative for labels and section order; use the image for spacing and visual weight; forbid inventing testimonials, metrics, or pricing not in the text.",
        "**Google AI Studio** — Useful when you want a longer structured prompt, system-style instructions, or to iterate on the same brief across turns. Paste the same cleaned markdown under a clear “Reference spec” heading. Keep one screen per conversation when possible so the model does not merge unrelated pages.",
        "**Gemini CLI** — When you work from a terminal against a local project, paste or pipe the markdown into the CLI workflow your setup supports, and point at repo paths you want created or updated. Exact flags and multimodal behavior depend on the CLI version—rely on current Google documentation rather than assuming image attach works the same as the web UI.",
        "Across surfaces, keep claims generic: Gemini can draft UI code, suggest component boundaries, and refine copy when given a grounded brief. Do not invent model names, context-window sizes, or plan-only features.",
      ],
    },
    {
      heading: "Copy-paste brief Gemini can follow",
      paragraphs: [
        "Paste this block after your cleaned LinkToPrompt export (or merge the export under “Reference spec”). Adjust stack and paths to match your project.",
        "**Goal** — Rebuild the single reference screen as a static demo with mock data for my product. Match section order and primary CTA labels from the reference spec. Do not invent pricing, testimonials, ratings, metrics, or awards.",
        "**Reference spec** — Paste the LinkToPrompt Rebuild (and optional Design token) markdown here. Treat it as normative for labels and hierarchy.",
        "**Visual reference** — If a full-page screenshot is attached, use it for spacing, alignment, and visual weight only. Prefer text strings from the markdown when they disagree with OCR guesses.",
        "**Stack** — Name framework, language, and styling. Example: Next.js App Router, TypeScript, Tailwind CSS. For App Router file boundaries, see [URL to Next.js App Router prompt](/blog/url-to-nextjs-prompt).",
        "**Non-goals** — No authentication, no live APIs, no payments, no copying third-party logos or trademarked wordmarks into the UI.",
        "**Process** — (1) Outline components, (2) implement structure and copy, (3) align spacing to the screenshot if present, (4) stop and summarize mismatches against the acceptance list.",
        "**Acceptance checklist** — Primary nav labels match the spec; hero H1 and primary CTA match the spec; section count and order match; no invented stats or testimonials; own branding only.",
        "For a longer fill-in skeleton, use [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template). For stop conditions, see [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Tips for a good iteration loop",
      paragraphs: [
        "Separate **structure** passes from **visual** passes. First match headings, CTAs, and card counts to the markdown; then adjust spacing and color against the screenshot. Mixing both in every message invites rewrites of working layout.",
        "Keep one source of truth: the edited LinkToPrompt file. When Gemini drifts, paste only the mismatched section and cite acceptance criteria—“Primary CTA label matches the prompt,” “Sidebar has five items listed in the rebuild section.”",
        "Stop conditions matter. Define done before you start: nav labels match, hero H1 matches, section order matches, no invented stats. Expand that checklist with [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
        "Honest product limits: LinkToPrompt reads public HTML only; does not fully run JavaScript-heavy pages; does not store URLs, prompts, or screenshots server-side; OpenAI processes extracted content for the text prompt; screenshots are not sent to OpenAI by LinkToPrompt.",
      ],
      bullets: [
        "One screen per generation when possible",
        "Plan → implement → checklist diffs",
        "Structure first, polish second",
        "Verify facts from the prompt before shipping copy",
      ],
    },
    {
      heading: "Related workflows",
      paragraphs: [
        "Prefer an IDE agent instead of chat? See [Clone a website with Cursor](/blog/clone-website-with-cursor) or [How to clone a website with GitHub Copilot](/blog/clone-website-with-github-copilot). Prefer Claude Code or Windsurf? See [Clone a website with Claude Code](/blog/clone-website-with-claude-code).",
        "Targeting Next.js App Router file boundaries? See [Website URL to Next.js App Router prompt](/blog/url-to-nextjs-prompt). Need chat analysis before rebuild? See [Website to prompt for ChatGPT and Claude](/blog/website-to-prompt-chatgpt-claude). Building in Lovable, Bolt, or v0? See [Turn any website into a Lovable, Bolt, or v0 prompt](/blog/website-to-lovable-bolt-v0-prompt).",
        "Start again anytime from [the homepage tool](/#tool) or browse the [Blog](/blog) for more website-to-prompt guides.",
      ],
    },
  ],
  faq: [
    {
      question: "Can Gemini just open the live URL instead?",
      answer:
        "You can paste a URL into chat when browsing or fetch features are available, but results vary by product and policy. LinkToPrompt turns a public URL into an edited markdown brief (and optional screenshot) you can reuse consistently across Gemini app, AI Studio, or CLI sessions.",
    },
    {
      question: "Does the screenshot have to succeed?",
      answer:
        "No. LinkToPrompt generates the text prompt even when the screenshot is unavailable. Attach the image when you have it; otherwise proceed with text and note visual gaps yourself.",
    },
    {
      question: "Which LinkToPrompt mode should I use for Gemini?",
      answer:
        "Use Rebuild for structure and CTAs; Design for tokens and visual hierarchy; Context when you only need page text for analysis. Many workflows run Rebuild and Design, then merge the sections before pasting into Gemini.",
    },
    {
      question: "Is Google AI Studio different from the Gemini app for this workflow?",
      answer:
        "Both can accept a pasted LinkToPrompt brief. AI Studio is often used for longer structured prompts and iteration; the Gemini app is convenient for quick multimodal chats when image attach is available. The brief and acceptance checklist stay the same.",
    },
    {
      question: "Is this the same as copying another site’s branding?",
      answer:
        "No. Use the workflow to rebuild layout and structure for your own project or for learning. Replace logos, trademarks, and distinctive brand assets unless you have permission.",
    },
    {
      question: "Will this work on a JavaScript-heavy SPA?",
      answer:
        "LinkToPrompt reads public HTML and does not fully execute page JavaScript, so SPAs may extract thinly. Prefer a static marketing or docs URL, or add missing regions manually before you brief Gemini.",
    },
  ],
};
