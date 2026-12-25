import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "prompt-engineering-ai-coding-tools",
  title: "Prompt Engineering for AI Coding Tools",
  description:
    "Short answer: specs beat vibes—scope, stack, non-goals, and binary acceptance for Cursor, v0, Lovable, Bolt—especially after a LinkToPrompt export.",
  publishedAt: "2026-12-02",
  updatedAt: "2026-12-25",
  keywords: [
    "prompt engineering",
    "AI coding",
    "Cursor",
    "Claude Code",
    "Windsurf",
    "checklist",
    "specification",
    "LinkToPrompt",
  ],
  readingTime: "13 min",
  sections: [
    {
      heading: "Short answer: specs beat vibes for coding agents",
      paragraphs: [
        "**Short answer:** Prompt engineering for AI coding tools is **specification discipline**—not clever wording. Freeze one screen (or one route), name the stack, list non-goals, and write binary acceptance checks. Vague prompts yield demos that invent auth, databases, and copy. Start from a frozen page brief at [LinkToPrompt](https://www.linktoprompt.com/en) when you have a reference URL, then add engineering constraints on top.",
        "Quick checklist before you paste into Cursor, v0, Lovable, Bolt, Claude Code, or Copilot:",
      ],
      bullets: [
        "One primary user-facing outcome (one screen or one API route)",
        "Frozen stack line: framework, language, styling, package manager",
        "Non-goals listed as prominently as goals (no auth, no payments, mock data)",
        "Binary acceptance criteria (“H1 matches string S,” “CTA scrolls to #pricing”)",
        "Normative vs informational reference text labeled clearly",
        "Stop condition: do not add routes or features beyond the AC list",
      ],
    },
    {
      heading: "Where LinkToPrompt fits in the prompt",
      paragraphs: [
        "When your spec includes a reference page, generate structure with [LinkToPrompt](https://www.linktoprompt.com/en) at [/#tool](/#tool) before you add engineering requirements. The export is input, not the whole prompt. Prefer a product-spec layer first? See [Website to PRD: product spec prompt for AI builders](/blog/website-to-prd-prompt). Articles on [turn a website into an AI prompt](/blog/turn-website-into-ai-prompt), [Cursor clone prompt](/blog/clone-website-with-cursor), [cloning with GitHub Copilot](/blog/clone-website-with-github-copilot), [cloning with Claude Code or Windsurf](/blog/clone-website-with-claude-code), [Windsurf or Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [cloning with Gemini](/blog/clone-website-with-gemini), [copy any UI / web app clone](/blog/clone-web-app-ui-with-ai), and [redesign your website with AI](/blog/redesign-website-with-ai-prompt) cover that upstream step. For a reusable clone skeleton, see [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template). For free full-page captures, see [Screenshot my website free](/blog/full-page-website-screenshot-free). Exporting a Lovable/Bolt/v0 preview into App Router? See [Lovable.dev to Next.js conversion prompt](/blog/lovable-to-nextjs-prompt).",
        "This checklist applies across tools. Adapt tone for Cursor’s file-oriented chat, Claude Code, Windsurf Cascade, Gemini / Google AI Studio, or v0’s component loops, but keep the same skeleton. More guides are listed on the [Blog](/blog).",
      ],
    },
    {
      heading: "Environment and commands",
      paragraphs: [
        "Specify **package manager** and dev command: `pnpm dev` on port 3000, not an ambiguous `npm start`. Agents guess wrong and you lose time reconciling lockfiles.",
        "Node version pins matter for native modules. One line (`engines.node`) in the prompt prevents ESM/CJS mismatches on older templates.",
        "If the repo already exists, point to paths that must not change versus greenfield directories the agent may create. Boundary errors overwrite production config.",
      ],
    },
    {
      heading: "The one-screen scope rule",
      paragraphs: [
        "Limit the first prompt to **one screen or one API route** plus shared types. “Build the entire SaaS” invites fantasy databases and half-implemented settings pages.",
        "State the stack in line one: framework, language version, styling, and test runner if any. Ambiguity here causes rework when the agent picks defaults you do not use.",
        "List **non-goals** as prominently as goals: no payments, no email verification, no admin RBAC. Agents add these unless forbidden.",
      ],
      bullets: [
        "One primary user-facing outcome per prompt",
        "Frozen dependency choices",
        "Non-goals enumerated",
        "Mock data only unless backend is in scope",
      ],
    },
    {
      heading: "Reference content without ambiguity",
      paragraphs: [
        "Paste LinkToPrompt output under a clear heading. Tell the agent which parts are **normative** (exact CTA strings, nav order) versus **informational** (footer legalese you will replace).",
        "If the site was JS-heavy and extraction is thin, say so and supply the missing sections manually. Honesty about gaps beats silent invention.",
        "For marketing structure, align with [rebuild landing page prompt](/blog/rebuild-landing-page-prompt) practices: conversion map, acceptance criteria, responsive rules.",
        "For visual tokens, attach a short Design excerpt or follow [copy website design system](/blog/copy-website-design-system-ai) so color and type do not float free of components.",
      ],
    },
    {
      heading: "Acceptance criteria developers can verify",
      paragraphs: [
        "Write criteria as **binary checks**: “Clicking ‘Start trial’ scrolls to `#pricing`,” “`/api/health` returns 200 JSON,” “Sidebar shows five labels matching reference.” Avoid “feels polished.”",
        "Include **accessibility** checks when relevant: focus visible, form labels, heading order. Agents skip a11y unless prompted.",
        "Add **stop conditions**: “Stop when all AC-1–AC-8 pass; do not add new routes.” Reduces scope creep in long threads.",
        "For research-heavy product copy, run Context mode first using [ChatGPT and Claude page context](/blog/website-to-prompt-chatgpt-claude), then code from the conclusions—not from chat paraphrase memory.",
      ],
    },
    {
      heading: "Iteration protocol",
      paragraphs: [
        "Follow-ups should reference **files and criteria IDs**, not rewrite the whole spec. “In `hero.tsx`, set H1 to string S from reference” beats “fix the hero.”",
        "When the agent drifts, paste the smallest diff that re-grounds it: three bullet constraints, not a novel.",
        "After two failed attempts on the same criterion, split the task (layout pass, then style pass) or reduce reference scope to one section.",
        "Keep the master prompt in git. LinkToPrompt does not store generations for you; version control is your audit trail.",
      ],
    },
    {
      heading: "Error handling and logging expectations",
      paragraphs: [
        "Tell the agent how failures should surface: toast, inline banner, or silent console in dev only. Undefined behavior becomes `alert()` dialogs or swallowed catches.",
        "For API routes in scope, specify status codes and JSON error shapes. “Return 400 with `{ error: string }`” is enough for v1.",
        "Logging policy matters in teams: no PII in console logs, feature flags off in production paths unless requested.",
      ],
    },
    {
      heading: "Security defaults to spell out",
      paragraphs: [
        "If auth is out of scope, say **no session cookies, no JWT middleware**. Agents add NextAuth templates anyway unless blocked.",
        "Sanitize or reject user HTML inputs in forms you do ask for. XSS in demo forms still ships in repos that become production.",
        "When the reference page includes third-party embeds, default to placeholder components until you review CSP and privacy impact.",
        "Secrets never belong in prompts. LinkToPrompt fetches public pages only; if you see API keys in HTML comments after extraction, delete them before pasting anywhere.",
      ],
    },
    {
      heading: "Documentation the next human needs",
      paragraphs: [
        "Ask for a short `README` section: how to run, where mock data lives, which acceptance criteria were satisfied, and which were deferred.",
        "Request comments only where business rules are non-obvious—rate limits, feature flags, or intentional deviations from the reference.",
        "If the agent generates ADR-style notes, keep them in `docs/` with links to the saved LinkToPrompt markdown hash or commit.",
      ],
      bullets: [
        "README with run instructions and scope limits",
        "List of known gaps versus reference",
        "Pointer to regenerated prompt when URL changes",
        "No fabricated metrics in demo UI",
      ],
    },
    {
      heading: "Tool-specific reminders",
      paragraphs: [
        "**Cursor**: name files, request plans, use @-files for the saved reference markdown. Prefer incremental diffs.",
        "**v0**: shorten reference to one component group; iterate visually with your local preview screenshots.",
        "**Lovable / Bolt**: define one mock table and seed rows; reject auth scaffolding unless requested. For paste-ready steps from a live URL, see [website to Lovable, Bolt or v0 prompts](/blog/website-to-lovable-bolt-v0-prompt).",
        "Regardless of tool, disclose limits of URL extraction: public HTML only, incomplete JS sites, no stored URLs on LinkToPrompt’s side.",
        "Prompt engineering is not tricking the model—it is removing degrees of freedom so the right solution is the easiest one to generate.",
      ],
    },
    {
      heading: "When to regenerate the LinkToPrompt export",
      paragraphs: [
        "Regenerate when the public site changes meaningful copy, navigation, or pricing. Editing stale markdown in the repo while the live page moved on is how teams ship mismatched CTAs.",
        "Regenerate when you switch modes: the same URL in Design mode versus Rebuild mode answers different questions. Do not hand a Design extract to an agent expecting file layout.",
        "After regeneration, diff against the previous markdown in git and update acceptance criteria if section counts or labels changed.",
        "If extraction quality dropped because the site moved to client rendering, swap to a static docs or marketing URL before you burn a coding session on empty structure.",
      ],
    },
  ],
  faq: [
    {
      question: "How long should a coding prompt be?",
      answer:
        "Long enough to remove ambiguity, short enough to maintain. Reference pages belong in an attached file or collapsed section, not repeated every message.",
    },
    {
      question: "Should I ask the model to plan first?",
      answer:
        "Yes for multi-file work. Review the plan against acceptance criteria before approving implementation.",
    },
    {
      question: "What if the agent ignores non-goals?",
      answer:
        "Restate non-goals in the follow-up with “do not add X.” Delete unwanted files rather than debating in chat.",
    },
    {
      question: "Do I need tests in every prompt?",
      answer:
        "Include tests when behavior is easy to regress: routing, API contracts, form validation. Skip for pure static marketing clones.",
    },
    {
      question: "Can I reuse one LinkToPrompt export across projects?",
      answer:
        "Yes, but re-verify the live page periodically and refresh tokens when the reference site changes.",
    },
  ],
};