import type { Metadata } from "next";
import Link from "next/link";
import { HOME_FAQS } from "@/components/home/faq";
import { JsonLd } from "@/components/json-ld";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about LinkToPrompt — fetching, privacy, modes, limitations, and AI tools.",
  alternates: { canonical: absoluteUrl("/faq") },
};

const EXTRA_FAQS = [
  {
    question: "Can I use prompts with Cursor, v0, Lovable, or Bolt?",
    answer:
      "Yes. Choose the matching target tool so the prompt style fits that environment, or pick Generic for a tool-agnostic prompt.",
  },
  {
    question: "What if a site blocks scraping?",
    answer:
      "Some sites block automated fetches or ship almost empty HTML shells. LinkToPrompt shows a notice and still generates the best prompt possible from whatever was available.",
  },
  {
    question: "Who processes the page content?",
    answer:
      "OpenAI processes extracted page content to generate the prompt. Optional screenshots are captured through a screenshot service for display only and are not sent to OpenAI. LinkToPrompt itself does not keep a server-side store of URLs, prompts, or screenshots.",
  },
  {
    question: "Which languages are supported for output?",
    answer:
      "English (default), French, Spanish, Arabic, and German.",
  },
];

const ALL = [...HOME_FAQS, ...EXTRA_FAQS];

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ALL.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <JsonLd data={jsonLd} />
      <p className="text-sm font-semibold uppercase tracking-wider text-brand">FAQ</p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">
        Frequently asked questions
      </h1>
      <p className="mt-4 text-lg text-navy/70">
        Straight answers about what LinkToPrompt does — and what it does not do.
      </p>
      <div className="mt-10 space-y-4">
        {ALL.map((faq) => (
          <section key={faq.question} className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-navy">{faq.question}</h2>
            <p className="mt-2 text-sm leading-relaxed text-navy/70">{faq.answer}</p>
          </section>
        ))}
      </div>
      <p className="mt-10 text-navy/70">
        Still curious? Read{" "}
        <Link href="/about" className="font-semibold text-brand hover:underline">
          About
        </Link>{" "}
        or{" "}
        <Link href="/#tool" className="font-semibold text-brand hover:underline">
          try the tool
        </Link>
        .
      </p>
    </div>
  );
}
