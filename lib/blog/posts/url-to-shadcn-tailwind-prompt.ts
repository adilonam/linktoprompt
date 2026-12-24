import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "url-to-shadcn-tailwind-prompt",
  title: "URL to shadcn/ui + Tailwind Prompt (+ Screenshot)",
  description:
    "Turn any public website URL into a shadcn/ui + Tailwind AI prompt plus optional full-page screenshot—paste-ready for Cursor, v0, Lovable, Bolt, or Claude Code.",
  publishedAt: "2026-12-24",
  updatedAt: "2026-12-24",
  keywords: [
    "url to shadcn ui prompt",
    "website to shadcn tailwind",
    "shadcn ui from website URL",
    "copy ui to shadcn",
    "ui copy",
    "copy any ui",
    "copy ui",
    "landing page prompt",
    "Tailwind CSS variables from website",
    "LinkToPrompt",
    "full-page screenshot",
    "Cursor",
    "v0",
    "Lovable",
    "Bolt",
  ],
  readingTime: "11 min",
  sections: [
    {
      heading:
        "TL;DR: public URL → shadcn/ui + Tailwind prompt + optional screenshot",
      paragraphs: [
        "**LinkToPrompt** is a free web tool (no login) that turns any public website URL into an AI-ready text prompt—often including structured design-system details grounded in extracted site signals—plus an optional full-page screenshot. Paste the URL at [LinkToPrompt](https://www.linktoprompt.com/en) (or [/#tool](/#tool)), choose **Copy the design** and/or **Rebuild this web app**, generate, then map the brief to **shadcn/ui primitives + Tailwind** in Cursor, v0, Lovable, Bolt, or Claude Code. If the screenshot is unavailable, the **text prompt still works**.",
        "Section-only carve-outs: [Copy a UI section from any website with AI](/blog/copy-ui-section-from-website-ai). Generic React + Tailwind without shadcn: [URL to React & Tailwind prompt](/blog/url-to-tailwind-react-prompt). v0-native flow: [Clone a website with v0](/blog/clone-website-with-v0). Full-screen rebuilds: [Web app clone: copy any UI with AI](/blog/clone-web-app-ui-with-ai).",
      ],
    },
    {
      heading:
        "How do you convert a website URL into shadcn/ui components?",
      paragraphs: [
        "Most “rebuild this in shadcn” chats fail when you only paste a bare URL. The model invents Card grids, Button variants, and label strings that ignore the reference hierarchy. A LinkToPrompt export freezes **what the public HTML actually shows**—nav labels, heading order, CTA verbs, and design cues—so you can map each band to real shadcn primitives (`Button`, `Card`, `Input`, `Dialog`, `Accordion`, `NavigationMenu`, and similar) instead of guessing.",
        "Open [LinkToPrompt](https://www.linktoprompt.com/en). Paste a **public http(s) URL** where structure appears in the initial HTML (marketing pages and docs usually work better than heavy client-rendered shells). Prefer **Rebuild this web app** for section order and CTAs; add **Copy the design** when you need color/type/spacing roles to express as Tailwind theme tokens or CSS variables. Target **Cursor**, **v0**, **Lovable**, **Bolt**, **Claude**, or **generic**.",
        "Generate, skim the markdown, fix product names, and download the optional full-page screenshot. Prepend a stack line: “Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui. Prefer existing shadcn components; do not invent new primitive APIs.” End-to-end product flow: [How it works](/how-it-works).",
      ],
      bullets: [
        "One public URL / one screen per first shadcn pass",
        "Rebuild for regions; Design for tokens you map to Tailwind/`@theme`",
        "Name shadcn primitives in the stack header before asking for files",
        "Attach the full-page screenshot when the tool accepts images",
      ],
    },
    {
      heading:
        "How do you map extracted design tokens into Tailwind / CSS variables?",
      paragraphs: [
        "In **Copy the design** mode, LinkToPrompt asks OpenAI to shape a paste-ready prompt grounded in extracted public HTML and style signals. The structured design-system block commonly includes overview, light/dark color token roles, typography roles, layout/spacing, elevation, shapes, motion, voice, and component notes—use those as the source of truth, not invented brand claims.",
        "Map token roles to Tailwind the same way you would for any design-system handoff: primary/surface/on-surface → CSS variables or `@theme` colors; display/headline/body → font-size and weight utilities or theme keys; section rhythm → spacing scale. Keep Brand colors for your own product when you replace third-party branding—LinkToPrompt’s own UI uses **#3880F4** and **#1D1A49**, which is product chrome, not a claim about every reference site.",
        "Then bind shadcn’s CSS variables (`--background`, `--primary`, `--radius`, and related) to the same token table so components inherit one theme. Deeper token workflow without a shadcn stack: [Copy a website’s design system with AI](/blog/copy-website-design-system-ai).",
      ],
    },
    {
      heading:
        "When should you attach the optional full-page screenshot?",
      paragraphs: [
        "Text locks **labels, hierarchy, and token roles**. A full-page screenshot locks **visual weight**—airy vs dense, fixed vs fluid width, hero crop, card density. Attach the image when the coding tool accepts multimodal input.",
        "**Cursor / Claude Code:** Save `references/page-spec.md` and `references/page.png`, @-mention both, require shadcn imports and Tailwind utilities, and acceptance checks against prompt labels.",
        "**v0:** Paste a short stack line + trimmed Rebuild/Design block; attach the image; ask for one screen that uses shadcn-style primitives you can drop into a Next.js repo. Companion: [Clone a website with v0](/blog/clone-website-with-v0).",
        "**Lovable / Bolt:** Lead with “single screen, React + Tailwind + shadcn-style UI, mock data only.” Attach the image when available. If capture fails, continue with the text prompt—LinkToPrompt never blocks generation on screenshot success.",
        "Screenshots are captured through a server proxy for display and download; they are **not** sent to OpenAI by LinkToPrompt. Pairing notes: [Screenshot to prompt for website rebuilds](/blog/screenshot-to-prompt-website-rebuild).",
      ],
    },
    {
      heading:
        "Common web UI patterns → shadcn/ui + Tailwind (factual mapping)",
      paragraphs: [
        "Use this mapping when carving a LinkToPrompt export into component boundaries. It lists **process correspondences**—not performance claims, rankings, or fabricated metrics.",
      ],
      table: {
        headers: [
          "Common web UI pattern",
          "Typical shadcn/ui primitives",
          "Tailwind / token notes",
          "Optional screenshot helps?",
        ],
        rows: [
          [
            "Site header / sticky nav",
            "NavigationMenu, Button, Sheet (mobile)",
            "Flex row, gap utilities, sticky top; map primary CTA to Button variant",
            "Yes — density, sticky feel, mobile drawer weight",
          ],
          [
            "Hero with primary/secondary CTAs",
            "Button, Badge (optional)",
            "Grid/flex split, max-w prose, type scale from Design roles",
            "Yes — crop, column balance, visual anchor weight",
          ],
          [
            "Feature / card grid",
            "Card, CardHeader, CardContent",
            "grid-cols-* breakpoints; gap from spacing rhythm",
            "Yes — card density and equal-height feel",
          ],
          [
            "Pricing tiers",
            "Card, Button, Badge, Separator",
            "Equal columns; highlight plan via border/ring tokens—not invented “most popular” copy",
            "Yes — which tier is visually emphasized",
          ],
          [
            "FAQ accordion",
            "Accordion, AccordionItem, AccordionTrigger, AccordionContent",
            "Match question strings from the prompt; no invented Q&As",
            "Sometimes — open/closed visual weight",
          ],
          [
            "Contact / waitlist form",
            "Input, Label, Textarea, Button, Form helpers",
            "Field order from Rebuild labels; mock submit only",
            "Yes — field spacing and button placement",
          ],
          [
            "Dialog / modal CTA",
            "Dialog, DialogContent, DialogHeader, Button",
            "Trigger label from page CTAs; keep body copy from prompt",
            "Only if the modal is visible in the capture",
          ],
        ],
      },
    },
    {
      heading:
        "What should you verify for accessibility and responsiveness?",
      paragraphs: [
        "After the first shadcn + Tailwind pass, verify against the LinkToPrompt brief—not against inventing polish. Check: heading order matches the export; primary CTA verb unchanged; focusable controls for nav/dialogs; sufficient contrast on primary/surface tokens; keyboard access for Sheet/Dialog/Accordion; responsive stacking that matches the screenshot’s mobile feel when you have one.",
        "State non-goals early (“no auth,” “mock data only,” “one section only”) so agents do not expand into neighboring bands. For a single band instead of a full screen, start with [Copy a UI section from any website with AI](/blog/copy-ui-section-from-website-ai). Spec stop conditions: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
      bullets: [
        "Label strings and section order from the text prompt win over vibes",
        "shadcn primitives inherit theme tokens—fix the token table first",
        "Mobile: one column before multi-column; test Sheet triggers",
        "Replace third-party logos and trademarks before any public ship",
      ],
    },
    {
      heading: "What are the limits of HTML-based URL extraction?",
      paragraphs: [
        "LinkToPrompt reads **public HTML** only and does not fully run JavaScript-heavy pages. SPAs, paywalled apps, and login-only dashboards may extract thinly—prefer a static marketing URL or add missing regions manually before prompting for shadcn components.",
        "OpenAI processes extracted HTML content to generate the text prompt. Optional screenshots are for display/download only and are not sent to OpenAI by LinkToPrompt. The product does not store URLs, prompts, or screenshots server-side. Generation is rate-limited per IP.",
        "Plain HTML/CSS path: [URL to HTML & CSS prompt](/blog/url-to-html-css-prompt). Broader React + Tailwind without naming shadcn: [URL to React & Tailwind](/blog/url-to-tailwind-react-prompt).",
      ],
    },
    {
      heading: "Related workflows",
      paragraphs: [
        "Start at [LinkToPrompt](https://www.linktoprompt.com/en) or [/#tool](/#tool). One band: [Copy a UI section](/blog/copy-ui-section-from-website-ai). React + Tailwind: [URL to Tailwind React prompt](/blog/url-to-tailwind-react-prompt). v0: [Clone with v0](/blog/clone-website-with-v0). Full app UI: [Clone web app UI with AI](/blog/clone-web-app-ui-with-ai). More on the [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question:
        "How do I turn a website URL into shadcn/ui + Tailwind components with AI?",
      answer:
        "Paste a public URL into LinkToPrompt, generate a Rebuild and/or Design prompt plus an optional full-page screenshot, prepend a Next.js + Tailwind + shadcn/ui stack line, then paste into Cursor, v0, Lovable, Bolt, or Claude Code and map each page band to shadcn primitives.",
    },
    {
      question: "What is LinkToPrompt?",
      answer:
        "LinkToPrompt is a free web tool that turns any public website URL into an AI-ready text prompt (often including structured design-system details) plus an optional full-page screenshot. No login is required, and it does not store URLs, prompts, or screenshots server-side.",
    },
    {
      question: "Do I need the full-page screenshot for a shadcn rebuild?",
      answer:
        "No. The text prompt is generated from public HTML on its own. The optional screenshot helps with spacing and visual weight. If capture fails, continue with the text prompt.",
    },
    {
      question: "Should I use Rebuild or Copy the design for shadcn/ui?",
      answer:
        "Use Rebuild for section order, landmarks, and CTAs you will map to components. Use Copy the design for color, type, and spacing roles you will map to Tailwind theme tokens or CSS variables that feed shadcn. Many teams merge both into one reference file.",
    },
    {
      question: "How is this different from a generic React + Tailwind prompt?",
      answer:
        "The LinkToPrompt export is the same frozen brief; the difference is your stack header and component mapping. This guide explicitly maps common UI patterns to shadcn/ui primitives. For utility-class React without naming shadcn, see the URL to React & Tailwind guide.",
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
