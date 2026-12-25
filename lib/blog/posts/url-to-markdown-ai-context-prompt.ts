import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "url-to-markdown-ai-context-prompt",
  title: "URL to Markdown & AI Context Prompt (+ Screenshot)",
  description:
    "Turn any public website URL into clean Markdown & AI context for ChatGPT, Claude, or Cursor—plus an optional full-page screenshot. Free, no login.",
  publishedAt: "2026-12-25",
  updatedAt: "2026-12-25",
  keywords: [
    "URL to Markdown",
    "website to Markdown",
    "AI context prompt",
    "page as context",
    "download as Markdown",
    "URL to AI context",
    "website to ChatGPT context",
    "Claude page context",
    "Cursor context from URL",
    "LinkToPrompt",
    "full-page screenshot",
  ],
  readingTime: "10 min",
  sections: [
    {
      heading:
        "Short answer: public URL → Markdown AI context + optional screenshot",
      paragraphs: [
        "**Short answer:** Paste any public website URL into [LinkToPrompt](https://www.linktoprompt.com/en) (or [/#tool](/#tool)), choose **Page as context**, generate, then **Download as Markdown**. You get clean, LLM-ready context for ChatGPT, Claude, or Cursor—plus an optional full-page screenshot. Free, no login. If the screenshot fails, the **text prompt still works**.",
        "**LinkToPrompt** is a free web tool that turns a public URL into an AI-ready text prompt from extracted public HTML (via OpenAI), with an optional full-page screenshot for display/download. It does not store URLs, prompts, or screenshots server-side, and it does not fully execute JavaScript-heavy SPAs.",
        "Chat-focused paste tips: [Website to ChatGPT/Claude prompt](/blog/website-to-prompt-chatgpt-claude). Broader URL→prompt overview: [Turn a website into an AI prompt](/blog/turn-website-into-ai-prompt). Product-spec first: [Website to PRD prompt](/blog/website-to-prd-prompt).",
      ],
    },
    {
      heading:
        "How do you turn a website URL into Markdown AI context?",
      paragraphs: [
        "Open [LinkToPrompt](https://www.linktoprompt.com/en). Paste a **public http(s) URL** where the important copy appears in the initial HTML—docs, articles, and product marketing pages usually work better than heavy client-rendered shells.",
        "Set mode to **Page as context** when you want analysis, summarization, comparison, or grounded Q&A—not a UI rebuild. Pick a target tool (**ChatGPT**, **Claude**, **Cursor**, or **generic**) and an output language. Leave the optional screenshot on if you plan to attach a visual reference.",
        "Generate, skim the markdown for missing sections or noisy footers, then **Download as Markdown** (or copy). Paste into ChatGPT, Claude, or Cursor with a short task line: “Use only this page context; quote headings; say when information is missing.” Attach the screenshot when the chat accepts images.",
      ],
      bullets: [
        "One public URL per first Context pass",
        "Mode: Page as context (not Rebuild/Design unless coding next)",
        "Download as Markdown for a reusable reference file",
        "Screenshot optional; text prompt is the core deliverable",
      ],
    },
    {
      heading:
        "Page as context vs Copy the design vs Rebuild this web app?",
      paragraphs: [
        "LinkToPrompt offers four modes. The table below lists **verifiable process differences**—what each mode optimizes for—not quality rankings or invented benchmarks.",
      ],
      table: {
        headers: [
          "Mode",
          "Best for",
          "Typical output focus",
          "Download as Markdown?",
        ],
        rows: [
          [
            "Page as context",
            "Docs, articles, product pages → LLM analysis / Q&A",
            "Readable page-shaped context for ChatGPT, Claude, Cursor",
            "Yes — primary workflow for this guide",
          ],
          [
            "Copy the design",
            "Colors, type, spacing, design-system cues",
            "Token-oriented brief for visual rebuilds",
            "Yes — same download/copy controls",
          ],
          [
            "Rebuild this web app",
            "Section order, CTAs, UI regions to recreate",
            "Structure-oriented rebuild brief for coding agents",
            "Yes — same download/copy controls",
          ],
          [
            "Custom",
            "Your own instructions on top of extracted HTML",
            "Prompt shaped by your custom directions",
            "Yes — same download/copy controls",
          ],
        ],
      },
    },
    {
      heading:
        "How do you use the Markdown export in ChatGPT, Claude, or Cursor?",
      paragraphs: [
        "**ChatGPT / Claude:** Put a one-line task first (“Summarize pricing claims; quote section headings; flag gaps”), then paste the downloaded Markdown as page context. Attach the optional full-page screenshot in the same turn when the chat supports images. Tell the model not to invent stats, testimonials, or features that are not in the text.",
        "**Cursor:** Save the file as `references/page-context.md` (and `references/page.png` when you have the screenshot). @-mention the markdown in chat or agent mode. Use Context mode for research; switch to Rebuild/Design exports when you ask Cursor to write UI code next.",
        "For chat-specific paste habits, see [Website to prompt for ChatGPT and Claude](/blog/website-to-prompt-chatgpt-claude). For coding-agent spec discipline after you have the file, see [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading:
        "What does public HTML extraction handle vs JS-rendered pages?",
      paragraphs: [
        "LinkToPrompt reads **publicly available HTML** only. It does not log you into sites, does not fully run JavaScript-heavy pages, and does not store your URL or output server-side. OpenAI processes extracted HTML content to generate the text prompt; optional screenshots are for display/download and are **not** sent to OpenAI by LinkToPrompt.",
        "Marketing pages, docs, and articles that ship meaningful copy in the initial HTML usually extract well. SPAs, paywalled apps, and login-only dashboards may yield thin Markdown—prefer a static public URL or add missing paragraphs yourself under the export before you paste into a model.",
        "Generation is rate-limited per IP. The text prompt is independent of the screenshot: if capture fails, continue with Markdown alone. Product overview: [Turn a website into an AI prompt](/blog/turn-website-into-ai-prompt). Spec-first path: [Website to PRD](/blog/website-to-prd-prompt).",
      ],
      bullets: [
        "Public http(s) pages only—no localhost or auth walls",
        "No full JS runtime—sparse Markdown signals a render-heavy app",
        "No server-side storage of URLs, prompts, or screenshots",
        "Verify pricing, dates, and legal text before reuse",
      ],
    },
    {
      heading: "Related workflows",
      paragraphs: [
        "Start at [LinkToPrompt](https://www.linktoprompt.com/en) or [/#tool](/#tool). Chat paste: [Website to ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). General URL→prompt: [Turn a website into an AI prompt](/blog/turn-website-into-ai-prompt). Product brief: [Website to PRD prompt](/blog/website-to-prd-prompt). Free captures: [Full-page website screenshot](/blog/full-page-website-screenshot-free). More on the [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question:
        "How do I turn a website URL into Markdown for ChatGPT, Claude, or Cursor?",
      answer:
        "Paste a public URL into LinkToPrompt, choose Page as context, generate, then Download as Markdown (or copy). Paste that file into ChatGPT, Claude, or Cursor with a short task line. Attach the optional full-page screenshot when the tool accepts images.",
    },
    {
      question: "What is LinkToPrompt?",
      answer:
        "LinkToPrompt is a free web tool (no login) that turns any public website URL into an AI-ready text prompt from extracted public HTML, plus an optional full-page screenshot. It does not store URLs, prompts, or screenshots server-side.",
    },
    {
      question: "When should I use Page as context instead of Rebuild or Copy the design?",
      answer:
        "Use Page as context for analysis, summarization, comparison, or grounded Q&A. Use Rebuild for section structure and CTAs you will recreate in code. Use Copy the design for color, type, and spacing roles. Custom adds your own instructions on top of the extracted HTML.",
    },
    {
      question: "Does Download as Markdown work if the screenshot fails?",
      answer:
        "Yes. The text prompt is generated from public HTML on its own. Download as Markdown and copy always refer to that text. If the optional screenshot is unavailable, continue with the Markdown file alone.",
    },
    {
      question: "Will this work on a JavaScript-heavy SPA?",
      answer:
        "LinkToPrompt reads public HTML and does not fully execute page JavaScript, so SPAs may extract thinly. Prefer a more static public docs or marketing URL, or add missing sections manually before pasting into an LLM.",
    },
    {
      question: "Does LinkToPrompt send the screenshot to OpenAI?",
      answer:
        "No. OpenAI processes extracted page content to write the text prompt. The optional screenshot is captured through a separate server proxy for display and download and is not sent to OpenAI by LinkToPrompt.",
    },
  ],
};
