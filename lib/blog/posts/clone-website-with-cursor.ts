import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "clone-website-with-cursor",
  title: "Cursor Clone Prompt: Copy & Clone Any Website With Cursor",
  description:
    "Cursor clone prompt / website cloning prompt: turn a public URL into AI-ready markdown plus an optional screenshot, save both in-repo, then copy the page in Cursor with clear acceptance criteria.",
  publishedAt: "2026-12-05",
  updatedAt: "2026-12-17",
  keywords: [
    "how to clone a website with Cursor",
    "clone website with Cursor",
    "Cursor copy website",
    "cursor copy",
    "clone prompt",
    "website cloning prompt",
    "Cursor prompt from website",
    "URL to prompt for Cursor",
    "Cursor rebuild website",
    "website to Cursor prompt",
    "LinkToPrompt",
    "full-page screenshot",
  ],
  readingTime: "11 min",
  sections: [
    {
      heading: "Cursor clone prompt: copy / clone a website (not a git repo)",
      paragraphs: [
        "A **Cursor clone prompt** (or **website cloning prompt**) is different from cloning a git repo: you are rebuilding a public page’s UI and copy—**Cursor copy** of layout and labels—not running `git clone`. Asking Cursor to “clone this website” from a URL alone usually fails—the agent cannot reliably fetch and interpret the live page the way you expect, and it fills gaps with generic layouts. A better path is **URL → structured prompt (+ optional screenshot) → Cursor**, so the model gets frozen copy, section order, and visual cues before it touches your files.",
        "[Link to Prompt](https://www.linktoprompt.com/) (LinkToPrompt) is built for that handoff. Paste a **public http(s) URL** into [the homepage tool](/#tool), choose **Rebuild** (or **Design**), set the target to **Cursor**, and generate. You get an AI-ready text prompt from public HTML via OpenAI, plus an optional full-page screenshot you can download. The screenshot is **not** sent to OpenAI by LinkToPrompt; if the image is unavailable, the **text prompt still works**.",
        "Pair this Cursor path with three related briefs that share the same LinkToPrompt export: [How to clone a website with GitHub Copilot (agent mode)](/blog/clone-website-with-github-copilot) when teammates use VS Code; [Lovable.dev to Next.js: AI prompt workflow](/blog/lovable-to-nextjs-prompt) when a hosted preview must become App Router; and [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools) for acceptance criteria before you open a long agent thread.",
        "This guide is Cursor-specific: files to create, how to @-mention the reference, and iteration rules. Prefer a product-spec brief before coding? See [Website to PRD: product spec prompt for AI builders](/blog/website-to-prd-prompt). For Claude Code or Windsurf, see [How to clone a website with Claude Code](/blog/clone-website-with-claude-code). For Gemini / Google AI Studio, see [Clone a website with Gemini](/blog/clone-website-with-gemini). One section only? See [Copy a UI section from any website with AI](/blog/copy-ui-section-from-website-ai). For a reusable clone-prompt template, see [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template). For multi-tool UI cloning, see [Copy any UI / web app clone with AI](/blog/clone-web-app-ui-with-ai). For Lovable/Bolt/v0 paste steps, see [Bolt.new & Lovable AI builder prompt from any website](/blog/website-to-lovable-bolt-v0-prompt). For free URL or browser full-page captures, see [Screenshot my website free](/blog/full-page-website-screenshot-free).",
      ],
    },
    {
      heading: "What you get from a public URL",
      paragraphs: [
        "LinkToPrompt fetches public HTML (with SSRF checks), extracts signals such as title, meta/OG tags, headings, nav links, buttons, forms, visible text within a budget, image alts, colors, and linked fonts, then asks OpenAI to shape a polished prompt for your mode and target tool.",
        "Modes that matter for cloning: **Rebuild this web app** for regions, components, and CTAs; **Copy the design** for colors, type, and spacing cues; **Page as context** when you want research notes rather than a rebuild brief; **Custom** when you add your own goal text. Output language can be English, French, Spanish, Arabic, or German.",
        "Honest limits: the app reads public HTML only and does not fully run JavaScript-heavy pages; it does not store URLs, prompts, or screenshots server-side. Prefer marketing or docs URLs where structure appears in the initial document. For a product tour of the steps, see [How it works](/how-it-works).",
      ],
      bullets: [
        "Text prompt: labels, hierarchy, and layout cues from public HTML",
        "Optional full-page screenshot: visual companion for spacing and weight",
        "Target tool set to Cursor so framing matches file-oriented agents",
        "No accounts; generation is rate-limited per IP",
      ],
    },
    {
      heading: "Step-by-step: URL to Cursor prompt + screenshot",
      paragraphs: [
        "**1. Pick one screen.** Choose a single public page—landing hero, pricing, or settings—not an entire product. Open [/#tool](/#tool) and paste the URL.",
        "**2. Configure generation.** Mode: Rebuild (structure) or Design (tokens). Target: **Cursor**. Keep the optional screenshot enabled if you plan to attach a visual reference in the agent chat.",
        "**3. Edit the markdown.** Fix product names, trim noisy footer/legal lines, add stack constraints (“Next.js App Router, TypeScript, Tailwind”), and list **non-goals** (no auth, mock data only). Save as something like `references/page-spec.md` in your repo.",
        "**4. Save the screenshot.** Download the full-page image when it appears (for example `references/page.png`). If capture fails, proceed with the text prompt and note visual unknowns yourself—generation does not depend on the image.",
        "**5. Brief Cursor.** In Agent/Chat, @-mention the markdown (and the image when your Cursor setup accepts images). Ask for a short plan that maps regions to files, then implement. Prefer structure first, polish second.",
      ],
      bullets: [
        "One reference URL per first Cursor session",
        "Edited markdown in git, not a one-off paste that disappears",
        "Explicit non-goals and stack in the same message as the spec",
        "Acceptance checks tied to strings in the prompt and layout in the screenshot",
      ],
    },
    {
      heading: "How to brief Cursor so the clone stays on rails",
      paragraphs: [
        "Name **file boundaries** up front: `app/page.tsx`, `components/hero.tsx`, `components/site-header.tsx`, `lib/mock-data.ts`. Paste or @-attach the LinkToPrompt rebuild section as a fenced `reference spec`. Tell Cursor the markdown is normative for **labels and section order**; the screenshot (if attached) is normative for **spacing, alignment, and visual weight**—and forbid inventing testimonials, metrics, or pricing not present in the text.",
        "Request a plan before large diffs: list components, props for data-driven bands, and mock fixtures matching reference strings. Then approve implementation. Follow-ups should be surgical (“match H1 to the string in `page-spec.md`,” “tighten hero gap to match the screenshot”) rather than “redo the page.”",
        "Keep the reference artifacts in the repo so later sessions can @-mention the same files. LinkToPrompt does not keep a history of generations for you—git is the audit trail.",
        "For landing-page conversion structure on top of this workflow, see [How to write a good prompt to rebuild a landing page](/blog/rebuild-landing-page-prompt). For acceptance criteria, stop conditions, and security defaults, use [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Rebuild vs Design mode inside a Cursor thread",
      paragraphs: [
        "Run **Rebuild** when you need component regions and CTA copy. Run **Design** when the first pass looks structurally right but colors, type roles, or spacing feel off—then paste a short token block into the same Cursor thread. Many teams merge both exports into one `page-spec.md` before asking for code.",
        "If you mainly need research notes for ChatGPT or Claude rather than a file plan, use Context mode and the guide [Give ChatGPT and Claude a page as context](/blog/website-to-prompt-chatgpt-claude)—then bring conclusions back into Cursor as constraints.",
        "When the destination is Lovable, Bolt, or v0 instead of a local repo, switch the LinkToPrompt target and follow [website to Lovable, Bolt or v0 prompts](/blog/website-to-lovable-bolt-v0-prompt). The Cursor path stays strongest when you already own the repository and want incremental diffs.",
      ],
    },
    {
      heading: "Review checklist before you call the clone done",
      paragraphs: [
        "Compare **information architecture**: same primary nav labels, same section order, same heading levels as the cleaned prompt. Then check visual hierarchy against the screenshot on a desktop width you named in the brief.",
        "Delete invented business copy—fake stats, awards, or testimonials. Public HTML is your allowed source for reference strings unless you replace them with your own product voice.",
        "Confirm responsive behavior yourself; agents often ship desktop-first layouts. Add a follow-up only for breakpoints you care about.",
        "Browse more workflows on the [Blog](/blog), or return to [LinkToPrompt](https://www.linktoprompt.com) when the live reference page changes and you need a fresh export.",
      ],
    },
    {
      heading: "Related workflows",
      paragraphs: [
        "Prefer other agents? See [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf or Replit Agent](/blog/clone-website-with-windsurf-replit-agent), or [Gemini / Google AI Studio](/blog/clone-website-with-gemini). Building in Lovable, Bolt, or v0? See [Bolt.new & Lovable AI builder prompt from any website](/blog/website-to-lovable-bolt-v0-prompt). Moving a Lovable/Bolt/v0 preview into App Router? See [Lovable.dev to Next.js: AI prompt workflow](/blog/lovable-to-nextjs-prompt). Modernizing your own site? See [Redesign your website with AI](/blog/redesign-website-with-ai-prompt).",
        "Start with a fill-in skeleton in [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template), or a structure teardown in [How to reverse engineer a website with AI](/blog/reverse-engineer-website-with-ai). Spec checklist: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools). Free captures: [Screenshot my website free](/blog/full-page-website-screenshot-free).",
      ],
    },
  ],
  faq: [
    {
      question: "How do I clone a website with Cursor (vs cloning a git repo)?",
      answer:
        "Cloning a website in Cursor means rebuilding a public page from a structured prompt—not running git clone. Generate a URL-to-prompt brief (and optional screenshot) with LinkToPrompt, save it in your repo, @-mention it, and ask Cursor to implement one screen with clear acceptance criteria.",
    },
    {
      question: "What is a Cursor clone prompt or website cloning prompt?",
      answer:
        "It is a frozen, AI-ready markdown brief (plus optional full-page screenshot) that describes a public page’s labels, sections, and layout so Cursor can copy/rebuild the screen without guessing from a bare URL.",
    },
    {
      question: "Can Cursor open the live URL instead of using LinkToPrompt?",
      answer:
        "You can paste a URL into chat, but Cursor still needs a reliable page description. LinkToPrompt turns a public URL into an edited markdown brief (and optional screenshot) you can version in git and @-mention consistently.",
    },
    {
      question: "Does the screenshot have to succeed for the Cursor workflow?",
      answer:
        "No. LinkToPrompt generates the text prompt even when the screenshot is unavailable. Attach the image when you have it; otherwise proceed with text and note visual gaps yourself.",
    },
    {
      question: "Which LinkToPrompt mode should I use for cloning in Cursor?",
      answer:
        "Use Rebuild for structure and CTAs; Design for tokens and visual hierarchy. Many teams run both and merge the sections into one reference file before prompting Cursor.",
    },
    {
      question: "Will this work on a JavaScript-heavy SPA?",
      answer:
        "LinkToPrompt reads public HTML and does not fully execute page JavaScript, so SPAs may extract thinly. Prefer a static marketing or docs URL, or add missing regions manually before you brief Cursor.",
    },
    {
      question: "Is it legal to clone another site’s design in Cursor?",
      answer:
        "Using a public page as a learning or prototyping spec is common, but copyright, trademark, and trade dress still apply. Rebuild with your own branding unless you have permission to reuse distinctive designs or assets.",
    },
    {
      question: "Does LinkToPrompt give both a prompt and a screenshot for Cursor?",
      answer:
        "Yes. You get an AI-ready text prompt from public HTML and an optional full-page screenshot to download. If the screenshot is unavailable, the text prompt still works for @-mention workflows in Cursor.",
    },
  ],
};
