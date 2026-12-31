import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "clone-website-with-github-copilot",
  title: "GitHub Copilot: Clone a Website From a URL",
  description:
    "Clone a website with GitHub Copilot agent mode: paste a URL into LinkToPrompt for an AI prompt + optional full-page screenshot, then iterate in VS Code.",
  publishedAt: "2026-12-10",
  updatedAt: "2026-12-31",
  keywords: [
    "clone website with GitHub Copilot",
    "GitHub Copilot agent mode",
    "Copilot agent mode VS Code",
    "URL to prompt",
    "website to prompt",
    "web app clone",
    "LinkToPrompt",
    "full-page screenshot",
  ],
  readingTime: "12 min",
  sections: [
    {
      heading: "TL;DR: how do you clone a website with GitHub Copilot from a URL?",
      paragraphs: [
        "**TL;DR —** To **clone a website with GitHub Copilot** from a URL: paste a public URL into [LinkToPrompt](https://www.linktoprompt.com/) (or [the homepage tool](/#tool)), copy the AI-ready text prompt and optional full-page screenshot, then give those artifacts to Copilot in **agent mode** in VS Code and iterate. A bare “clone this site” chat leaves the agent guessing labels and layout; a frozen brief keeps it grounded. Free, no login. If capture fails, the **text prompt still works**.",
        "LinkToPrompt fetches public HTML, builds the text prompt with OpenAI, and can show a full-page screenshot from its screenshot API. Screenshots are **not** sent to OpenAI by LinkToPrompt.",
        "This guide focuses on GitHub Copilot agent mode in VS Code. For Cursor file @-mentions, see [Cursor clone prompt](/blog/clone-website-with-cursor). For Claude Code, see [How to clone a website with Claude Code](/blog/clone-website-with-claude-code). For Windsurf or Replit Agent, see [Clone a website with Windsurf or Replit Agent](/blog/clone-website-with-windsurf-replit-agent). For Gemini / Google AI Studio, see [Clone a website with Gemini](/blog/clone-website-with-gemini). For a reusable skeleton, see [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template). Spec checklist: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools). Lovable/Bolt/v0 → App Router: [Lovable.dev to Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new to Next.js](/blog/bolt-to-nextjs-prompt). Modernizing your own site? See [Redesign your website with AI](/blog/redesign-website-with-ai-prompt). Extraction basics: [Turn a website into an AI prompt](/blog/turn-website-into-ai-prompt).",
      ],
    },
    {
      heading: "Copyright and trademarks: rebuild patterns, not brand assets",
      paragraphs: [
        "Use a reference site to **learn layout and information architecture**—section order, hierarchy, interaction patterns—for your own product. Do not ship another company’s logos, trademarks, proprietary illustrations, or verbatim marketing claims as if they were yours.",
        "In practice: replace brand names and product CTAs with your copy; keep third-party assets out of production; use mock data instead of scraping private or authenticated content. LinkToPrompt only reads **public HTML** and does not grant rights to reuse the reference site.",
        "If you are practicing, rebuild one screen at a time and document what you changed. That habit also keeps agents from “pixel-perfect clone” mode when you only needed a starting composition.",
      ],
      bullets: [
        "Rebuild layout and IA for your project or learning",
        "Swap in your branding, copy, and imagery before shipping",
        "Skip paywalled, login-only, or non-public pages",
        "One public URL per first agent pass",
      ],
    },
    {
      heading: "How do you paste a URL into a Copilot-ready prompt (+ screenshot)?",
      paragraphs: [
        "**1. Pick one public screen.** Choose a marketing page, docs page, or simple landing URL where headings and CTAs appear in the initial HTML. Heavy client-rendered shells may extract thinly because LinkToPrompt does not fully run page JavaScript.",
        "**2. Generate in LinkToPrompt.** Open [/#tool](/#tool). Mode: **Rebuild this web app** for regions and CTAs, or **Copy the design** for colors and type. Target: **Cursor** or **Generic** (both work as coding-oriented briefs). Keep the optional screenshot enabled if you plan to attach an image in chat.",
        "**3. Edit the markdown.** Fix product names, trim noisy footer/legal lines, add stack constraints (“Next.js App Router, TypeScript, Tailwind”), and list **non-goals** (no auth, mock data only). Save as a file in the repo—for example `references/page-spec.md`.",
        "**4. Save the screenshot when it appears.** Download the full-page image (for example `references/page.png`). If capture fails, continue with the text prompt and note visual unknowns yourself—prompt generation does not depend on the screenshot.",
        "**5. Brief Copilot in agent mode.** In VS Code, open Copilot Chat, switch the mode dropdown to **Agent**, attach or `#`-reference the cleaned markdown (and the image when your setup accepts images), ask for a short plan that maps regions to files, then implement. Structure first, polish second.",
      ],
      bullets: [
        "Edited markdown in git beats a one-off chat paste",
        "Explicit non-goals stop surprise backends",
        "Acceptance checks tied to strings in the prompt",
        "Screenshot optional; text is the core deliverable",
      ],
    },
    {
      heading: "How do you run the GitHub Copilot agent mode loop?",
      paragraphs: [
        "In VS Code, open the Copilot Chat view and select **Agent** from the agents/mode dropdown (labels can change; check current GitHub Copilot docs if your UI differs). Agent mode is built for multi-step work: it can search the workspace, propose file edits, and run terminal commands you approve until the task is done or you redirect it.",
        "Prefer putting the brief in the repo so Copilot can read a stable path. Attach `references/page-spec.md` with `#file` / Add Files, or drag the file into chat. Tell Copilot the markdown is normative for **labels and section order**; the screenshot (if attached) is normative for **spacing and visual weight**; forbid inventing testimonials, metrics, or pricing not present in the text.",
        "Start with a plan-only ask when you want control: read the reference, list components and files, do not write code yet. Confirm the plan, then ask it to implement. Follow-ups should be surgical—“match the H1 string in the spec,” “tighten the hero gap to match the screenshot”—not “redo the whole page.”",
        "While the agent runs, you can steer with a follow-up, approve or reject terminal commands, and undo edits you do not want. Treat agent mode as interactive: iterate rather than expecting one perfect first pass.",
        "Describe Copilot only in general terms as GitHub’s AI coding assistant with an agent-style chat in the IDE. Exact panel names, model pickers, and image-attachment support vary by version and plan—rely on current product docs for button labels.",
      ],
    },
    {
      heading: "Tips for a good iteration loop",
      paragraphs: [
        "Separate **structure** passes from **visual** passes. First match headings, CTAs, and card counts to the markdown; then adjust spacing and color against the screenshot. Mixing both in every message invites rewrites of working layout.",
        "Keep one source of truth: the edited LinkToPrompt file. When the agent drifts, paste only the mismatched section and cite acceptance criteria—“Primary CTA label matches the prompt,” “Sidebar has five items listed in the rebuild section.”",
        "Stop conditions matter. Define done before you start: nav labels match, hero H1 matches, section order matches, no invented stats. Expand that checklist with [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
        "Honest product limits: LinkToPrompt reads public HTML only; does not fully run JavaScript-heavy pages; does not store URLs, prompts, or screenshots server-side; OpenAI processes extracted content for the text prompt; screenshots are not sent to OpenAI by LinkToPrompt.",
      ],
      bullets: [
        "One screen per generation when possible",
        "Plan → implement → checklist diffs",
        "Structure first, polish second",
        "Verify facts from the prompt before shipping copy",
      ],
    },
    {
      heading: "Related workflows",
      paragraphs: [
        "Prefer Cursor-specific @-mention habits? See [How to clone a website with Cursor](/blog/clone-website-with-cursor). Prefer Claude Code or Windsurf? See [How to clone a website with Claude Code](/blog/clone-website-with-claude-code) and [Clone a website with Windsurf or Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Prefer Gemini? See [Clone a website with Gemini](/blog/clone-website-with-gemini).",
        "Building in Lovable, Bolt, or v0 instead? See [Turn a website into a Lovable, Bolt or v0 prompt](/blog/website-to-lovable-bolt-v0-prompt). Want a fill-in skeleton before any agent? See [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template). Stop conditions: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
        "Start again anytime from [the homepage tool](/#tool) or browse the [Blog](/blog) for more website-to-prompt guides.",
      ],
    },
  ],
  faq: [
    {
      question: "Can Copilot just open the live URL instead?",
      answer:
        "You can paste a URL into chat, but agents still need a reliable page description. LinkToPrompt turns a public URL into an edited markdown brief (and optional screenshot) you can version in git and attach consistently.",
    },
    {
      question: "Does the screenshot have to succeed?",
      answer:
        "No. LinkToPrompt generates the text prompt even when the screenshot is unavailable. Attach the image when you have it; otherwise proceed with text and note visual gaps yourself.",
    },
    {
      question: "Which LinkToPrompt mode should I use for Copilot agent mode?",
      answer:
        "Use Rebuild for structure and CTAs; Design for tokens and visual hierarchy. Many workflows run both and merge the sections into one reference file before prompting Copilot.",
    },
    {
      question: "Is this the same as copying another site’s branding?",
      answer:
        "No. Use the workflow to rebuild layout and structure for your own project or for learning. Replace logos, trademarks, and distinctive brand assets unless you have permission.",
    },
    {
      question: "Will this work on a JavaScript-heavy SPA?",
      answer:
        "LinkToPrompt reads public HTML and does not fully execute page JavaScript, so SPAs may extract thinly. Prefer a static marketing or docs URL, or add missing regions manually before you brief Copilot.",
    },
  ],
};
