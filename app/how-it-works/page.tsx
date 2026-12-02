import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Learn how LinkToPrompt turns a public URL into a ready-to-use AI prompt — fetch, extract, generate, copy.",
  alternates: { canonical: absoluteUrl("/how-it-works") },
};

const steps = [
  {
    title: "1. Paste a public URL",
    body: "Enter any http(s) website or web app link. LinkToPrompt validates the URL, protects against SSRF, and fetches public HTML with redirects checked at each hop.",
  },
  {
    title: "2. Extract page signals",
    body: "Cheerio parses title, meta and OG tags, headings, nav links, buttons, forms, visible text (within a token budget), image alts, colors, and linked fonts.",
  },
  {
    title: "3. Choose mode, tool, and language",
    body: "Pick Rebuild, Copy the design, Page as context, or Custom. Target ChatGPT, Claude, Cursor, v0, Lovable, Bolt, or Generic — and choose an output language.",
  },
  {
    title: "4. Generate and use the prompt",
    body: "OpenAI turns the extraction into a polished prompt. Copy it, download Markdown, or open it in ChatGPT/Claude when it is short enough for a URL.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand">Guide</p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">How LinkToPrompt works</h1>
      <p className="mt-4 text-lg text-navy/70">
        LinkToPrompt reads publicly available HTML. It does not execute page JavaScript, and it does not store your URLs or results.
      </p>
      <div className="mt-10 space-y-6">
        {steps.map((step) => (
          <section key={step.title} className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-navy">{step.title}</h2>
            <p className="mt-2 text-navy/70 leading-relaxed">{step.body}</p>
          </section>
        ))}
      </div>
      <p className="mt-10 text-navy/70">
        Ready to try it?{" "}
        <Link href="/#tool" className="font-semibold text-brand hover:underline">
          Open the tool
        </Link>{" "}
        or browse the{" "}
        <Link href="/blog" className="font-semibold text-brand hover:underline">
          guides
        </Link>
        .
      </p>
    </div>
  );
}
