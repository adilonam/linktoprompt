import type { Dictionary } from "../types";

const en: Dictionary = {
  meta: {
    title:
      "LinkToPrompt – Turn Any Website Link Into an AI Prompt + Full-Page Screenshot",
    titleTemplate: "%s | LinkToPrompt — Prompt + Screenshot",
    description:
      "LinkToPrompt (Link to Prompt) turns any website link into an AI-ready text prompt and a full-page screenshot—for ChatGPT, Claude, Cursor, v0, Lovable, or Bolt.",
    keywords: [
      "link to prompt",
      "LinkToPrompt",
      "linktoprompt",
      "link my prompt",
      "website to prompt",
      "turn website into AI prompt",
      "website screenshot",
      "AI prompt generator",
      "clone website with AI",
      "clone website with Cursor",
      "clone website with Gemini",
      "ChatGPT prompt",
      "Claude prompt",
      "Cursor prompt",
      "Gemini prompt",
      "v0 prompt",
      "Lovable",
      "Bolt",
    ],
  },
  nav: {
    howItWorks: "How it works",
    blog: "Blog",
    faq: "FAQ",
    about: "About",
    tryItFree: "Try it free",
    primaryAria: "Primary",
    language: "Language",
  },
  footer: {
    tagline:
      "Turn any public URL into an AI-ready text prompt and an optional full-page screenshot for ChatGPT, Claude, Cursor, Copilot, v0, Lovable, Bolt, and more.",
    product: "Product",
    learn: "Learn",
    company: "Company",
    tryTool: "Try the tool",
    howItWorks: "How it works",
    faq: "FAQ",
    blog: "Blog",
    about: "About",
    privacy: "Privacy",
    terms: "Terms",
    copyright: "© 2026 LinkToPrompt. All rights reserved.",
    privacyNote: "Reads public HTML only. No accounts. No stored URLs or results.",
    guideLinks: {
      websiteToPrd: "Website to PRD prompt",
      lovableToNextjs: "Lovable to Next.js prompt",
      promptEngineering: "Prompt engineering",
      cloneCopilot: "Clone with GitHub Copilot",
      websiteToAi: "Website to AI prompt",
      lovableBoltV0: "Lovable, Bolt & v0 prompt",
      cloneCursor: "Clone a site with Cursor",
    },
  },
  home: {
    brand: "LinkToPrompt",
    headline: "Turn any website link into an AI prompt",
    subhead:
      "Paste a public website URL into Link to Prompt, choose rebuild, design, context, or custom — then copy an AI-ready text prompt and an optional full-page screenshot into ChatGPT, Claude, Cursor, v0, Lovable, or Bolt.",
    ctaTry: "Try it free",
    ctaHow: "How it works",
    ctaBlog: "Blog guides",
    featureList: [
      "Convert any public URL into an AI-ready prompt",
      "Capture a full-page screenshot of the website",
      "Modes: rebuild, design, context, custom",
      "Targets: ChatGPT, Claude, Cursor, v0, Lovable, Bolt",
    ],
  },
  howSection: {
    eyebrow: "How it works",
    title: "Three steps from link to prompt",
    subtitle:
      "No account required. Nothing is stored server-side — your URL and generated prompt stay in the request.",
    fullGuide: "Full how-it-works guide",
    stepLabel: "Step {n}",
    steps: [
      {
        title: "Paste any public URL",
        body: "Drop in a website or web app link. LinkToPrompt fetches the public HTML and extracts structure, copy, and design signals.",
      },
      {
        title: "Pick a mode and tool",
        body: "Rebuild, copy the design, use the page as context, or describe a custom goal. Tune the prompt for ChatGPT, Claude, Cursor, v0, and more.",
      },
      {
        title: "Copy a polished prompt",
        body: "Get a ready-to-paste prompt with counts, download, and optional Open in ChatGPT / Claude links when the prompt is short enough.",
      },
    ],
  },
  useCases: {
    eyebrow: "Use cases",
    title: "Built for builders, designers, and curious readers",
    subtitle:
      "One tool, four modes — so the same link can become a rebuild brief, a design system, or page context.",
    items: [
      {
        title: "Rebuild a reference app",
        body: "Turn a live product page into a detailed build brief for Cursor, v0, Lovable, or Bolt — pages, components, and acceptance criteria included.",
      },
      {
        title: "Borrow a design system",
        body: "Extract layout, typography, colors, and component styles into a design prompt you can hand to any UI-focused AI.",
      },
      {
        title: "Ask questions about a page",
        body: "Generate a clean context pack summarizing the page so ChatGPT or Claude can answer from what is actually on it.",
      },
      {
        title: "Adapt a pattern to your product",
        body: "Use Custom mode to say what you want — like a bakery landing page inspired by a SaaS hero — and get a tailored prompt.",
      },
    ],
  },
  faqSection: {
    eyebrow: "FAQ",
    title: "Questions, answered",
    introBefore: "Prefer the full list? Visit the",
    faqPage: "FAQ page",
    introMid: ", read",
    howItWorks: "how it works",
    introOr: ", or browse the",
    blog: "blog",
    introEnd: ".",
    items: [
      {
        question: "What does LinkToPrompt do?",
        answer:
          "LinkToPrompt fetches the public HTML of a URL you provide, extracts useful page signals, and generates a polished AI prompt you can paste into tools like ChatGPT, Claude, Cursor, v0, Lovable, or Bolt.",
      },
      {
        question: "Does it run JavaScript on the page?",
        answer:
          "No. It reads publicly available HTML. JavaScript-heavy apps may return limited content. When that happens, LinkToPrompt still generates the best prompt it can from title, meta tags, and any static HTML it found.",
      },
      {
        question: "Do you store my URLs or prompts?",
        answer:
          "No. There are no accounts and no database. URLs, generated prompts, and optional screenshots are processed for the request and are not stored server-side by LinkToPrompt. OpenAI processes page content to generate the prompt (not the screenshot).",
      },
      {
        question: "Do you capture a screenshot of the page?",
        answer:
          "Yes, on request. When you generate a prompt with screenshots enabled, LinkToPrompt can capture a screenshot of the public page and show it beside the prompt. The image is not stored by LinkToPrompt and is not sent to OpenAI. If screenshots are unavailable, the prompt still works.",
      },
      {
        question: "Which modes are available?",
        answer:
          "Rebuild this web app, Copy the design, Page as context, and Custom. You can also choose a target tool and output language.",
      },
      {
        question: "Is LinkToPrompt free to try?",
        answer:
          "Yes — you can use the tool on the homepage without creating an account. A basic per-IP rate limit helps keep the service fair.",
      },
    ],
  },
  guidesSection: {
    eyebrow: "Popular guides",
    title: "Learn website-to-prompt workflows",
    viewAll: "View all posts",
    readGuide: "Read guide",
  },
  tool: {
    heading: "Paste a link. Get an AI prompt.",
    subheading:
      "Choose a mode, target tool, and language — then copy the result into your favorite AI.",
    urlLabel: "Website or web app URL",
    urlPlaceholder: "example.com or https://example.com",
    modeLabel: "Mode",
    modeAria: "Prompt mode",
    modes: {
      rebuild: "Rebuild this web app",
      design: "Copy the design",
      context: "Page as context",
      custom: "Custom",
    },
    customGoalLabel: "Your goal",
    customGoalPlaceholder: 'e.g. "Write a landing page like this for my bakery"',
    targetToolLabel: "Target tool",
    outputLanguageLabel: "Output language",
    languages: {
      en: "English",
      es: "Spanish",
      de: "German",
      ja: "Japanese",
      fr: "French",
      pt: "Portuguese",
      ru: "Russian",
      it: "Italian",
      zh: "Chinese",
      nl: "Dutch",
      ar: "Arabic",
      hi: "Hindi",
    },
    includeScreenshotTitle: "Include optional screenshot",
    includeScreenshotBody:
      "Show a preview of the public page beside your prompt. Generation never waits on this, and the image is not sent to OpenAI. If the preview fails, you still get the text prompt.",
    chatAttachTip:
      "Tip: after generating, download the screenshot and paste or attach it in {tool} with the prompt for better visual results.",
    generate: "Generate prompt",
    generating: "Generating…",
    invalidUrl:
      "Enter a valid website URL (e.g. example.com or https://example.com).",
    generationFailed: "Generation failed.",
    somethingWrong: "Something went wrong.",
    generatedPrompt: "Generated prompt",
    charsWords: "{chars} characters · {words} words",
    streaming: "Streaming prompt…",
    promptPlaceholder: "Prompt will appear here.",
    copy: "Copy",
    copied: "Copied",
    downloadMd: "Download .md",
    openChatgpt: "Open in ChatGPT",
    openClaude: "Open in Claude",
    attachHint:
      "Attach the downloaded screenshot in your chat alongside the copied prompt for stronger visual context.",
    screenshot: "Screenshot",
    capturing: "Capturing page…",
    screenshotAlt: "Screenshot of the analyzed website",
    openLarger: "Open larger view",
    previewUnavailable: "Preview unavailable",
    screenshotAfterGenerate: "Screenshot will appear after you generate.",
    enableScreenshot: "Enable “Include screenshot with prompt” to capture a preview.",
    download: "Download",
    openTab: "Open tab",
    lightboxAria: "Screenshot lightbox",
    closeScreenshot: "Close screenshot",
    enlargedAlt: "Enlarged website screenshot",
    screenshotsNotConfigured: "Screenshots are not configured",
    screenshotUnavailable: "Screenshot unavailable",
  },
  blog: {
    eyebrow: "Blog",
    title: "Guides for website-to-prompt workflows",
    description:
      "Practical articles on AI prompts and full-page screenshots—rebuilds, design systems, reverse engineering, page context, and coding tools like Cursor, GitHub Copilot, Lovable, Bolt, and v0. Start from",
    home: "Home",
    readArticle: "Read article",
    rss: "RSS",
    startTool: "the homepage tool",
    orRead: ", read",
    howItWorks: "how it works",
    orSubscribe: ", or subscribe via",
    metaTitle: "Blog: Website to Prompt & Full-Page Screenshot Guides",
    metaDescription:
      "Browse LinkToPrompt guides: turn any public URL into an AI prompt and optional full-page screenshot—rebuilds, design systems, reverse engineering, Cursor, Copilot, v0, Lovable, and Bolt.",
    collectionName: "LinkToPrompt Blog",
    collectionDescription:
      "Guides on URL-to-prompt workflows and full-page screenshots for ChatGPT, Claude, Cursor, and AI app builders.",
    updated: "Updated",
    read: "read",
    faqHeading: "FAQ",
    tryTitle: "Try LinkToPrompt",
    tryBody:
      "Paste a URL and generate a rebuild, design, context, or custom prompt in seconds.",
    openTool: "Open the tool",
    related: "Related guides",
    breadcrumbAria: "Breadcrumb",
  },
  about: {
    metaTitle: "About",
    metaDescription:
      "About LinkToPrompt — a focused tool that turns public web pages into ready-to-use AI prompts.",
    eyebrow: "About",
    title: "About LinkToPrompt",
    paragraphs: [
      "LinkToPrompt helps you turn any public link or web app into a ready-to-use AI prompt. Paste a URL, choose what you want — rebuild, copy the design, use the page as context, or describe a custom goal — and get a polished prompt for ChatGPT, Claude, Cursor, v0, Lovable, Bolt, and similar tools.",
      "The product is intentionally simple: no accounts, no database, and no server-side storage of URLs or generated results. It reads publicly available HTML, extracts useful signals, and asks OpenAI to draft the prompt. JavaScript-heavy pages may yield limited content; when that happens, you will see a notice and still get the best prompt possible from what was found.",
      "We do not invent statistics, testimonials, ratings, or awards in product copy or generated guidance. Honesty about limitations is part of the product.",
      "Contact: {email} (placeholder inbox).",
    ],
    tryLink: "Try LinkToPrompt",
  },
  faqPage: {
    metaTitle: "FAQ",
    metaDescription:
      "Frequently asked questions about LinkToPrompt — fetching, privacy, modes, limitations, and AI tools.",
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    intro: "Straight answers about what LinkToPrompt does — and what it does not do.",
    extra: [
      {
        question: "Can I use prompts with Cursor, v0, Lovable, or Bolt?",
        answer:
          "Yes. Choose the matching target tool so the prompt style fits that environment, or pick Generic for a tool-agnostic prompt.",
      },
      {
        question: "What if a site blocks scraping?",
        answer:
          "Some sites block automated fetches or ship almost empty HTML shells. LinkToPrompt still generates the best prompt possible from whatever was available.",
      },
      {
        question: "Who processes the page content?",
        answer:
          "OpenAI processes extracted page content to generate the prompt. Optional screenshots are captured through a screenshot service for display only and are not sent to OpenAI. LinkToPrompt itself does not keep a server-side store of URLs, prompts, or screenshots.",
      },
      {
        question: "Which languages are supported for output?",
        answer:
          "English (default), Spanish, German, Japanese, French, Portuguese, Russian, Italian, Chinese, Dutch, Arabic, and Hindi.",
      },
    ],
    stillCurious: "Still curious? Read",
    about: "About",
    or: "or",
    tryTool: "try the tool",
  },
  howPage: {
    metaTitle:
      "How LinkToPrompt Works: Turn Any URL into an AI Prompt + Screenshot",
    metaDescription:
      "Turn any public website URL into an AI-ready Markdown prompt plus an optional full-page screenshot—for ChatGPT, Claude, Cursor, Bolt, Lovable, v0, and more. Free; the text prompt still works if capture fails.",
    eyebrow: "Guide",
    title: "How LinkToPrompt works: paste a URL → AI prompt + screenshot",
    intro:
      "Paste any public website URL: LinkToPrompt fetches the page, builds an AI-ready text prompt with OpenAI, and can show an optional full-page screenshot beside it—so you leave with both a prompt and a visual reference. The screenshot is optional—if capture fails, the text prompt still works. It does not execute page JavaScript, and it does not store your URLs or results.",
    steps: [
      {
        title: "Paste a public URL",
        body: "Enter any http(s) website or web app link. LinkToPrompt validates the URL, protects against SSRF, and fetches public HTML with redirects checked at each hop.",
      },
      {
        title: "Extract page signals",
        body: "Cheerio parses title, meta and OG tags, headings, nav links, buttons, forms, visible text (within a token budget), image alts, colors, and linked fonts.",
      },
      {
        title: "Choose mode, tool, and language",
        body: "Pick Rebuild, Copy the design, Page as context, or Custom. Target ChatGPT, Claude, Cursor, v0, Lovable, Bolt, or Generic — and choose an output language.",
      },
      {
        title: "Generate prompt and optional screenshot",
        body: "OpenAI turns the extraction into a polished prompt. Copy it, download Markdown, or open it in ChatGPT/Claude when it is short enough for a URL. Optionally capture a full-page screenshot for display and download; the image is not sent to OpenAI, and the text prompt still works if the screenshot is unavailable.",
      },
    ],
    faqs: [
      {
        question: "Does LinkToPrompt give both an AI prompt and a screenshot?",
        answer:
          "Yes. Every run produces an AI-ready text prompt from public HTML. A full-page screenshot is optional and shown beside the prompt when capture succeeds. If the screenshot fails, the text prompt still works.",
      },
      {
        question: "How does pasting a URL turn into an AI prompt?",
        answer:
          "LinkToPrompt validates the public URL, fetches HTML with SSRF checks, extracts page signals (title, headings, CTAs, text, colors, fonts), then OpenAI shapes a polished prompt for your chosen mode and target tool. An optional full-page screenshot is captured separately for display.",
      },
      {
        question: "Does Link to Prompt store my URL or prompt?",
        answer:
          "No. There are no accounts and no database. URLs, generated prompts, and optional screenshots are processed for the request and are not stored server-side by LinkToPrompt.",
      },
      {
        question: "What if the full-page screenshot fails?",
        answer:
          "The AI text prompt still works. Screenshot capture is optional and independent of prompt generation.",
      },
      {
        question: "Does it run JavaScript on the page?",
        answer:
          "No. LinkToPrompt reads publicly available HTML. JavaScript-heavy apps may return limited content; the tool still generates the best prompt it can from what was available.",
      },
      {
        question: "Who processes the page content?",
        answer:
          "OpenAI processes extracted HTML content to generate the prompt. Optional screenshots are captured through a screenshot service for display only and are not sent to OpenAI by LinkToPrompt.",
      },
    ],
    howToName: "How to turn a website into an AI prompt with Link to Prompt",
    howToDescription:
      "Paste a public URL into LinkToPrompt to extract page signals, generate an AI-ready prompt, and optionally capture a full-page screenshot.",
  },
  privacy: {
    metaTitle: "Privacy Policy",
    metaDescription:
      "Privacy Policy for LinkToPrompt — what we process, what we do not store, and how OpenAI is used.",
    eyebrow: "Legal",
    title: "Privacy Policy",
    lastUpdated: "Last updated: December 3, 2026",
    intro:
      "LinkToPrompt (“we”, “us”) provides a web tool that turns a public URL into an AI prompt. This policy explains what information is processed when you use https://www.linktoprompt.com.",
    sections: [
      {
        heading: "Information we process",
        bullets: [
          "URL and options you submit — the page URL, mode, target tool, language, and optional custom goal are sent to our API to generate a prompt.",
          "Page content — we fetch publicly available HTML from the URL you provide (with SSRF protections) and extract signals such as title, meta tags, headings, and visible text.",
          "Optional page screenshot — when you request a screenshot, we ask a screenshot service to capture the public page so we can show a preview beside your prompt. LinkToPrompt does not store that image.",
          "Technical data — standard request metadata such as IP address may be used temporarily for an in-memory rate limit. We do not operate user accounts.",
        ],
      },
      {
        heading: "What we do not store",
        paragraphs: [
          "There is no product database of accounts, saved URLs, generated prompts, or screenshots. Request data is processed to fulfill your generation or screenshot request and is not retained as a user history feature.",
        ],
      },
      {
        heading: "OpenAI processing",
        paragraphs: [
          "Extracted page content and your options are sent to OpenAI to generate the prompt, using the configured model (default gpt-4o-mini). Screenshots are not sent to OpenAI by LinkToPrompt. OpenAI processes prompt-generation content according to its own terms and policies. Do not submit URLs or goals that include secrets you are not allowed to share.",
        ],
      },
      {
        heading: "Cookies and analytics",
        paragraphs: [
          "The core tool does not require an account cookie. LinkToPrompt uses Google Tag Manager (container {gtmId}) to load analytics and related tags. Google may set cookies or collect usage data (such as pages viewed and approximate location derived from IP) according to Google’s policies. Hosting providers may also keep standard technical logs used to operate and secure the site.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: ["Questions: {email}."],
      },
    ],
  },
  terms: {
    metaTitle: "Terms of Service",
    metaDescription:
      "Terms of Service for LinkToPrompt — acceptable use, limitations, and disclaimer.",
    eyebrow: "Legal",
    title: "Terms of Service",
    lastUpdated: "Last updated: December 3, 2026",
    intro: "By using LinkToPrompt at https://www.linktoprompt.com you agree to these terms.",
    sections: [
      {
        heading: "The service",
        paragraphs: [
          "LinkToPrompt generates AI prompts from publicly available HTML for a URL you provide. It does not fully execute JavaScript-heavy pages, does not guarantee perfect fidelity to a live app, and does not store your URLs or results as a hosted history.",
        ],
      },
      {
        heading: "Acceptable use",
        bullets: [
          "Only submit URLs you are allowed to access and analyze.",
          "Do not attempt to abuse the service, bypass rate limits, or probe internal networks.",
          "Do not use generated prompts to infringe others’ rights or violate applicable law.",
        ],
      },
      {
        heading: "AI output",
        paragraphs: [
          "Prompts are generated with OpenAI models from extracted content. Outputs may be incomplete or inaccurate. You are responsible for reviewing and using them appropriately.",
        ],
      },
      {
        heading: "Disclaimer",
        paragraphs: [
          "The service is provided “as is” without warranties of any kind. To the fullest extent permitted by law, LinkToPrompt is not liable for indirect or consequential damages arising from use of the service.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: ["{email}"],
      },
    ],
  },
};

export default en;
