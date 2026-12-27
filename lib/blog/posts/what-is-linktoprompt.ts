import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "what-is-linktoprompt",
  title: "What Is LinkToPrompt? Free Link-to-Prompt Tool",
  description:
    "LinkToPrompt (Link to Prompt)—often searched as “link my prompt” or LinkMyPrompt—turns any public URL into an AI prompt + optional full-page screenshot. Free.",
  publishedAt: "2026-12-27",
  updatedAt: "2026-12-27",
  keywords: [
    "what is LinkToPrompt",
    "link to prompt",
    "linktoprompt",
    "link my prompt",
    "linkmyprompt",
    "Link My Prompt",
    "website to prompt",
    "URL to AI prompt",
    "link to prompt generator",
    "full-page screenshot",
    "LinkToPrompt",
  ],
  readingTime: "9 min",
  sections: [
    {
      heading:
        "TL;DR: LinkToPrompt is a free link-to-prompt generator (URL → AI prompt + screenshot)",
      paragraphs: [
        "**TL;DR —** **LinkToPrompt** (say it as **link to prompt**) is a free web tool at [linktoprompt.com](https://www.linktoprompt.com/en): paste any **public http(s) URL**, choose a mode and target tool, and get an **AI-ready text prompt** plus an **optional full-page screenshot**. No login. If capture fails, the **text prompt still works**. People sometimes type **“link my prompt”** or **LinkMyPrompt** in search—this product is **LinkToPrompt / link to prompt**, not a separate “link my prompt” app.",
        "Open the tool at [LinkToPrompt](https://www.linktoprompt.com/en) or [/#tool](/#tool). Product tour: [How it works](/how-it-works). First workflow guide: [Turn a website into an AI prompt](/blog/turn-website-into-ai-prompt).",
      ],
    },
    {
      heading: "What is LinkToPrompt, in plain terms?",
      paragraphs: [
        "LinkToPrompt turns a **public website link** into two deliverables you can take into ChatGPT, Claude, Cursor, Gemini, GitHub Copilot, Claude Code, Windsurf, Replit Agent, v0, Lovable, Bolt, or a similar tool:",
        "1) a structured **text prompt** built from publicly available HTML (often including design-system-style signals such as colors, type, and layout cues when they appear in the page), and 2) an **optional full-page screenshot** shown beside the prompt for download when capture succeeds.",
        "The screenshot is optional. Generation of the text prompt does not depend on screenshot success. Screenshots are **not** sent to OpenAI by LinkToPrompt; OpenAI processes extracted HTML content to shape the text prompt.",
      ],
      bullets: [
        "Free to use; no account required",
        "Modes: Rebuild this web app | Copy the design | Page as context | Custom",
        "Target tools include ChatGPT, Claude, Cursor, v0, Lovable, Bolt, and generic",
        "Output language can match the site UI locales (12 languages)",
      ],
    },
    {
      heading: "Is “link my prompt” or LinkMyPrompt the same product?",
      paragraphs: [
        "Search queries like **“link my prompt”** and **LinkMyPrompt** often land near LinkToPrompt because the brand sounds similar when spoken or mistyped. The product name is **LinkToPrompt** (domain: linktoprompt.com)—literally **link → prompt**: you paste a link, you get a prompt.",
        "There is no separate LinkToPrompt feature called “link my prompt.” If you meant this tool, use [https://www.linktoprompt.com](https://www.linktoprompt.com/en). If you were looking for something else with a similar name, check the domain in the address bar before pasting URLs or API keys anywhere.",
      ],
    },
    {
      heading: "How does LinkToPrompt actually work?",
      paragraphs: [
        "You paste a public URL. The app fetches the page (with SSRF protections that block private, loopback, link-local, and metadata addresses), extracts useful HTML signals with a parser, and asks OpenAI to produce a polished prompt for your chosen mode and tool. In parallel, a screenshot proxy can capture a full-page image via the server-side screenshot API for display and download.",
        "Honest limits: LinkToPrompt reads **public HTML** only. It does **not** fully run JavaScript-heavy pages the way a full browser session would. It does **not** store URLs, generated prompts, or screenshots server-side. Generation and screenshots are rate-limited per IP (about 10 requests per 10 minutes).",
        "Step-by-step product flow: [How it works](/how-it-works). FAQ index: [FAQ](/faq).",
      ],
    },
    {
      heading: "When should you use LinkToPrompt?",
      paragraphs: [
        "**Rebuild** a reference screen in Cursor, Claude Code, Copilot, v0, Lovable, or Bolt—start with [Clone a web app UI with AI](/blog/clone-web-app-ui-with-ai) or a tool-specific guide such as [Cursor](/blog/clone-website-with-cursor).",
        "**Analyze** a page in ChatGPT or Claude with grounded markdown—see [Website to ChatGPT/Claude prompt](/blog/website-to-prompt-chatgpt-claude).",
        "**Migrate** a Lovable/Bolt/v0 preview into Next.js App Router—see [Lovable.dev to Next.js](/blog/lovable-to-nextjs-prompt).",
        "**Capture** a free full-page screenshot alongside a prompt—see [Full-page website screenshot](/blog/full-page-website-screenshot-free).",
      ],
    },
    {
      heading: "What LinkToPrompt is not",
      paragraphs: [
        "It is not a pixel-perfect automatic website cloner that ships production code for you. It is not a crawler for login-only dashboards or private networks. It does not grant rights to reuse another company’s trademarks, logos, or distinctive brand assets.",
        "Treat the export as a **frozen brief** you edit—fix product names, trim noise, add stack and non-goals—then paste into the AI tool you already use. Spec discipline: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Related guides",
      paragraphs: [
        "Start at [LinkToPrompt](https://www.linktoprompt.com/en) or [/#tool](/#tool). Core workflow: [Turn a website into an AI prompt](/blog/turn-website-into-ai-prompt). Chat path: [ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). UI clone: [Copy any UI](/blog/clone-web-app-ui-with-ai). Next.js App Router: [URL to Next.js prompt](/blog/url-to-nextjs-prompt). More on the [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "What is LinkToPrompt?",
      answer:
        "LinkToPrompt is a free web tool that turns any public website URL into an AI-ready text prompt (often including structured design-system details) plus an optional full-page screenshot. No login is required, and it does not store URLs, prompts, or screenshots server-side.",
    },
    {
      question: "Is LinkToPrompt the same as “link my prompt” or LinkMyPrompt?",
      answer:
        "LinkToPrompt (link to prompt) is the product at linktoprompt.com. Searches for “link my prompt” or LinkMyPrompt often refer to this same tool by sound-alike spelling. Check that you are on www.linktoprompt.com before using the tool.",
    },
    {
      question: "Does LinkToPrompt give both a prompt and a screenshot?",
      answer:
        "Yes. Every run produces an AI-ready text prompt from public HTML. A full-page screenshot is optional and shown beside the prompt when capture succeeds. If the screenshot fails, the text prompt still works.",
    },
    {
      question: "Is LinkToPrompt free?",
      answer:
        "Yes. You can generate prompts without creating an account. Rate limiting applies per IP for generation and screenshots.",
    },
    {
      question: "Does it store my URLs or prompts?",
      answer:
        "LinkToPrompt is designed not to store submitted URLs, generated prompts, or screenshots server-side. OpenAI processes extracted HTML to generate the text prompt; screenshots are not sent to OpenAI by LinkToPrompt.",
    },
    {
      question: "Will it work on JavaScript-heavy apps?",
      answer:
        "It reads public HTML and does not fully execute page JavaScript, so SPAs may extract thinly. Prefer a more static public URL or add missing regions manually before prompting.",
    },
    {
      question: "Where do I start?",
      answer:
        "Open https://www.linktoprompt.com, paste a public URL into the homepage tool, choose a mode and target tool, generate, then copy the markdown (and download the screenshot when available).",
    },
  ],
};
