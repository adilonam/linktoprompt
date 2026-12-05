import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { SITE_URL } from "@/lib/config";

export const HOME_FAQS = [
  {
    question: "What does LinkToPrompt do?",
    answer:
      "LinkToPrompt fetches the public HTML of a URL you provide, extracts useful page signals, and generates a polished AI prompt you can paste into tools like ChatGPT, Claude, Cursor, v0, Lovable, or Bolt.",
  },
  {
    question: "Does it run JavaScript on the page?",
    answer:
      "No. It reads publicly available HTML. JavaScript-heavy apps may return limited content. When that happens, LinkToPrompt still generates the best prompt it can from title, meta tags, and any static HTML it found, and shows a notice.",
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
];

export function FaqSection() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="faq-heading">
      <JsonLd data={jsonLd} />
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">FAQ</p>
        <h2 id="faq-heading" className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          Questions, answered
        </h2>
        <p className="mt-3 text-navy/65">
          Prefer the full list? Visit the{" "}
          <Link href="/faq" className="font-semibold text-brand hover:underline">
            FAQ page
          </Link>
          , read{" "}
          <Link
            href="/how-it-works"
            className="font-semibold text-brand hover:underline"
          >
            how it works
          </Link>
          , or browse the{" "}
          <Link href="/blog" className="font-semibold text-brand hover:underline">
            blog
          </Link>
          .
        </p>
      </div>
      <div className="mt-8 divide-y divide-blue-100 rounded-2xl border border-blue-100 bg-white">
        {HOME_FAQS.map((faq) => (
          <details key={faq.question} className="group px-5 py-4">
            <summary className="cursor-pointer list-none font-semibold text-navy outline-none marker:content-none focus-visible:ring-2 focus-visible:ring-brand rounded">
              <span className="flex items-center justify-between gap-4">
                {faq.question}
                <span className="text-brand transition group-open:rotate-45">+</span>
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-navy/65">{faq.answer}</p>
          </details>
        ))}
      </div>
      <p className="sr-only">{SITE_URL}</p>
    </section>
  );
}
