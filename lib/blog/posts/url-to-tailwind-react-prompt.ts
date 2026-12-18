import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "url-to-tailwind-react-prompt",
  title:
    "Website URL to React & Tailwind Code (AI Prompt + Screenshot)",
  description:
    "Turn any public website URL into React / Next.js + Tailwind CSS with an AI-ready prompt plus optional full-page screenshot—then paste into Cursor, v0, Lovable, Bolt, ChatGPT, or Claude.",
  publishedAt: "2026-12-18",
  keywords: [
    "website to tailwind code ai",
    "convert website url to react tailwind",
    "url to react component prompt",
    "website to react tailwind",
    "URL to Next.js Tailwind prompt",
    "React Tailwind from website URL",
    "AI website to code",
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
      heading: "Short answer: URL → React + Tailwind prompt (+ screenshot)",
      paragraphs: [
        "To turn a **public website URL into React / Next.js + Tailwind CSS** with AI, paste the URL into [LinkToPrompt](https://www.linktoprompt.com/) (or [the homepage tool](/#tool)). You get an AI-ready **text prompt** that freezes structure, labels, and layout cues from public HTML, plus an **optional full-page screenshot**. Paste both into Cursor, v0, Lovable, Bolt, ChatGPT, or Claude and ask for a **React + Tailwind** rebuild—components, utility classes, and mock data—not a vague “make this in Tailwind.”",
        "Use **Copy the design** when you mainly need colors, type roles, and spacing rhythm. Use **Rebuild this web app** when you need section order, CTAs, and component regions. If the screenshot is unavailable, the **text prompt still works**.",
        "Design-token focus: [Copy website colors and fonts with AI](/blog/copy-website-design-system-ai). Builder handoffs: [Lovable.dev to Next.js](/blog/lovable-to-nextjs-prompt). Spec discipline: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools). Copilot agent path: [Clone a website with GitHub Copilot](/blog/clone-website-with-github-copilot). Browse more guides on the [Blog](/blog).",
      ],
    },
    {
      heading: "Why “convert this URL to Tailwind” fails without a frozen brief",
      paragraphs: [
        "Most coding tools cannot reliably crawl a live page mid-chat. A bare URL or “convert this site to React + Tailwind” produces generic card grids, invented stats, and class names that ignore the reference hierarchy. A LinkToPrompt export freezes **what the public HTML actually shows**—nav labels, section order, button verbs—so your stack line (“Next.js App Router, TypeScript, Tailwind CSS”) has something concrete to map onto.",
        "The optional full-page screenshot grounds visual weight: dense vs airy, card vs open layout, hero crop. Pair text (labels and hierarchy) with the image (spacing and look). How LinkToPrompt works end-to-end: [How it works](/how-it-works).",
        "Honest limits: LinkToPrompt reads **public HTML** only and does not fully run JavaScript-heavy apps; it does not store URLs, prompts, or screenshots server-side; OpenAI processes extracted content for the text prompt; screenshots are not sent to OpenAI by LinkToPrompt.",
      ],
      bullets: [
        "One public URL / one screen per first React + Tailwind pass",
        "Edited LinkToPrompt markdown as evidence; your stack on top",
        "Optional full-page screenshot for spacing and visual weight",
        "Replace third-party logos, trademarks, and distinctive branding before you ship",
      ],
    },
    {
      heading: "Step-by-step: public URL → React + Tailwind prompt + screenshot",
      paragraphs: [
        "**1. Pick one public screen.** Prefer a marketing, docs, or landing URL where headings and CTAs appear in the initial HTML. Heavy client-rendered shells may extract thinly.",
        "**2. Generate in LinkToPrompt.** Open [/#tool](/#tool). Mode: **Rebuild this web app** for regions and CTAs, and/or **Copy the design** for color/type roles you will express as Tailwind tokens or CSS variables. Target: **Cursor**, **v0**, **Lovable**, **Bolt**, **ChatGPT**, **Claude**, or **generic**. Keep the optional screenshot enabled.",
        "**3. Edit into a React + Tailwind brief.** Prepend stack lines: “Next.js App Router, TypeScript, Tailwind CSS v4 (or your version), pnpm.” Name file boundaries (`app/page.tsx`, `components/hero.tsx`). List **non-goals** (no auth, mock data only). Download the screenshot when it appears.",
        "**4. Paste into your AI tool.** Attach the screenshot when the tool accepts images. Ask for a short component plan first, then implementation. Iterate with checklists (“H1 string matches prompt,” “primary CTA verb unchanged,” “utility classes match spacing notes”) rather than “make it prettier.”",
      ],
    },
    {
      heading: "Rebuild vs Design mode for React + Tailwind",
      paragraphs: [
        "**Rebuild** locks section order, nested regions, and CTA strings—ideal when you will map each band to a React component. **Design** inventories colors, font roles, radius, and spacing rhythm—ideal when you will define Tailwind theme tokens or `@theme` variables before coding UI.",
        "Many teams merge both exports into one `references/page-spec.md`: Rebuild sections under “IA,” Design under “Tokens,” then a one-line stack header. If you only need one band (navbar or hero), carve it out first with [Copy a UI section from any website with AI](/blog/copy-ui-section-from-website-ai).",
      ],
    },
    {
      heading: "Pair the text prompt with the screenshot in each tool",
      paragraphs: [
        "**Cursor:** Save `references/page-spec.md` and `references/page.png`, @-mention both, require Tailwind utility classes (or token classes) and named components. Acceptance checks against the prompt’s labels.",
        "**v0:** Paste a short stack line + trimmed Rebuild/Design block; attach the image; ask for one screen export you can drop into a Next.js repo.",
        "**Lovable / Bolt:** Lead with “single screen, React + Tailwind-style utility UI, mock data only.” Attach the image when available. Moving a preview into App Router later: [Lovable.dev to Next.js](/blog/lovable-to-nextjs-prompt).",
        "**ChatGPT / Claude:** Paste the cleaned markdown; attach the screenshot if the chat supports images. Ask for component tree + Tailwind class strategy before full file dumps. Spec stop conditions: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Caveats before you ship the rebuild",
      paragraphs: [
        "Extraction is **public HTML only**—SPAs and authenticated apps may yield thin briefs; add missing regions manually. Always **replace third-party copy and branding** before any public deploy. The **screenshot is optional**; never block on capture failure.",
        "Do not invent testimonials, metrics, or awards. Prefer regenerating from LinkToPrompt when the live reference changes instead of stacking contradictory chat turns. More agent handoffs: [Clone with GitHub Copilot](/blog/clone-website-with-github-copilot). Open [LinkToPrompt](https://www.linktoprompt.com/) or [/#tool](/#tool) to generate a React + Tailwind prompt now.",
      ],
    },
  ],
  faq: [
    {
      question: "How do I convert a website URL to React and Tailwind with AI?",
      answer:
        "Paste a public URL into LinkToPrompt, generate a Rebuild and/or Design prompt plus optional full-page screenshot, prepend your Next.js + Tailwind stack and file boundaries, then paste into Cursor, v0, Lovable, Bolt, ChatGPT, or Claude and iterate against label checklists.",
    },
    {
      question: "Should I use Rebuild or Copy the design for Tailwind code?",
      answer:
        "Use Rebuild for section order, components, and CTAs. Use Copy the design for colors, type roles, and spacing you will map to Tailwind theme tokens. Many teams merge both into one reference file.",
    },
    {
      question: "Do I need the full-page screenshot to generate React + Tailwind code?",
      answer:
        "No. The text prompt is generated from public HTML on its own. The optional screenshot helps with spacing and visual weight. If capture fails, continue with the text prompt.",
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
