import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "copy-website-design-system-ai",
  title: "Copy Website Colors & Fonts With AI (+ Screenshot)",
  description:
    "Extract colors, fonts, and spacing from any public URL into an AI design prompt plus optional full-page screenshot for Tailwind or coding agents.",
  publishedAt: "2026-12-02",
  updatedAt: "2026-12-15",
  keywords: [
    "design system",
    "design tokens",
    "Tailwind theme",
    "colors fonts spacing",
    "copy website design",
    "AI design",
    "LinkToPrompt",
    "full-page screenshot",
  ],
  readingTime: "12 min",
  sections: [
    {
      heading: "Short answer: copy website colors, fonts, and spacing from a URL",
      paragraphs: [
        "To **copy a website’s design system with AI**, paste a public URL into [LinkToPrompt](https://www.linktoprompt.com/) (or [/#tool](/#tool)) in **Design** mode. You get an AI-ready prompt that captures **roles**—primary action color, muted text, surface elevation, type scale, and spacing rhythm—plus an **optional full-page screenshot** for visual grounding. Screenshots alone hide those roles behind lighting and compression; the text prompt freezes token candidates you can edit before Tailwind or a coding agent implements them.",
        "LinkToPrompt’s Design mode reads public HTML and associated style hints—inline styles, class names, and linked CSS when present in the initial response—and organizes them into a prompt-friendly summary. If the screenshot is unavailable, the **text prompt still works**.",
        "Extraction is honest but incomplete: it does not run the full browser, does not see computed styles from complex JS themes, and does not store your URL. Treat output as a **draft token file**, not authoritative brand guidelines from the owner of the site. For structure rebuilds that must match layout, pair this file with [Web app clone: copy any UI with AI](/blog/clone-web-app-ui-with-ai) or [landing page prompt for AI coding tools](/blog/rebuild-landing-page-prompt). Moving a builder preview into App Router? See [Lovable.dev to Next.js: AI prompt workflow](/blog/lovable-to-nextjs-prompt). Spec checklist: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "From extracted hints to a token table",
      paragraphs: [
        "Open the Design mode markdown and sort values into **semantic names**: `color-primary`, `color-text-muted`, `surface-elevated`, `radius-card`, `font-display`, `font-body`. Rename hex codes you do not recognize into roles by how they are used in the HTML (buttons vs paragraphs).",
        "Build a **type ramp**: map heading tags and prominent classes to pixel or rem sizes when the extractor surfaced them. If sizes are missing, note “infer from h1/h2 hierarchy only; do not invent a full modular scale.”",
        "Spacing is often implicit in padding classes (`p-4`, `gap-8`). List the recurring values as a spacing scale proposal. Ask the model to implement tokens first, components second—prevents one-off margins on every section.",
        "For structural rebuilds that must match layout, continue with [Clone a web app UI with AI](/blog/clone-web-app-ui-with-ai) or [rebuild landing page prompts](/blog/rebuild-landing-page-prompt).",
      ],
      bullets: [
        "Semantic color names tied to usage, not raw hex alone",
        "Font stacks with fallbacks",
        "Border radius and shadow levels as discrete steps",
        "Breakpoints only if present in class names or media hints",
      ],
    },
    {
      heading: "Prompting Tailwind and CSS variables",
      paragraphs: [
        "Ask the agent to output `tailwind.config` theme extensions and a `globals.css` with `:root` variables **sourced from the token table**. Require that utilities reference variables, not scattered hex literals.",
        "Include **contrast notes**: “primary on white must meet WCAG AA for body text; if not, darken primary in tokens.” Models rarely self-check contrast unless asked.",
        "Component recipes come after tokens: “Card uses `surface-elevated`, `radius-card`, `shadow-md`, padding `space-6`.” One recipe block per component type beats vague “make cards look like the site.”",
        "When starting from any URL, [Turn a website into an AI prompt](/blog/turn-website-into-ai-prompt) explains mode selection and cleanup before you focus on tokens. If you will paste into Lovable, Bolt, or v0 next, keep tokens short and attach them after the rebuild body—see [website to Lovable, Bolt or v0 prompts](/blog/website-to-lovable-bolt-v0-prompt). Handing tokens to Gemini? See [Clone a website with Gemini](/blog/clone-website-with-gemini).",
      ],
    },
    {
      heading: "Typography and iconography",
      paragraphs: [
        "If the page loads fonts via Google Fonts link tags, the extractor may list family names. **Confirm licensing** before shipping the same families in production; substitute open alternatives in the prompt if needed.",
        "Icon sets may appear only as SVG paths or icon font classes. Tell the model which library to use (Lucide, Heroicons) or to inline SVG placeholders with `aria-hidden` where decorative.",
        "Line height and letter spacing are easy to lose. Add explicit values when you see cramped marketing headlines in the reference.",
        "For chat-only exploration of tone before implementation, run Context mode and read [Website-to-prompt for ChatGPT and Claude](/blog/website-to-prompt-chatgpt-claude).",
      ],
    },
    {
      heading: "States: hover, focus, disabled, error",
      paragraphs: [
        "Brand perception lives in **interaction states**. The initial HTML may only show default buttons and inputs. Extend the prompt with required states: hover darkening, focus ring color and offset, disabled opacity, error border and message text style.",
        "Form fields are a frequent mismatch: reference sites hide validation behind submit. Ask the agent to implement error styles using semantic tokens (`color-danger`, `ring-danger`) rather than hard-coded reds.",
        "Links need visited and active treatments if marketing copy depends on inline links in body text. One paragraph in the prompt prevents electric-blue defaults.",
        "Dark mode may not appear on the reference at all. Either declare “light only v1” or supply a minimal dark token table derived from light roles—inversion rules, not re-scraping.",
      ],
    },
    {
      heading: "Components without copying trade dress",
      paragraphs: [
        "A design system prompt should separate **patterns** from **branded skin**. Request neutral component names (`MarketingHero`, `PricingTable`) and your own brand colors in the token table unless you have rights to clone the reference brand.",
        "Document what you intentionally **did not** copy: distinctive illustrations, mascot, custom iconography. Reduces legal and product confusion later.",
        "Validate in Storybook or a style guide page before rolling tokens across an app. One sandbox route is enough for early review.",
      ],
    },
    {
      heading: "Dark surfaces and marketing gradients",
      paragraphs: [
        "SaaS landing pages often use **mesh gradients and glass panels** that do not show up as simple hex values. Describe them in the prompt as layered linear-gradients with angles, or attach a screenshot for human implementation while tokens cover solid roles.",
        "Glass effects need blur radius, background alpha, and border highlight tokens (`surface-glass`, `border-glass`). Without them, agents substitute flat gray panels.",
        "Marketing sections may break the 8px grid with oversized display type. Allow one-off spacing tokens for hero bands (`space-hero-y`) so the rest of the scale stays consistent.",
        "Video backgrounds and autoplay loops are out of scope for HTML extraction; note `HeroMedia` as a static poster image unless you provide an asset URL separately.",
      ],
    },
    {
      heading: "Maintenance and drift",
      paragraphs: [
        "Websites change CSS often. Record the URL and date in your token file header. Regenerate Design mode output when the reference refreshes and diff hex and font changes.",
        "Keep prompts modular: `tokens.md`, `components.md`, `pages.md` so you are not pasting a megaprompt into every session.",
        "Use [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools) to add verification steps: “Storybook stories exist for Button, Card, Input using only theme tokens.” Hand tokens to [GitHub Copilot agent mode](/blog/clone-website-with-github-copilot) or [Cursor](/blog/clone-website-with-cursor) the same way you would a rebuild brief.",
        "Copying a design system with AI is iterative measurement: extract hints, name roles, implement tokens, review in UI, adjust. LinkToPrompt shortens the first step; you own the semantic layer that makes the system portable.",
      ],
    },
  ],
  faq: [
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
      question: "Can I paste tokens into Figma plugins via AI?",
      answer:
        "Yes, as text. Ask chat models to format tokens as JSON or Figma Variables-compatible tables from your cleaned Design output.",
    },
    {
      question: "Will extracted colors match production exactly?",
      answer:
        "Unlikely. Anti-aliasing, image overlays, and missing stylesheets cause drift. Use extraction as a starting point and verify on your target background colors.",
    },
    {
      question: "Should I combine Design and Rebuild modes?",
      answer:
        "For full page reproduction, yes. Design handles look; Rebuild handles section structure.",
    },
    {
      question: "Does LinkToPrompt save my design prompts?",
      answer:
        "It is designed not to store URLs or generated results server-side. Save tokens in your repo or design tool.",
    },
  ],
};