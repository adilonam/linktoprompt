import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "copy-website-design-system-ai",
  title: "Copy Website Colors, Fonts & Design Tokens With AI (+ Screenshot)",
  description:
    "Turn any public URL into a structured AI design-system prompt—overview, light/dark color tokens, typography, spacing, elevation, shapes, motion—plus an optional full-page screenshot for Tailwind or CSS variables.",
  publishedAt: "2026-12-02",
  updatedAt: "2026-12-22",
  keywords: [
    "design system",
    "design tokens",
    "copy website colors fonts",
    "Tailwind theme",
    "CSS custom properties",
    "light dark color tokens",
    "copy website design",
    "AI design system prompt",
    "LinkToPrompt",
    "full-page screenshot",
  ],
  readingTime: "12 min",
  sections: [
    {
      heading: "Short answer: copy website colors, fonts, and design tokens from a URL",
      paragraphs: [
        "To **copy a website’s design system with AI**, paste a public URL into [LinkToPrompt](https://www.linktoprompt.com/) (or [/#tool](/#tool)) in **Copy the design** mode. You get an AI-ready prompt with a **structured design-system block**—overview (brand personality, audience, design style), **light and dark color tokens**, typography roles, layout/spacing, elevation, shapes, motion, voice, and component notes—plus an **optional full-page screenshot** for visual grounding. Screenshots alone hide token roles behind lighting and compression; the text prompt freezes editable token candidates before Tailwind or CSS variables implement them.",
        "If the screenshot is unavailable, the **text prompt still works**. Extraction reads public HTML and style hints available without full browser execution; treat output as a **draft token file**, not authoritative brand guidelines from the site owner.",
        "Need static markup instead of tokens-only? See [URL to HTML & CSS prompt](/blog/url-to-html-css-prompt). For structure rebuilds, pair with [Web app clone: copy any UI with AI](/blog/clone-web-app-ui-with-ai) or [landing page prompts](/blog/rebuild-landing-page-prompt). Spec checklist: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "What LinkToPrompt’s Design mode actually outputs",
      paragraphs: [
        "Design mode asks the model for a single paste-ready prompt that is primarily a **technical design-system specification** grounded in extracted site signals (CSS colors, fonts, headings, layout, copy). When static HTML has limited CSS, it still derives coherent production-ready tokens from available cues—theme-color, brand mood, typography hints—without inventing fake product claims, stats, or testimonials.",
        "The structured block typically includes:",
      ],
      bullets: [
        "Overview — brand personality, target audience, design style",
        "Colors — brief palette notes plus light and dark token tables (primary, surfaces, on-surface, outline, inverse, and related roles)",
        "Typography — font pairing notes plus roles such as display, headline, title, body, label, and mono sizes with family, size, weight, line-height, and letter-spacing",
        "Layout & spacing — container/grid notes plus a spacing scale (gutters, card padding, section, page margin)",
        "Elevation & depth — shadow/elevation language for surfaces, cards, and overlays",
        "Shapes — radius steps (sm through full)",
        "Motion — micro-interaction tokens (duration, delay, easing)",
        "Voice & content strategy — tone, capitalisation, action-label patterns",
        "Components — nav, hero, buttons, inputs, cards, forms, footer, and similar with concrete style notes",
      ],
    },
    {
      heading: "From the design-system block to a token table",
      paragraphs: [
        "Open the Design mode markdown and map values into **semantic names** you own: `color-primary`, `color-text-muted`, `surface-elevated`, `radius-card`, `font-display`, `font-body`. Prefer role names over raw hex alone.",
        "Use the typography yaml as a **type ramp** starting point. If a size is uncertain, note “infer from h1/h2 hierarchy only; do not invent a full modular scale.”",
        "Ask the model to **implement tokens first, components second**—prevents one-off margins on every section. For structural rebuilds that must match layout, continue with [Clone a web app UI with AI](/blog/clone-web-app-ui-with-ai) or [rebuild landing page prompts](/blog/rebuild-landing-page-prompt).",
      ],
    },
    {
      heading: "Prompting Tailwind, CSS variables, or plain HTML/CSS",
      paragraphs: [
        "Ask the agent to output `tailwind.config` / `@theme` extensions **or** a `globals.css` `:root` table **sourced from the Design block**. Require utilities and component rules to reference variables, not scattered hex literals.",
        "Building a static page? Point the same Design export at [URL to HTML & CSS prompt](/blog/url-to-html-css-prompt) and require CSS custom properties for every color and type role.",
        "Include **contrast notes**: “primary on white must meet WCAG AA for body text; if not, darken primary in tokens.” Models rarely self-check contrast unless asked.",
        "When starting from any URL, [Turn a website into an AI prompt](/blog/turn-website-into-ai-prompt) explains mode selection. Builder handoffs: [website to Lovable, Bolt or v0](/blog/website-to-lovable-bolt-v0-prompt).",
      ],
    },
    {
      heading: "Light/dark surfaces, states, and components",
      paragraphs: [
        "LinkToPrompt’s color section commonly includes **both light and dark** role tables. If you only need light for v1, say so explicitly; otherwise ask the agent to wire `prefers-color-scheme` or a class-based dark theme from the dark tokens.",
        "Brand perception lives in **interaction states**. Extend the prompt with hover, focus ring, disabled opacity, and error styles using semantic tokens (`color-danger`, `ring-danger`) rather than hard-coded reds.",
        "Separate **patterns** from **branded skin**: request neutral component names (`MarketingHero`, `PricingTable`) and your own brand colors unless you have rights to clone the reference brand. Document what you intentionally did not copy.",
      ],
    },
    {
      heading: "Pair the design prompt with the screenshot",
      paragraphs: [
        "Download the optional full-page screenshot when it appears and attach it beside the Design markdown. Text locks token roles; the image locks visual weight (airy vs dense, glass vs flat). If capture fails, continue with the text prompt alone.",
        "Visual rebuild pairing: [Screenshot to prompt for website rebuilds](/blog/screenshot-to-prompt-website-rebuild). Free capture notes: [Full-page website screenshot](/blog/full-page-website-screenshot-free).",
      ],
    },
    {
      heading: "Maintenance and drift",
      paragraphs: [
        "Websites change CSS often. Record the URL and date in your token file header. Regenerate Design mode output when the reference refreshes and diff hex and font changes.",
        "Keep prompts modular: `tokens.md`, `components.md`, `pages.md`. Add verification steps from [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools). Hand tokens to [Cursor](/blog/clone-website-with-cursor) or [GitHub Copilot](/blog/clone-website-with-github-copilot) the same way you would a rebuild brief.",
        "Open [LinkToPrompt](https://www.linktoprompt.com/) or [/#tool](/#tool) to generate a design-system prompt now.",
      ],
    },
  ],
  faq: [
    {
      question: "What design-system details does LinkToPrompt generate?",
      answer:
        "Design mode produces a structured specification that commonly includes overview (brand personality, audience, design style), light and dark color tokens, typography roles, layout and spacing, elevation, shapes, motion, voice/content strategy, and component style notes—grounded in extracted public HTML signals.",
    },
    {
      question: "How do I copy website colors and fonts with AI?",
      answer:
        "Paste a public URL into LinkToPrompt in Copy the design mode, edit the design-system block into your token names, optionally attach the full-page screenshot, then ask Tailwind, CSS variables, or plain HTML/CSS tooling to implement tokens before components.",
    },
    {
      question: "Does Design mode see computed CSS from JavaScript themes?",
      answer:
        "No. It works from the initial HTML and styles available without full browser execution. Complex themes may need manual DevTools notes added to the prompt.",
    },
    {
      question: "Does LinkToPrompt give both a design prompt and a screenshot?",
      answer:
        "Yes. Design mode produces an AI-ready text prompt from public HTML, and an optional full-page screenshot appears beside it when capture succeeds. If the screenshot fails, the text prompt still works.",
    },
    {
      question: "Can I use the design prompt for plain HTML and CSS?",
      answer:
        "Yes. Map the Design block to CSS custom properties and semantic HTML. See the URL to HTML & CSS prompt guide for a static stack header that pairs with the same export.",
    },
    {
      question: "Will extracted colors match production exactly?",
      answer:
        "Not always. Anti-aliasing, image overlays, and missing stylesheets cause drift. Use extraction as a starting point and verify on your target backgrounds.",
    },
    {
      question: "Should I combine Design and Rebuild modes?",
      answer:
        "For full page reproduction, yes. Design handles look and tokens; Rebuild handles section structure and CTAs.",
    },
    {
      question: "Does LinkToPrompt save my design prompts?",
      answer:
        "It is designed not to store URLs or generated results server-side. Save tokens in your repo or design tool.",
    },
  ],
};
