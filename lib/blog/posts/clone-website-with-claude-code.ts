import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "clone-website-with-claude-code",
  title: "Clone a Website With Claude Code or Windsurf",
  description:
    "Clone a website with Claude Code or Windsurf: turn a public URL into a prompt + screenshot, then rebuild layout for your own project.",
  publishedAt: "2026-12-08",
  updatedAt: "2026-12-10",
  keywords: [
    "clone website with Claude Code",
    "clone website with Windsurf",
    "Claude Code prompt",
    "Windsurf prompt",
    "URL to prompt",
    "website to prompt",
    "web app clone",
    "LinkToPrompt",
    "full-page screenshot",
  ],
  readingTime: "12 min",
  sections: [
    {
      heading: "Why Claude Code and Windsurf need a frozen page brief",
      paragraphs: [
        "Asking Claude Code or Windsurf’s Cascade to “clone this website” from a bare URL often stalls: the agent may not fetch the live page the way you expect, or it invents layout and copy. A clearer path is **URL → structured prompt (+ optional full-page screenshot) → agent**, so the model gets frozen labels, section order, and visual cues before it edits your repo.",
        "[LinkToPrompt](https://www.linktoprompt.com/) is built for that handoff. Paste a **public http(s) URL** into [the homepage tool](/#tool), choose **Rebuild** (or **Design**), set a coding-oriented target (Claude or Generic work well), and generate. You get an AI-ready text prompt from public HTML via OpenAI, plus an optional full-page screenshot you can download. Screenshots are **not** sent to OpenAI by LinkToPrompt. If the image is unavailable, the **text prompt still works**.",
        "This guide is for Claude Code and Windsurf. For Cursor file @-mentions, see [How to clone a website with Cursor](/blog/clone-website-with-cursor). For GitHub Copilot agent mode, see [How to clone a website with GitHub Copilot](/blog/clone-website-with-github-copilot). For Windsurf Cascade or Replit Agent alone, see [Clone a website with Windsurf or Replit Agent](/blog/clone-website-with-windsurf-replit-agent). For a reusable skeleton, see [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template). For multi-tool UI tactics, see [Web app clone with AI: URL to rebuild prompt](/blog/clone-web-app-ui-with-ai).",
      ],
    },
    {
      heading: "Copyright and scope: rebuild layout, not brand assets",
      paragraphs: [
        "Treat the reference as **inspiration for structure**—section order, hierarchy, and interaction patterns—for your own product. Do not ship another company’s logos, trademarks, proprietary illustrations, or verbatim marketing claims as if they were yours.",
        "In practice: replace brand names and CTA product claims with your copy; keep third-party assets out of production; and use mock data instead of scraping private or authenticated content. LinkToPrompt only reads **public HTML** and does not grant rights to reuse the reference site.",
        "If you are learning layout systems, rebuild one screen at a time and document what you changed. That habit also keeps agents from “pixel-perfect clone” mode when you only needed a starting composition.",
      ],
      bullets: [
        "Rebuild layout and information architecture for your project",
        "Swap in your branding, copy, and imagery before shipping",
        "Skip paywalled, login-only, or non-public pages",
        "One public URL per first agent pass",
      ],
    },
    {
      heading: "Step-by-step: URL to prompt + screenshot",
      paragraphs: [
        "**1. Pick one public screen.** Choose a marketing page, docs page, or simple landing URL where headings and CTAs appear in the initial HTML. Heavy client-rendered shells may extract thinly because LinkToPrompt does not fully run page JavaScript.",
        "**2. Generate in LinkToPrompt.** Open [/#tool](/#tool). Mode: **Rebuild this web app** for regions and CTAs, or **Copy the design** for colors and type. Target: **Claude** or **Generic**. Keep the optional screenshot enabled if you plan to attach an image in the agent chat.",
        "**3. Edit the markdown.** Fix product names, trim noisy footer/legal lines, add stack constraints (“Next.js App Router, TypeScript, Tailwind”), and list **non-goals** (no auth, mock data only). Save as `references/page-spec.md` in your repo.",
        "**4. Save the screenshot when it appears.** Download the full-page image (for example `references/page.png`). If capture fails, continue with the text prompt and note visual unknowns yourself—prompt generation does not depend on the screenshot.",
        "**5. Brief the agent.** In Claude Code or Windsurf Cascade, attach or paste the markdown (and the image when the tool accepts images). Ask for a short plan that maps regions to files, then implement. Structure first, polish second.",
      ],
      bullets: [
        "Edited markdown in git beats a one-off chat paste",
        "Explicit non-goals stop surprise backends",
        "Acceptance checks tied to strings in the prompt",
        "Screenshot optional; text is the core deliverable",
      ],
    },
    {
      heading: "Copy-paste prompt template for Claude Code or Windsurf",
      paragraphs: [
        "Paste this block after your cleaned LinkToPrompt export (or merge the export under the “Reference spec” heading). Adjust paths and stack to match your repo.",
        "**Goal** — Rebuild the single reference screen as a static demo with mock data for my product. Match section order and primary CTA labels from the reference spec. Do not invent pricing, testimonials, ratings, metrics, or awards.",
        "**Reference spec** — Paste the LinkToPrompt Rebuild (and optional Design token) markdown here. Treat it as normative for labels and hierarchy.",
        "**Visual reference** — If `references/page.png` is attached, use it for spacing, alignment, and visual weight only. Prefer text strings from the markdown when they disagree with OCR guesses.",
        "**Files to create or update** — List concrete paths (example: `app/page.tsx`, `components/hero.tsx`, `components/site-header.tsx`, `lib/mock-data.ts`). Prefer small components per visual band.",
        "**Stack** — Name framework, language, styling, and package manager. Example: Next.js App Router, TypeScript, Tailwind CSS, pnpm.",
        "**Non-goals** — No authentication, no live APIs, no payments, no copying third-party logos or trademarked wordmarks into the UI.",
        "**Process** — (1) Outline components and props, (2) implement structure and copy, (3) align spacing to the screenshot if present, (4) stop and summarize mismatches against the acceptance list.",
        "**Acceptance checklist** — Primary nav labels match the spec; hero H1 and primary CTA match the spec; section count and order match; no invented stats or testimonials; own branding only.",
        "For a longer skeleton with tokens and interactions headings, use [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template). For engineering stop conditions, see [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Claude Code: how to brief the agent",
      paragraphs: [
        "Open your project in Claude Code. Prefer putting `references/page-spec.md` (and `references/page.png` when available) in the repo so you can point the agent at stable paths instead of re-pasting every turn.",
        "Start with a plan-only message: “Read `references/page-spec.md`. Propose files and component boundaries. Do not write code yet.” Confirm the plan, then ask for implementation. Follow-ups should be surgical—“match the H1 string in the spec,” “tighten the hero gap to match the screenshot”—not “redo the whole page.”",
        "If your Claude Code setup supports images, attach the full-page screenshot in the same turn as the first implementation request. Tell it the markdown wins for copy; the image wins for spacing and weight.",
        "LinkToPrompt target **Claude** shapes framing toward chat-friendly instructions; you can still edit the export. Target **Generic** if you want neutral wording. Either way, your stack and non-goals lines in the template matter more than the preset label.",
      ],
    },
    {
      heading: "Windsurf Cascade: how to brief the agent",
      paragraphs: [
        "In Windsurf, open the repo and use Cascade with the same artifacts: the cleaned markdown and optional screenshot. Ask Cascade to read `references/page-spec.md` first and list the components it will create.",
        "Keep writes scoped: one screen, named files, mock fixtures that reuse strings from the spec. When Cascade drifts into new product features, reply with the acceptance checklist and the non-goals block from the template.",
        "If Cascade cannot attach images in your session, copy two or three visual notes from the screenshot into bullets (content width feel, card density, hero crop) under a “Visual notes” heading in the markdown. Text alone is enough to start; see also [Free full-page website screenshot from any URL](/blog/full-page-website-screenshot-free) for browser-native capture options.",
        "Windsurf and Claude Code both benefit from the same discipline: freeze the reference, edit it once, then iterate with diffs. Browse more workflows on the [Blog](/blog).",
      ],
    },
    {
      heading: "Review checklist before you call the rebuild done",
      paragraphs: [
        "Compare **information architecture** first: same primary nav labels, same section order, same heading levels as the cleaned prompt. Then check visual hierarchy against the screenshot on a desktop width you named in the brief.",
        "Delete invented business copy—fake stats, awards, or testimonials. Public HTML is your allowed source for reference strings unless you replace them with your own product voice.",
        "Confirm you are not shipping third-party brand assets. Swap logos and trademarked names before any public deploy.",
        "Honest product limits to remember: LinkToPrompt reads public HTML only; does not fully run JavaScript-heavy pages; does not store URLs, prompts, or screenshots server-side; OpenAI processes extracted content for the text prompt; screenshots are not sent to OpenAI by LinkToPrompt. For why text and screenshot pair well, see [Screenshot to prompt for website rebuilds](/blog/screenshot-to-prompt-website-rebuild).",
      ],
    },
  ],
  faq: [
    {
      question: "Can Claude Code or Windsurf just open the live URL instead?",
      answer:
        "You can paste a URL into chat, but agents still need a reliable page description. LinkToPrompt turns a public URL into an edited markdown brief (and optional screenshot) you can version in git and reuse across sessions.",
    },
    {
      question: "Does the screenshot have to succeed?",
      answer:
        "No. LinkToPrompt generates the text prompt even when the screenshot is unavailable. Attach the image when you have it; otherwise proceed with text and note visual gaps yourself.",
    },
    {
      question: "Which LinkToPrompt mode should I use?",
      answer:
        "Use Rebuild for structure and CTAs; Design for tokens and visual hierarchy. Many teams run both and merge the sections into one reference file before prompting Claude Code or Windsurf.",
    },
    {
      question: "Will this work on a JavaScript-heavy SPA?",
      answer:
        "LinkToPrompt reads public HTML and does not fully execute page JavaScript, so SPAs may extract thinly. Prefer a static marketing or docs URL, or add missing regions manually before you brief the agent.",
    },
    {
      question: "Is it okay to copy another site’s branding?",
      answer:
        "No. Use the workflow to rebuild layout and structure for your own project or for learning. Replace logos, trademarks, and distinctive brand assets with your own unless you have permission.",
    },
  ],
};
