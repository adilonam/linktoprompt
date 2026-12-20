import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { SITE_NAME, SITE_URL } from "@/lib/config";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "How LinkToPrompt Works: Paste a URL → Prompt + Screenshot",
  description:
    "How LinkToPrompt works step by step: paste any public website URL, get an AI-ready text prompt plus an optional full-page screenshot. Free; the prompt still works if capture fails.",
  alternates: { canonical: absoluteUrl("/how-it-works") },
  openGraph: {
    title: "How LinkToPrompt Works: Paste a URL → Prompt + Screenshot",
    description:
      "How LinkToPrompt works step by step: paste any public website URL, get an AI-ready text prompt plus an optional full-page screenshot. Free; the prompt still works if capture fails.",
    url: absoluteUrl("/how-it-works"),
  },
  twitter: {
    title: "How LinkToPrompt Works: Paste a URL → Prompt + Screenshot",
    description:
      "How LinkToPrompt works step by step: paste any public website URL, get an AI-ready text prompt plus an optional full-page screenshot. Free; the prompt still works if capture fails.",
  },
};

const steps = [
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
];

const faqs = [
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
];

export default function HowItWorksPage() {
  const howToLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to turn a website into an AI prompt with Link to Prompt",
    description:
      "Paste a public URL into LinkToPrompt to extract page signals, generate an AI-ready prompt, and optionally capture a full-page screenshot.",
    totalTime: "PT2M",
    tool: {
      "@type": "HowToTool",
      name: SITE_NAME,
      url: SITE_URL,
    },
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.title,
      text: step.body,
      url: absoluteUrl("/how-it-works"),
    })),
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "How it works",
        item: `${SITE_URL}/how-it-works`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <JsonLd data={howToLd} />
      <JsonLd data={faqLd} />
      <JsonLd data={breadcrumbs} />
      <nav className="text-sm text-navy/55" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-brand">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-navy/80">How it works</span>
      </nav>
      <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-brand">
        Guide
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">
        How LinkToPrompt works: paste a URL → AI prompt + screenshot
      </h1>
      <p className="mt-4 text-lg text-navy/70">
        Paste any public website URL: LinkToPrompt fetches the page, builds an
        AI-ready text prompt with OpenAI, and can show an optional full-page
        screenshot beside it—so you leave with both a prompt and a visual
        reference. The screenshot is optional—if capture fails, the text prompt
        still works. It does not execute page JavaScript, and it does not store
        your URLs or results.
      </p>
      <div className="mt-10 space-y-6">
        {steps.map((step, index) => (
          <section
            key={step.title}
            className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-bold text-navy">
              {index + 1}. {step.title}
            </h2>
            <p className="mt-2 text-navy/70 leading-relaxed">{step.body}</p>
          </section>
        ))}
      </div>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-navy">Guides</h2>
        <p className="mt-2 text-navy/70">
          After you understand the fetch → extract → generate loop, these
          website-to-prompt playbooks show tool-specific handoffs:
        </p>
        <ul className="mt-5 space-y-2 text-navy/70">
          <li>
            <Link
              href="/blog"
              className="font-semibold text-brand hover:underline"
            >
              All website-to-prompt guides (Blog)
            </Link>
          </li>
          <li>
            <Link
              href="/blog/turn-website-into-ai-prompt"
              className="font-semibold text-brand hover:underline"
            >
              Turn a website into an AI prompt (URL to prompt + screenshot)
            </Link>
          </li>
          <li>
            <Link
              href="/blog/clone-website-with-lovable"
              className="font-semibold text-brand hover:underline"
            >
              Clone a website with Lovable (URL → Lovable prompt + screenshot)
            </Link>
          </li>
          <li>
            <Link
              href="/blog/redesign-website-with-ai-prompt"
              className="font-semibold text-brand hover:underline"
            >
              Redesign your website with AI (old URL → modern rebuild prompt)
            </Link>
          </li>
          <li>
            <Link
              href="/blog/website-to-lovable-bolt-v0-prompt"
              className="font-semibold text-brand hover:underline"
            >
              Website to Lovable, Bolt.new, or v0 prompt (+ screenshot)
            </Link>
          </li>
          <li>
            <Link
              href="/blog/lovable-to-nextjs-prompt"
              className="font-semibold text-brand hover:underline"
            >
              Lovable.dev to Next.js: AI prompt workflow
            </Link>
          </li>
          <li>
            <Link
              href="/blog/clone-website-with-github-copilot"
              className="font-semibold text-brand hover:underline"
            >
              Clone a website with GitHub Copilot (agent mode)
            </Link>
          </li>
          <li>
            <Link
              href="/blog/prompt-engineering-ai-coding-tools"
              className="font-semibold text-brand hover:underline"
            >
              Prompt engineering for AI coding tools
            </Link>
          </li>
          <li>
            <Link
              href="/blog/clone-website-with-cursor"
              className="font-semibold text-brand hover:underline"
            >
              Clone a website with Cursor (free URL → prompt + screenshot)
            </Link>
          </li>
          <li>
            <Link
              href="/blog/clone-website-with-gemini"
              className="font-semibold text-brand hover:underline"
            >
              Clone a website with Gemini / Google AI Studio
            </Link>
          </li>
          <li>
            <Link
              href="/blog/clone-website-with-claude-code"
              className="font-semibold text-brand hover:underline"
            >
              Clone a website with Claude Code or Windsurf
            </Link>
          </li>
          <li>
            <Link
              href="/blog/clone-website-with-windsurf-replit-agent"
              className="font-semibold text-brand hover:underline"
            >
              Clone a website with Windsurf or Replit Agent
            </Link>
          </li>
          <li>
            <Link
              href="/blog/web-app-clone-prompt-template"
              className="font-semibold text-brand hover:underline"
            >
              Web app clone prompt template
            </Link>
          </li>
          <li>
            <Link
              href="/blog/full-page-website-screenshot-free"
              className="font-semibold text-brand hover:underline"
            >
              Screenshot my website free (full-page + AI prompt)
            </Link>
          </li>
          <li>
            <Link
              href="/blog/website-to-prd-prompt"
              className="font-semibold text-brand hover:underline"
            >
              Website to PRD: product spec prompt
            </Link>
          </li>
          <li>
            <Link
              href="/blog/copy-ui-section-from-website-ai"
              className="font-semibold text-brand hover:underline"
            >
              Copy a UI section from any website with AI
            </Link>
          </li>
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-navy">FAQ</h2>
        <div className="mt-5 space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-2xl border border-blue-100 bg-soft-blue/40 p-5"
            >
              <h3 className="font-bold text-navy">{faq.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/70">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      <p className="mt-10 text-navy/70">
        Ready to try it?{" "}
        <Link href="/#tool" className="font-semibold text-brand hover:underline">
          Open the tool
        </Link>
        , browse the{" "}
        <Link href="/blog" className="font-semibold text-brand hover:underline">
          guides
        </Link>
        , or read{" "}
        <Link
          href="/blog/prompt-engineering-ai-coding-tools"
          className="font-semibold text-brand hover:underline"
        >
          prompt engineering for AI coding tools
        </Link>
        .
      </p>
    </div>
  );
}
