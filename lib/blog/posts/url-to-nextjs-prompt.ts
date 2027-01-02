import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "url-to-nextjs-prompt",
  title: "HTML to Next.js Conversion Prompt (Free)",
  description:
    "Get an HTML to Next.js conversion prompt from any public URL—App Router files, Server vs Client, Metadata—plus optional full-page screenshot. Free tool.",
  publishedAt: "2026-12-26",
  updatedAt: "2027-01-02",
  keywords: [
    "HTML to Next.js conversion prompt",
    "html to next.js conversion",
    "URL to Next.js prompt",
    "website to Next.js App Router",
    "Next.js App Router from URL",
    "URL to Next.js rebuild prompt",
    "website URL to Next.js",
    "Next.js layout.tsx page.tsx prompt",
    "Metadata API from website",
    "Cursor Next.js rebuild",
    "v0 Next.js prompt",
    "LinkToPrompt",
    "full-page screenshot",
  ],
  readingTime: "13 min",
  sections: [
    {
      heading:
        "TL;DR: what is an HTML to Next.js conversion prompt from a URL?",
      paragraphs: [
        "**TL;DR —** An **HTML to Next.js conversion prompt** turns a public page’s extracted HTML signals into a Next.js App Router rebuild brief—`app/layout.tsx`, `app/page.tsx`, Server vs Client Components, Metadata API, Tailwind tokens—plus an optional full-page screenshot. Paste the URL at [LinkToPrompt](https://www.linktoprompt.com/en) (or [/#tool](/#tool)), choose **Rebuild this web app** and/or **Copy the design**, generate, then ask Cursor, v0, Claude Code, Lovable, Bolt, or GitHub Copilot for the App Router scaffold. Free, no login. If the screenshot is unavailable, the **text prompt still works**.",
        "Migrating a **Lovable/Bolt/v0 preview** into App Router is a different guide: [Lovable.dev to Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new to Next.js](/blog/bolt-to-nextjs-prompt). Generic React + Tailwind without App Router conventions: [URL to React & Tailwind prompt](/blog/url-to-tailwind-react-prompt). shadcn-first mapping: [URL to shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt).",
      ],
    },
    {
      heading:
        "How do you write an HTML to Next.js conversion prompt from a website URL?",
      paragraphs: [
        "Most “rebuild this in Next.js” chats fail when you only paste a bare URL. The model invents routes, invents copy, and skips App Router boundaries. A LinkToPrompt export freezes **what the public HTML actually shows**—nav labels, heading order, CTA verbs, and design cues—so you can map each band into `layout.tsx` / `page.tsx` / focused components instead of guessing.",
        "Open [LinkToPrompt](https://www.linktoprompt.com/en). Paste a **public http(s) URL** where structure appears in the initial HTML (marketing pages and docs usually work better than heavy client-rendered shells). Prefer **Rebuild this web app** for section order and CTAs; add **Copy the design** when you need color/type/spacing roles to express as Tailwind theme tokens or CSS variables.",
        "Generate, skim the markdown, fix product names, and download the optional full-page screenshot. Prepend a stack line: “Next.js App Router, TypeScript, Tailwind CSS. Prefer Server Components by default; add `'use client'` only for interactivity. Use the Metadata API for title/description.” Product flow: [How it works](/how-it-works).",
      ],
      bullets: [
        "One public URL / one screen per first App Router pass",
        "Rebuild for regions; Design for tokens you map to Tailwind/`@theme`",
        "Name `app/layout.tsx`, `app/page.tsx`, and component files in the stack header",
        "Attach the full-page screenshot when the tool accepts images",
      ],
    },
    {
      heading:
        "What should an HTML to Next.js conversion prompt ask the coding agent for?",
      paragraphs: [
        "After you have the LinkToPrompt brief, tell the coding agent which App Router pieces to produce. Keep the ask **architecture-shaped**—file boundaries and rendering rules—not invented product claims.",
        "A practical header looks like: root `app/layout.tsx` (fonts, global CSS, shared chrome), `app/page.tsx` for the screen, Server Components by default, Client Components only for menus/forms/dialogs, and `export const metadata` (or `generateMetadata`) aligned to the page title/description in the brief. Map Design-mode color/type/spacing roles into Tailwind utilities or theme tokens before polishing.",
        "For Cursor file habits: [Clone a website with Cursor](/blog/clone-website-with-cursor). For v0 → Next.js export: [Clone a website with v0](/blog/clone-website-with-v0). Spec stop conditions: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
      bullets: [
        "`layout.tsx` = shared shell; `page.tsx` = this screen’s composition",
        "Server Components default; Client Components for interactivity only",
        "Metadata API for title/description from the frozen brief",
        "Mock data only; no auth or live APIs on the first pass",
      ],
    },
    {
      heading:
        "HTML to Next.js conversion prompt (copy-paste template)",
      paragraphs: [
        "Use this as a reusable **HTML to Next.js conversion prompt** after you clean the LinkToPrompt export. Paste the block into Cursor, Claude Code, GitHub Copilot, v0, Lovable, or Bolt, then attach the optional full-page screenshot when the tool accepts images.",
        "**Goal** — Convert the reference screen into a Next.js App Router demo with mock data. Match section order and primary CTA labels from the reference spec. Do not invent pricing, testimonials, ratings, metrics, or awards.",
        "**Reference spec** — Paste the cleaned LinkToPrompt Rebuild (and optional Design) markdown here. Treat it as normative for labels, hierarchy, and CTA verbs.",
        "**Visual reference** — If a full-page screenshot is attached, use it for spacing, alignment, and visual weight only. Prefer text strings from the markdown when they disagree with OCR guesses.",
        "**Stack** — Next.js App Router, TypeScript, Tailwind CSS. Root `app/layout.tsx` for fonts, global CSS, and shared chrome. `app/page.tsx` for this screen. Prefer Server Components by default; add `'use client'` only for menus, forms, dialogs, or other interactivity. Use `next/image` for images and `next/link` for internal navigation. Map Design-mode color/type/spacing roles to Tailwind utilities or theme tokens.",
        "**Metadata** — Add `export const metadata` (or `generateMetadata`) so title/description match the frozen brief. Do not invent SEO claims that are not in the prompt.",
        "**Non-goals** — No authentication, no live APIs, no payments, no copying third-party logos or trademarked wordmarks into the UI.",
        "**Process** — (1) Outline files and components, (2) implement `layout.tsx` / `page.tsx` structure and copy, (3) wire `next/link` + `next/image`, (4) align spacing to the screenshot if present, (5) stop and summarize mismatches against the acceptance list.",
        "**Acceptance checklist** — Primary nav labels match the spec; hero H1 and primary CTA match the spec; section count and order match; Server Components by default with Client islands only where needed; no invented stats or testimonials; own branding only.",
      ],
      bullets: [
        "Paste LinkToPrompt markdown under Reference spec before you ask for files",
        "Name `app/layout.tsx`, `app/page.tsx`, `next/image`, and `next/link` in the stack header",
        "Structure first, visual polish second",
        "One public URL / one screen per first conversion pass",
      ],
    },
    {
      heading:
        "How do you run the conversion in three short steps?",
      paragraphs: [
        "**1. Freeze the page.** Generate a Rebuild (+ optional Design) export from a public URL in [LinkToPrompt](https://www.linktoprompt.com/en), edit product names, and download the screenshot if available.",
        "**2. Paste the template.** Put the copy-paste block above into your coding tool, insert the cleaned markdown under Reference spec, and attach the screenshot when the tool accepts images.",
        "**3. Check acceptance.** Confirm nav labels, H1, CTA verbs, and section order against the prompt before any polish pass. Expand stop conditions with [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading:
        "HTML to Next.js conversion prompt vs Lovable.dev to Next.js — which guide?",
      paragraphs: [
        "If you searched for an **HTML to Next.js conversion prompt**, this page is the right starting point: paste **any public website URL** into [LinkToPrompt](https://www.linktoprompt.com/en) (or [/#tool](/#tool)), freeze the public HTML into a rebuild brief (+ optional full-page screenshot), then ask your coding agent for an App Router scaffold (`layout.tsx`, `page.tsx`, Server vs Client Components, Metadata API).",
        "If you searched for a **Lovable.dev to Next.js conversion prompt** (or a Bolt/v0 preview → App Router path), use the dedicated migration guides instead: [Lovable.dev to Next.js](/blog/lovable-to-nextjs-prompt) and [Bolt.new to Next.js](/blog/bolt-to-nextjs-prompt). Those start from a **builder preview URL** you already published; this guide starts from a normal public marketing/docs/product URL that is not a Lovable/Bolt/v0 export.",
        "In both cases LinkToPrompt only reads **public HTML**, builds the text prompt with OpenAI, and can show an optional screenshot that is **not** sent to OpenAI. Stay inside the builder first? See [Website to Lovable, Bolt or v0 prompt](/blog/website-to-lovable-bolt-v0-prompt).",
      ],
      bullets: [
        "Any public HTML URL → this HTML to Next.js conversion prompt guide",
        "Lovable/Bolt/v0 preview URL → Lovable or Bolt to Next.js guides",
        "Same LinkToPrompt tool either way: paste URL → prompt (+ optional screenshot)",
        "Free, no login; text prompt still works if screenshot capture fails",
      ],
    },
    {
      heading:
        "How does HTML/CSS vs React + Tailwind vs Next.js App Router change the prompt?",
      paragraphs: [
        "The LinkToPrompt export is the same frozen brief. The difference is your **stack header and file map**. The table below lists **architecture facts only**—no rankings, benchmarks, or invented performance claims.",
      ],
      table: {
        headers: [
          "Target stack",
          "Typical file / output focus",
          "What the prompt should emphasize",
          "Related LinkToPrompt guide",
        ],
        rows: [
          [
            "Static HTML & CSS",
            "Single page markup + stylesheet",
            "Landmarks, class naming, no framework runtime",
            "URL to HTML & CSS prompt",
          ],
          [
            "React + Tailwind (generic)",
            "Components + utility classes",
            "Component tree, props, mock data; framework-agnostic",
            "URL to React & Tailwind prompt",
          ],
          [
            "Next.js App Router",
            "`app/layout.tsx`, `app/page.tsx`, Server/Client split, Metadata",
            "Route segment, RSC defaults, metadata, Tailwind tokens",
            "This guide (HTML to Next.js conversion prompt)",
          ],
          [
            "Lovable/Bolt/v0 preview → Next.js",
            "Migrate a builder preview URL into App Router",
            "Public preview URL as source; then App Router scaffold",
            "Lovable.dev to Next.js",
          ],
        ],
      },
    },
    {
      heading:
        "When should you attach the optional full-page screenshot?",
      paragraphs: [
        "Text locks **labels, hierarchy, and token roles**. A full-page screenshot locks **visual weight**—airy vs dense, fixed vs fluid width, hero crop, card density. Attach the image when the coding tool accepts multimodal input.",
        "**Cursor / Claude Code / GitHub Copilot:** Save `references/page-spec.md` and `references/page.png`, @-mention both, require App Router file paths and Tailwind utilities, and acceptance checks against prompt labels.",
        "**v0 / Lovable / Bolt:** Paste a short stack line + trimmed Rebuild/Design block; attach the image; ask for one screen. If capture fails, continue with the text prompt—LinkToPrompt never blocks generation on screenshot success.",
        "Screenshots are captured through a server proxy for display and download; they are **not** sent to OpenAI by LinkToPrompt. Pairing notes: [Screenshot to prompt for website rebuilds](/blog/screenshot-to-prompt-website-rebuild). Free capture options: [Website thumbnail & homepage screenshot](/blog/full-page-website-screenshot-free).",
      ],
    },
    {
      heading: "What are the limits of HTML-based URL extraction?",
      paragraphs: [
        "LinkToPrompt reads **public HTML** only and does not fully run JavaScript-heavy pages. SPAs, paywalled apps, and login-only dashboards may extract thinly—prefer a static marketing URL or add missing regions manually before prompting for App Router files.",
        "OpenAI processes extracted HTML content to generate the text prompt. Optional screenshots are for display/download only and are not sent to OpenAI by LinkToPrompt. The product does not store URLs, prompts, or screenshots server-side. Generation is rate-limited per IP.",
        "Need shadcn primitives on top of App Router? See [URL to shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). Prefer a generic React tree without naming Next.js routes? See [URL to React & Tailwind](/blog/url-to-tailwind-react-prompt).",
      ],
    },
    {
      heading: "Which related workflows pair with this conversion prompt?",
      paragraphs: [
        "Start at [LinkToPrompt](https://www.linktoprompt.com/en) or [/#tool](/#tool). Product tour: [How it works](/how-it-works). Builder preview → App Router: [Lovable to Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new to Next.js](/blog/bolt-to-nextjs-prompt). Landing builders: [Landing page prompt from a URL](/blog/landing-page-prompt-from-url). Cursor: [Clone with Cursor](/blog/clone-website-with-cursor). More on the [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "What is an HTML to Next.js conversion prompt?",
      answer:
        "It is a structured rebuild brief—usually started from a public URL via LinkToPrompt—that asks an AI coding tool for a Next.js App Router scaffold (layout.tsx, page.tsx, Server vs Client Components, Metadata API, Tailwind) based on extracted public HTML, plus an optional full-page screenshot.",
    },
    {
      question:
        "How do I turn a website URL into a Next.js App Router prompt?",
      answer:
        "Paste a public URL into LinkToPrompt, generate a Rebuild and/or Design prompt plus an optional full-page screenshot, prepend a Next.js App Router + TypeScript + Tailwind stack line (layout.tsx, page.tsx, Server vs Client Components, Metadata API), then paste into Cursor, v0, Claude Code, Lovable, Bolt, or GitHub Copilot.",
    },
    {
      question: "What is LinkToPrompt?",
      answer:
        "LinkToPrompt is a free web tool that turns any public website URL into an AI-ready text prompt (often including structured design-system details) plus an optional full-page screenshot. No login is required, and it does not store URLs, prompts, or screenshots server-side.",
    },
    {
      question:
        "How is this different from Lovable to Next.js or React + Tailwind guides?",
      answer:
        "This guide starts from any public website URL and targets Next.js App Router conventions (an HTML to Next.js conversion prompt). The Lovable to Next.js guide is specifically for migrating a Lovable/Bolt/v0 preview URL. The React + Tailwind guide stays framework-agnostic about routing and Metadata.",
    },
    {
      question:
        "I searched for a Lovable.dev to Next.js conversion prompt—is this the right page?",
      answer:
        "Use this page for an HTML to Next.js conversion prompt from any public website URL. For a Lovable.dev (or Bolt/v0) preview URL you already published, use the dedicated Lovable to Next.js or Bolt to Next.js guides instead. Both workflows start in LinkToPrompt on the homepage tool.",
    },
    {
      question: "Do I need the full-page screenshot for a Next.js rebuild?",
      answer:
        "No. The text prompt is generated from public HTML on its own. The optional screenshot helps with spacing and visual weight. If capture fails, continue with the text prompt.",
    },
    {
      question: "Should I use Rebuild or Copy the design for Next.js App Router?",
      answer:
        "Use Rebuild for section order, landmarks, and CTAs you will map to page and component files. Use Copy the design for color, type, and spacing roles you will map to Tailwind theme tokens or CSS variables. Many teams merge both into one reference file.",
    },
    {
      question: "Will this work on a JavaScript-heavy SPA?",
      answer:
        "LinkToPrompt reads public HTML and does not fully execute page JavaScript, so SPAs may extract thinly. Prefer a more static public URL or add missing regions manually before prompting.",
    },
    {
      question: "Can I ship the rebuilt UI with the reference site’s branding?",
      answer:
        "No. Use the workflow for structure and hierarchy for your own project or for learning. Replace logos, trademarks, and distinctive brand assets unless you have permission.",
    },
    {
      question:
        "What should an HTML to Next.js conversion prompt include?",
      answer:
        "A clear App Router stack header (layout.tsx, page.tsx, Server vs Client Components, Metadata API), next/image and next/link expectations, Tailwind or theme-token mapping, non-goals (no auth/live APIs), the cleaned LinkToPrompt reference markdown, and an acceptance checklist tied to labels in that brief.",
    },
    {
      question:
        "Should I use next/image and next/link in the first conversion pass?",
      answer:
        "Yes when the coding tool is generating a real App Router scaffold. Ask for next/image for bitmap assets and next/link for internal routes so the first pass follows Next.js conventions instead of raw img/a tags—unless you are intentionally prototyping static HTML only.",
    },
    {
      question:
        "How is the copy-paste template different from just pasting a URL into Cursor?",
      answer:
        "A bare URL leaves the model to invent routes and copy. The template freezes public-HTML labels from LinkToPrompt, names App Router files, and sets acceptance checks so the agent rebuilds one screen instead of guessing a multi-page app.",
    },
  ],
};
