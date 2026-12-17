import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "rebuild-landing-page-prompt",
  title: "Landing Page Prompt for AI Coding Tools",
  description:
    "Landing page prompt for AI tools: section map, CTAs, and acceptance checks. Start from a public URL for structure—plus an optional full-page screenshot.",
  publishedAt: "2026-12-02",
  updatedAt: "2026-12-17",
  keywords: [
    "landing page prompt",
    "prompt for landing page",
    "landing page rebuild prompt",
    "rebuild landing page",
    "landing page",
    "rebuild",
    "AI prompt",
    "conversion",
    "marketing site",
    "LinkToPrompt",
    "full-page screenshot",
  ],
  readingTime: "11 min",
  sections: [
    {
      heading: "Short answer: landing page prompt / prompt for landing page rebuilds",
      paragraphs: [
        "A **landing page prompt** (or **prompt for landing page** rebuilds) tells an AI coding tool the conversion map—primary CTA, section order, proof blocks, and acceptance checks—so it does not invent a generic hero-plus-three-columns layout. Start from a real reference URL when you need extraction: [LinkToPrompt](https://www.linktoprompt.com/) in **Rebuild** mode (or [the homepage tool](/#tool)) pulls section order, headlines, bullets, and button labels from public HTML into an AI-ready text prompt, plus an **optional full-page screenshot**; pair that with your own “sacred vs decorative” notes. If capture fails, the **text prompt still works**.",
        "A landing page is not a generic homepage. It has a **single primary action**, supporting proof, and a narrative arc: problem, solution, credibility, objection handling, CTA. Spell that arc out, or the model will fill gaps with template patterns.",
        "If you have not converted a URL before, read [Turn a website into an AI prompt](/blog/turn-website-into-ai-prompt). Modernizing your **own** outdated site (keep IA, refresh UI)? See [Redesign your website with AI](/blog/redesign-website-with-ai-prompt)—this landing-page article is about conversion structure, not a full brand refresh. Prefer a product-spec brief before UI code? See [Website to PRD: product spec prompt for AI builders](/blog/website-to-prd-prompt). Prefer a structure teardown first? See [How to reverse engineer a website with AI](/blog/reverse-engineer-website-with-ai). Only need the hero or pricing band—not the full landing? See [Copy a UI section from any website with AI](/blog/copy-ui-section-from-website-ai). For a reusable multi-section **clone prompt** skeleton, see [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template). Rebuilding a storefront instead of a marketing landing? See [Rebuild an online store with Bolt or Lovable](/blog/rebuild-online-store-bolt-lovable). Converting a Lovable/Bolt/v0 preview into App Router? See [Lovable.dev to Next.js: AI prompt workflow](/blog/lovable-to-nextjs-prompt). Spec discipline: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools). Pasting into Gemini? See [Clone a website with Gemini](/blog/clone-website-with-gemini). For GitHub Copilot agent handoff, see [How to clone a website with GitHub Copilot](/blog/clone-website-with-github-copilot). This article focuses on the landing-page rebuild layer on top of extraction.",
      ],
    },
    {
      heading: "Inventory sections before you prompt",
      paragraphs: [
        "Walk the reference top to bottom and label bands: hero, social proof, feature grid, comparison table, pricing teaser, FAQ, footer CTA. Note **primary and secondary CTAs** with exact button text from the extracted markdown.",
        "Mark dynamic or misleading pieces: rotating testimonials you will replace with placeholders, counters that imply live metrics, embeds that need stub components. LinkToPrompt reads static HTML and does not execute rich widgets; you must describe replacements.",
        "Decide responsive behavior in prose: stack feature cards at `md`, sticky nav yes/no, mobile CTA bar. Landing fidelity breaks on phones first; say so explicitly.",
      ],
      bullets: [
        "Primary CTA text and target (section anchor or route)",
        "Secondary CTA and where it appears",
        "Proof elements: logos, quotes, stats—label which are placeholders",
        "Legal: privacy link, cookie note if required in your jurisdiction",
      ],
    },
    {
      heading: "Prompt skeleton that coding tools understand",
      paragraphs: [
        "Open with **stack and scope**: “Next.js, Tailwind, one page, no CMS, no auth.” Follow with **non-goals**: blog, docs search, internationalization.",
        "Insert the LinkToPrompt rebuild block under `## Reference content`. Add `## Layout rules`: max width, section vertical rhythm, image aspect ratios for hero and logo strip.",
        "Add `## Acceptance criteria` as checkboxes: “Hero H1 matches reference string,” “Primary CTA uses verb X,” “FAQ has N questions with accordion.” Criteria turn subjective “make it nice” into reviewable tasks—expanded in [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
        "For visual tokens without retyping CSS, append a short Design mode excerpt or see [Copy a website’s design system with AI](/blog/copy-website-design-system-ai) for a token paragraph you can reuse.",
      ],
    },
    {
      heading: "Hero, proof, and objection blocks",
      paragraphs: [
        "Hero sections carry **headline, subhead, primary CTA, and visual anchor**. In the prompt, restate each string and describe the visual anchor type: product screenshot, illustration, or abstract gradient—not just “image on the right.”",
        "Social proof bands may mix logos, star ratings, and quotes. Specify which elements use placeholder assets you will replace later. Static extraction often lists alt text without image URLs; note dimensions or aspect ratio for layout.",
        "Objection handling might live in FAQ, comparison table, or guarantee strip. Tie each objection to a section id so follow-up edits target the right band.",
        "Pricing teasers on landing pages sometimes link to a separate `/pricing` route. Decide in scope whether pricing is on-page or a stub link; agents otherwise inline imaginary tiers.",
      ],
      bullets: [
        "Hero: H1, subhead, CTA labels, visual type",
        "Proof: logo count, quote slots, rating UI yes/no",
        "Objections: mapped to FAQ or feature rows",
        "Pricing: on-page table versus outbound link",
      ],
    },
    {
      heading: "Copy fidelity versus original branding",
      paragraphs: [
        "You may want **structure without plagiarizing copy**. State that rule: “Match section order and component types; rewrite body copy in our voice; keep placeholder product name Acme.” Models otherwise paste competitor sentences.",
        "For your own site refresh, permit verbatim reuse of legal and pricing lines but flag anything that must track live billing.",
        "When analyzing copy in chat first, use Context mode and [Website-to-prompt for ChatGPT and Claude](/blog/website-to-prompt-chatgpt-claude) to outline tone before you code.",
      ],
    },
    {
      heading: "Common failure modes and fixes",
      paragraphs: [
        "**Inflated scope**: the model adds signup flows and dashboards. Restate single-page scope in every follow-up until done.",
        "**Shrunk FAQ**: extraction missed accordion items because they were JS-only. Paste FAQ text manually beneath the reference block.",
        '**Generic hero**: add constraints on background treatment (gradient angle, image position) from Design output or a short visual note—do not rely on “modern and clean.”',
        "**Broken mobile nav**: ask for a dedicated acceptance line: “Hamburger opens full-screen menu listing the same five links as desktop.”",
        "If the reference is an app inner page rather than marketing, pivot to [How to clone a web app UI with AI](/blog/clone-web-app-ui-with-ai) for component framing.",
      ],
    },
    {
      heading: "Performance and analytics placeholders",
      paragraphs: [
        "Landing rebuilds often need **analytics hooks** and lightweight performance defaults. Specify whether to add data attributes for event tracking without wiring a vendor, or to skip analytics entirely in v1.",
        "Image strategy affects LCP: hero image priority, lazy loading for below-fold logos, explicit width and height to reduce layout shift. Ask for these in acceptance criteria when you care about Lighthouse, not just appearance.",
        "Font loading can change perceived brand match. If Design extraction named webfonts, include `font-display` strategy and fallbacks in the stack section of the prompt.",
        "Cookie banners and consent UIs vary by region. If extraction included a banner, state whether to reproduce a static placeholder or omit consent UI until legal review.",
      ],
    },
    {
      heading: "Handoff, review, and iteration",
      paragraphs: [
        "Review in browser against the **conversion map**, not pixel diff against a competitor. Check focus order, heading hierarchy, and whether the primary CTA is reachable without scrolling on common laptop viewports.",
        "Capture a short Loom or screenshots for stakeholders; keep the prompt file in version control with the URL and fetch date in a comment header.",
        "Iteration messages should reference **acceptance criteria IDs** (“AC-3 FAQ accordion”) rather than reopening the whole spec.",
        "Rebuild prompts are living documents. When the live site changes, regenerate from LinkToPrompt and merge diffs deliberately instead of stacking contradictory instructions. Sharpen stop conditions with [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools), or hand off the same brief in [GitHub Copilot agent mode](/blog/clone-website-with-github-copilot).",
      ],
    },
  ],
  faq: [
    {
      question: "What is a landing page prompt (or prompt for landing page rebuilds)?",
      answer:
        "It is a structured brief for AI coding tools that maps conversion sections, primary and secondary CTAs, proof blocks, and acceptance checks—often started from a public URL via LinkToPrompt Rebuild mode plus an optional full-page screenshot.",
    },
    {
      question: "Should I use Rebuild or Design mode for a landing page?",
      answer:
        "Rebuild for section structure and CTAs; Design for colors, fonts, and spacing. Most rebuild projects use both outputs merged into one prompt.",
    },
    {
      question: "Does LinkToPrompt give a landing-page prompt and a screenshot?",
      answer:
        "Yes. Rebuild mode returns an AI-ready text prompt from public HTML, and an optional full-page screenshot appears beside it when capture succeeds. If the screenshot fails, the text prompt still works.",
    },
    {
      question: "Can LinkToPrompt extract pricing tables?",
      answer:
        "It extracts visible HTML text. Complex interactive pricing may be incomplete; paste table rows manually if the initial HTML is sparse.",
    },
    {
      question: "How do I prompt for SEO metadata?",
      answer:
        "Ask for title, description, and og tags in acceptance criteria. Pull initial values from extracted meta tags when present.",
    },
    {
      question: "What if the reference uses animations?",
      answer:
        "Describe motion in words (fade-in on scroll, duration) or defer animation to a second iteration after static layout passes.",
    },
    {
      question: "Do I need a component library?",
      answer:
        "State one in the stack line. Unspecified prompts often default to popular React kits that may not match your production setup.",
    },
  ],
};