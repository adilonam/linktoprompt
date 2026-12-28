import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "screenshot-to-prompt-website-rebuild",
  title:
    "Screenshot to Prompt: Pair a Full-Page Capture With AI Text",
  description:
    "Screenshot to prompt: pair a full-page website capture with LinkToPrompt’s AI text export in ChatGPT, Claude, Cursor, v0, Lovable, or Bolt—prompt still works if the image fails.",
  publishedAt: "2026-12-03",
  updatedAt: "2026-12-28",
  keywords: [
    "screenshot to prompt",
    "website screenshot to code prompt",
    "screenshot my website",
    "URL to prompt",
    "full-page screenshot",
    "rebuild website with AI",
    "LinkToPrompt",
    "prompt engineering",
  ],
  readingTime: "10 min",
  sections: [
    {
      heading: "Text prompts and screenshots answer different questions",
      paragraphs: [
        "When you rebuild a website with AI, a **text prompt** tells the model what the page says and how it is structured. A **full-page screenshot** shows how those pieces actually look together: spacing, alignment, contrast, and visual weight that HTML summaries often flatten.",
        "Pairing both is the practical answer to “screenshot to prompt” and “website screenshot to code prompt” workflows. Paste a public URL into [LinkToPrompt](https://www.linktoprompt.com) or use [the homepage tool](/#tool). You get an AI-ready text prompt from the page’s public HTML, plus an optional full-page screenshot you can download and attach in the same chat or builder session.",
        "Choosing between image-only and HTML-first briefs? See the honest comparison [Screenshot-only vs URL-to-prompt](/blog/screenshot-to-code-vs-url-to-prompt). For free capture options—including Chrome/Firefox built-ins versus a URL workflow—see [Screenshot my website free: full-page capture + AI prompt](/blog/full-page-website-screenshot-free). Cloning one navbar, hero, or pricing band? See [Copy any UI from a website](/blog/copy-ui-section-from-website-ai). This guide explains what each artifact is good for, how LinkToPrompt produces them, and how to hand both to ChatGPT, Claude, Cursor, v0, Lovable, or Bolt without inventing missing details.",
      ],
    },
    {
      heading: "What LinkToPrompt generates from a URL",
      paragraphs: [
        "You paste a **public http(s) URL**. LinkToPrompt fetches the page HTML (with SSRF protections), extracts useful signals, and uses OpenAI to produce a polished prompt tuned for your mode (rebuild, design, context, or custom) and target tool.",
        "In parallel, when “Include optional screenshot” is on, the app requests a full-page screenshot through its server screenshot proxy (backed by the saas-backend screenshot API). That image is shown beside the prompt and can be downloaded. The screenshot is **not** sent to OpenAI by LinkToPrompt; only extracted page content is used to write the text prompt.",
        "If the screenshot fails or is unavailable, the **text prompt still works**. Generation does not wait on the image. That split matters: URL-to-prompt is the core path; the screenshot is an optional visual companion.",
      ],
      bullets: [
        "Text prompt: structure, copy, CTAs, and layout cues from public HTML",
        "Screenshot: optional full-page preview for visual grounding",
        "No server-side history of URLs, prompts, or screenshots",
        "JS-heavy apps may extract thinly; the screenshot can still help fill visual gaps you note by hand",
      ],
    },
    {
      heading: "Why the pair beats either alone",
      paragraphs: [
        "A screenshot alone forces the model to **OCR and guess**: button labels, heading hierarchy, and form fields become pixels. Models often invent spacing systems or miss repeated card patterns. A text prompt alone is strong on strings and section order but weaker on density, whitespace, and “this band feels heavier than that one.”",
        "Together, the text prompt is the **source of truth for words and structure**, and the screenshot is the **source of truth for look**. Ask the model to follow the markdown for labels and section order, and to match visual hierarchy from the image—without inventing copy that is not in the prompt.",
        "For a deeper extraction workflow without the visual angle, see [How to turn any website into an AI prompt](/blog/turn-website-into-ai-prompt). For coding-tool framing after you have both artifacts, see [How to clone a web app UI with AI](/blog/clone-web-app-ui-with-ai).",
      ],
    },
    {
      heading: "Step-by-step: URL to prompt + screenshot",
      paragraphs: [
        "Open [/#tool](/#tool), paste the public reference URL, pick **Rebuild** (or Design if you mainly need tokens), choose your target tool, and leave the optional screenshot enabled. Generate.",
        "Skim the markdown first: fix product names, delete noisy nav/footer, and add stack constraints (“Next.js App Router, Tailwind”). Download the screenshot JPEG when it appears.",
        "In your AI builder, paste the edited prompt, then attach or paste the screenshot in the **same** turn when the product supports images. Tell the model explicitly: “Use the text for exact strings and structure; use the image for spacing, alignment, and visual weight. Do not invent pricing or testimonials.”",
        "Landing-page rebuilds benefit from a conversion map on top of this pair—see [How to write a good prompt to rebuild a landing page](/blog/rebuild-landing-page-prompt).",
      ],
      bullets: [
        "Edit the text prompt before you attach the image",
        "One reference screen per session when possible",
        "State non-goals (no auth, mock data only) in the text block",
        "If the screenshot is missing, proceed with text and note visual unknowns yourself",
      ],
    },
    {
      heading: "How to attach both in each AI builder",
      paragraphs: [
        "**ChatGPT and Claude:** Paste the prompt, then upload or paste the downloaded screenshot in the same message. Vision-capable chats use the image for layout while the text keeps labels exact. LinkToPrompt surfaces this tip when ChatGPT or Claude is selected as the target.",
        "**Cursor:** Keep the cleaned prompt as a repo file (for example `reference-page.md`) and drop the screenshot into an `references/` folder. Mention both in the agent message (`@reference-page.md` plus the image). Ask for structure first, then visual polish against the screenshot. For a Cursor-first end-to-end path, see [How to clone a website with Cursor](/blog/clone-website-with-cursor).",
        "**v0, Lovable, and Bolt:** Paste the rebuild or design prompt into the builder chat, then attach the screenshot if the UI accepts images. If a builder is text-only in your plan, still use the text prompt and describe one or two visual cues from the screenshot in a short bullet list (max content width, card gap feel, hero image crop). For a builder-by-builder paste checklist, see [Lovable, Bolt & v0 prompt from any website](/blog/website-to-lovable-bolt-v0-prompt). Moving a finished preview into Next.js? See [Lovable.dev to Next.js: AI prompt workflow](/blog/lovable-to-nextjs-prompt).",
        "Across tools, prefer **acceptance criteria** that cite both sources: “H1 matches the prompt string” and “hero stacking matches the screenshot on desktop.” That checklist style is expanded in [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools). Prefer a structure teardown before attaching images? See [How to reverse engineer a website with AI](/blog/reverse-engineer-website-with-ai).",
      ],
    },
    {
      heading: "When the screenshot helps most—and when it does not",
      paragraphs: [
        "Screenshots help when the page is **visually dense**: overlapping layers, unusual grids, tight type scales, or brand colors that extraction only partially captures. They also help when public HTML is thin but the rendered marketing page still paints a clear layout you can see in the capture.",
        "They help less for long documentation pages where the model mainly needs headings and body copy, or when the capture fails. In those cases, rely on the text prompt and add your own notes. LinkToPrompt reads public HTML only and does not fully run JavaScript-heavy apps, so neither artifact is a perfect live-browser clone.",
        "Never treat a screenshot as license to copy distinctive branding or protected assets. The pair is a **specification aid** for rebuilding with your own product identity unless you have rights to the reference. More agent handoffs live on the [Blog](/blog), including [GitHub Copilot](/blog/clone-website-with-github-copilot).",
      ],
    },
  ],
  faq: [
    {
      question: "What does “screenshot to prompt” mean with LinkToPrompt?",
      answer:
        "It means using a full-page screenshot together with a text prompt generated from a public URL. LinkToPrompt creates the text prompt from fetched HTML via OpenAI and can show an optional screenshot beside it for you to download and attach in an AI builder.",
    },
    {
      question: "Is the screenshot required for the text prompt to work?",
      answer:
        "No. The text prompt is generated independently. If the screenshot backend is unavailable or you turn the option off, you still get the AI-ready prompt.",
    },
    {
      question: "Does LinkToPrompt send the screenshot to OpenAI?",
      answer:
        "No. OpenAI processes extracted page content to generate the text prompt. The screenshot is captured through a separate server proxy and is not sent to OpenAI by LinkToPrompt.",
    },
    {
      question: "Can I rebuild a site from a screenshot alone?",
      answer:
        "You can try, but models often misread labels and invent structure. Pairing the screenshot with a URL-to-prompt text export gives clearer strings, section order, and constraints.",
    },
    {
      question: "Which mode should I use for a website screenshot to code prompt workflow?",
      answer:
        "Use Rebuild when you want layout regions and interactive cues for coding tools. Use Design when tokens and visual hierarchy matter most. Many people generate Rebuild, then append a short Design excerpt before attaching the screenshot.",
    },
  ],
};
