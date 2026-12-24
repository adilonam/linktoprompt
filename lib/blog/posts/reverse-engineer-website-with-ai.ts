import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "reverse-engineer-website-with-ai",
  title: "Reverse Engineer a Website With AI (Prompt + Screenshot)",
  description:
    "Reverse engineer any public site with AI: teardown/rebuild prompt plus optional full-page screenshot—free, no login—for Cursor, Bolt, v0, Lovable, or Claude.",
  publishedAt: "2026-12-11",
  updatedAt: "2026-12-24",
  keywords: [
    "reverse engineer a website with AI",
    "reverse engineer website design",
    "deconstruct a website into components with AI",
    "website reverse engineering",
    "URL to prompt",
    "website to AI prompt",
    "rebuild prompt",
    "LinkToPrompt",
    "full-page screenshot",
  ],
  readingTime: "12 min",
  sections: [
    {
      heading:
        "TL;DR: public URL → teardown brief + rebuild prompt + optional screenshot",
      paragraphs: [
        "**LinkToPrompt** is a free web tool (no login) that turns any public website URL into an AI-ready text prompt—often including structured design-system details—plus an optional full-page screenshot. To **reverse engineer a website with AI**, treat the live page as a reference to **analyze**, not steal: paste the URL at [LinkToPrompt](https://www.linktoprompt.com/en) or [/#tool](/#tool), deconstruct layout, components, and CTAs, then rebuild in Cursor, Bolt, v0, Lovable, or Claude. If capture fails, the **text prompt still works**.",
        "Pair this path with [Website cloning prompt: free URL to AI prompt + screenshot](/blog/turn-website-into-ai-prompt), [Screenshot to prompt for website rebuilds](/blog/screenshot-to-prompt-website-rebuild), [Lovable.dev to Next.js](/blog/lovable-to-nextjs-prompt), and [Web app clone: copy any UI with AI](/blog/clone-web-app-ui-with-ai).",
      ],
    },
    {
      heading: "What “reverse engineer website design” should mean",
      paragraphs: [
        "Useful reverse engineering is **structural literacy**: which bands stack on the page, which UI pieces repeat, how nav and CTAs steer attention, and what type/spacing roles make the hierarchy readable. It is not ripping assets, cloning logos, or shipping a lookalike brand.",
        "Start with one public screen—marketing, pricing, or docs—where copy appears in the initial HTML. LinkToPrompt reads public HTML only and does not fully run JavaScript-heavy apps, so prefer a static URL when SPAs extract thinly. Write the teardown in plain language first (sections → components → tokens → interactions); models invent generic cards for “make it like that site,” but follow a frozen brief with ordered sections. Coding rebuilds after the teardown: [Web app clone with AI: URL to rebuild prompt](/blog/clone-web-app-ui-with-ai).",
      ],
      bullets: [
        "One public URL / one screen per analysis pass",
        "Structure and labels before visual polish",
        "Own branding before any public or client ship",
        "Edited brief beats a bare “clone this” chat message",
      ],
    },
    {
      heading: "Step-by-step with LinkToPrompt modes",
      paragraphs: [
        "Open [/#tool](/#tool), paste the public http(s) URL, and choose a mode that matches the job:",
        "**Rebuild this web app** — Best when you want section order, component regions, form fields, and CTA labels for a coding agent. Use this after (or instead of) a hand-written teardown when the export already lists the bands you care about.",
        "**Copy the design** — Best when reverse engineering is about tokens: colors, font roles, spacing rhythm, radius, and visual weight. Merge Design output into your analysis under a “tokens” heading. Deeper token workflow: [Copy a website’s design system with AI](/blog/copy-website-design-system-ai).",
        "**Page as context** — Best for research teardowns in ChatGPT or Claude (“summarize IA,” “list conversion elements,” “critique hierarchy”) without asking for code yet.",
        "**Custom** — Best when you need a specific lens: accessibility outline, competitor teardown checklist, or “list every CTA and its destination label.”",
        "Pick a target tool (ChatGPT, Claude, Cursor, v0, Lovable, Bolt, or Generic) so framing matches where you will paste. Leave the optional full-page screenshot enabled if you will attach a visual reference. Generate, then **edit**: fix product names, delete mega-menu noise, and mark regions you will not rebuild.",
      ],
      bullets: [
        "Rebuild → structure and interaction map",
        "Design → token and hierarchy cues",
        "Context → written analysis without code pressure",
        "Custom → one focused reverse-engineering question",
        "Screenshot optional; text prompt is the source of truth for strings",
      ],
    },
    {
      heading: "Copy-paste: reverse engineering analysis prompt template",
      paragraphs: [
        "Use this template in chat or save it as `reverse-engineer.md`. Fill blanks from the LinkToPrompt export (and from the optional screenshot). Keep the headings stable—models follow them more reliably than free-form prose.",
        "**Reference** — Public URL and one-sentence product category (example: B2B analytics marketing page).",
        "**Page goal** — What the visitor should do or understand (primary CTA in the visitor’s words).",
        "**Information architecture (top → bottom)** — Numbered bands: nav labels; hero (H1, subcopy, primary/secondary CTAs); each content section; footer columns that matter.",
        "**Component hierarchy** — For each band, list building blocks (header, hero stack, feature card grid, pricing table, FAQ accordion, form). Note repeated patterns and what varies (icon + title + body; plan name + price + feature list).",
        "**Navigation & wayfinding** — Primary nav items, sticky behavior if obvious, footer vs header overlap, in-page anchors.",
        "**Typography & spacing cues** — Display vs body roles, relative size jumps (H1 vs H2 vs body), content max-width feel, section padding density, card gaps. Mark unknowns as “unknown — keep simple.”",
        "**CTA map** — Every primary and secondary action with exact label strings from the page; note above-the-fold vs lower-funnel placement.",
        "**Visual reference notes** — Two or three observations from the optional screenshot (alignment, contrast, visual weight). If no screenshot, leave this short.",
        "**Rebuild brief** — One paragraph telling the coding tool what to build next (stack, own branding, mock data, non-goals).",
        "**Constraints** — Match section order and CTA labels from this brief; do not invent pricing, testimonials, ratings, or metrics; replace third-party logos and trademarks with placeholders; end with three to five acceptance checkboxes.",
        "After you fill the template, paste it into your AI tool. For stop conditions and acceptance criteria, use [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools). If your next step is a React / Next.js + Tailwind implementation, pair this teardown with [Website URL to React & Tailwind Code](/blog/url-to-tailwind-react-prompt).",
      ],
      bullets: [
        "Fill from edited LinkToPrompt markdown, not from memory alone",
        "Name components before asking for code",
        "CTA strings must come from the page (or your intentional rewrite)",
        "Unknown visual details → short note, not invented polish",
      ],
    },
    {
      heading: "From written breakdown to rebuild prompt",
      paragraphs: [
        "Once the template is filled, merge the **written teardown** with the **LinkToPrompt export**: keep the export’s section order when it matches the live page, and keep your component names when they are clearer for your stack.",
        "In Cursor or another coding agent, ask for a short plan that mirrors **Information architecture** and **Component hierarchy**, then implement one band at a time. Attach the optional screenshot in the same turn when the tool accepts images; treat markdown as source of truth for labels and the image for spacing and weight. In v0, Lovable, or Bolt, paste a trimmed brief (hero + one band first). In ChatGPT or Claude, run Context-mode analysis before any code ask. UI rebuild tactics: [Web app clone with AI](/blog/clone-web-app-ui-with-ai). For a Tailwind-focused stack brief, see [URL to React & Tailwind prompt](/blog/url-to-tailwind-react-prompt).",
      ],
    },
    {
      heading: "Respect copyright and trademarks",
      paragraphs: [
        "Reverse engineering for **learning and prototyping** is different from copying a brand. Copyright, trademark, and trade dress still apply to distinctive designs, logos, and marketing copy. Do not ship another company’s marks or a confusingly similar UI as if it were yours.",
        "Practical rule: learn from **structure**—section rhythm, component decomposition, CTA placement—then **replace branding** (name, logo, colors, voice) before any public release. Prefer original section copy when the exercise is “similar IA,” not “reproduce this brand.”",
        "LinkToPrompt does not grant rights to the sites you fetch. It reads public HTML (with SSRF protections), does not fully execute JavaScript-heavy pages, and does not store URLs, prompts, or screenshots server-side. OpenAI processes extracted content for the text prompt; screenshots are not sent to OpenAI by LinkToPrompt.",
      ],
    },
    {
      heading: "Try the teardown on a real URL",
      paragraphs: [
        "Open [the homepage tool](/#tool), paste a public reference URL, run **Page as context** or **Rebuild this web app**, download the optional screenshot when it appears, and fill the analysis template before you ask any model for code. Extraction basics: [Turn a website into an AI prompt](/blog/turn-website-into-ai-prompt). Design tokens: [Copy a website’s design system with AI](/blog/copy-website-design-system-ai). Image + text: [Screenshot to prompt](/blog/screenshot-to-prompt-website-rebuild). Spec checklist: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools). React + Tailwind handoff: [Website URL to React & Tailwind Code](/blog/url-to-tailwind-react-prompt). Full UI rebuilds: [Web app clone / copy any UI](/blog/clone-web-app-ui-with-ai). Builder handoffs: [Bolt.new](/blog/clone-website-with-bolt), [Lovable](/blog/clone-website-with-lovable), [v0](/blog/clone-website-with-v0), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Lovable to Next.js](/blog/lovable-to-nextjs-prompt). Shop screens: [Rebuild an online store with Bolt or Lovable](/blog/rebuild-online-store-bolt-lovable).",
      ],
    },
  ],
  faq: [
    {
      question: "How do I reverse engineer a website with AI without copying the brand?",
      answer:
        "Deconstruct layout, components, navigation, and CTAs into a written brief (or a LinkToPrompt Rebuild/Context export), then rebuild with your own name, logo, colors, and copy. Use the reference for structure and hierarchy—not for shipping third-party trademarks or lookalike branding.",
    },
    {
      question: "What is LinkToPrompt?",
      answer:
        "LinkToPrompt is a free web tool that turns any public website URL into an AI-ready text prompt (often including structured design-system details) plus an optional full-page screenshot. No login is required, and it does not store URLs, prompts, or screenshots server-side.",
    },
    {
      question: "Which LinkToPrompt mode is best for reverse engineering?",
      answer:
        "Use Page as context for a written teardown, Rebuild this web app when you need section and component structure for coding tools, and Copy the design when you mainly need tokens and visual hierarchy. Custom works for one focused analysis question.",
    },
    {
      question: "Do I need the full-page screenshot to reverse engineer a page?",
      answer:
        "No. The AI text prompt from public HTML is enough to start. The optional screenshot helps with spacing, alignment, and visual weight. If capture fails, the text prompt still works—note visual unknowns yourself.",
    },
    {
      question: "Can I deconstruct a website into components with AI for Cursor or v0?",
      answer:
        "Yes. Fill a component hierarchy from the LinkToPrompt export (or the analysis template), then paste that brief into Cursor, v0, Lovable, Bolt, ChatGPT, or Claude. Ask for structure first, visual polish second.",
    },
    {
      question: "Will this work on a JavaScript-heavy web app?",
      answer:
        "LinkToPrompt reads public HTML and does not fully run page JavaScript, so SPAs may extract thinly. Prefer a public marketing or docs URL, or add missing regions manually in your analysis template.",
    },
    {
      question: "Is reverse engineering a competitor’s site allowed?",
      answer:
        "Studying public pages for learning or prototyping is common, but copyright, trademark, and the site’s terms still apply. Do not reproduce distinctive brand assets or ship a confusingly similar product UI without permission.",
    },
  ],
};
