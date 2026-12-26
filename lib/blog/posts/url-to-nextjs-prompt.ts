import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "url-to-nextjs-prompt",
  title: "Website URL to Next.js App Router Prompt (+ Screenshot)",
  description:
    "Turn any public website URL into a Next.js App Router rebuild prompt plus optional full-page screenshot for Cursor, v0, Claude Code, Lovable, or Bolt.",
  publishedAt: "2026-12-26",
  updatedAt: "2026-12-26",
  keywords: [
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
  readingTime: "11 min",
  sections: [
    {
      heading:
        "TL;DR: public URL → Next.js App Router prompt + optional screenshot",
      paragraphs: [
        "**LinkToPrompt** is a free web tool (no login) that turns any public website URL into an AI-ready text prompt—often including structured design-system details grounded in extracted site signals—plus an optional full-page screenshot. Paste the URL at [LinkToPrompt](https://www.linktoprompt.com/en) (or [/#tool](/#tool)), choose **Rebuild this web app** and/or **Copy the design**, generate, then ask Cursor, v0, Claude Code, Lovable, Bolt, or GitHub Copilot for a **Next.js App Router** scaffold (`app/layout.tsx`, `app/page.tsx`, Server vs Client Components, `Metadata` API, Tailwind tokens). If the screenshot is unavailable, the **text prompt still works**.",
        "Migrating a **Lovable/Bolt/v0 preview** into App Router is a different guide: [Lovable.dev to Next.js](/blog/lovable-to-nextjs-prompt). Generic React + Tailwind without App Router conventions: [URL to React & Tailwind prompt](/blog/url-to-tailwind-react-prompt). shadcn-first mapping: [URL to shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt).",
      ],
    },
    {
      heading:
        "How do you turn a website URL into a Next.js App Router prompt?",
      paragraphs: [
        "Most “rebuild this in Next.js” chats fail when you only paste a bare URL. The model invents routes, invents copy, and skips App Router boundaries. A LinkToPrompt export freezes **what the public HTML actually shows**—nav labels, heading order, CTA verbs, and design cues—so you can map each band into `layout.tsx` / `page.tsx` / focused components instead of guessing.",
        "Open [LinkToPrompt](https://www.linktoprompt.com/en). Paste a **public http(s) URL** where structure appears in the initial HTML (marketing pages and docs usually work better than heavy client-rendered shells). Prefer **Rebuild this web app** for section order and CTAs; add **Copy the design** when you need color/type/spacing roles to express as Tailwind theme tokens or CSS variables. Target **Cursor**, **v0**, **Lovable**, **Bolt**, **Claude**, or **generic**.",
        "Generate, skim the markdown, fix product names, and download the optional full-page screenshot. Prepend a stack line: “Next.js App Router, TypeScript, Tailwind CSS. Prefer Server Components by default; add `'use client'` only for interactivity. Use the Metadata API for title/description.” End-to-end product flow: [How it works](/how-it-works).",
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
        "What should a Next.js App Router rebuild prompt ask for?",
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
        "Static HTML/CSS vs React + Tailwind vs Next.js App Router—what changes?",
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
            "This guide",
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
        "**v0:** Paste a short stack line + trimmed Rebuild/Design block; attach the image; ask for one screen you can drop into a Next.js App Router repo. Companion: [Clone a website with v0](/blog/clone-website-with-v0).",
        "**Lovable / Bolt:** Lead with “single screen, Next.js App Router + Tailwind, mock data only.” Attach the image when available. If capture fails, continue with the text prompt—LinkToPrompt never blocks generation on screenshot success.",
        "Screenshots are captured through a server proxy for display and download; they are **not** sent to OpenAI by LinkToPrompt. Pairing notes: [Screenshot to prompt for website rebuilds](/blog/screenshot-to-prompt-website-rebuild).",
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
      heading: "Related workflows",
      paragraphs: [
        "Start at [LinkToPrompt](https://www.linktoprompt.com/en) or [/#tool](/#tool). Product tour: [How it works](/how-it-works). Lovable preview → App Router: [Lovable to Next.js](/blog/lovable-to-nextjs-prompt). shadcn + Tailwind: [URL to shadcn/ui](/blog/url-to-shadcn-tailwind-prompt). Generic React: [URL to Tailwind React](/blog/url-to-tailwind-react-prompt). v0: [Clone with v0](/blog/clone-website-with-v0). Cursor: [Clone with Cursor](/blog/clone-website-with-cursor). More on the [Blog](/blog).",
      ],
    },
  ],
  faq: [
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
        "This guide starts from any public website URL and targets Next.js App Router conventions. The Lovable to Next.js guide is specifically for migrating a Lovable/Bolt/v0 preview URL. The React + Tailwind guide stays framework-agnostic about routing and Metadata.",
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
  ],
};
