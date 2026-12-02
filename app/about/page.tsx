import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/config";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description:
    "About LinkToPrompt — a focused tool that turns public web pages into ready-to-use AI prompts.",
  alternates: { canonical: absoluteUrl("/about") },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand">About</p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">About LinkToPrompt</h1>
      <div className="mt-6 space-y-4 text-navy/75 leading-relaxed">
        <p>
          LinkToPrompt helps you turn any public link or web app into a ready-to-use AI prompt.
          Paste a URL, choose what you want — rebuild, copy the design, use the page as context,
          or describe a custom goal — and get a polished prompt for ChatGPT, Claude, Cursor, v0,
          Lovable, Bolt, and similar tools.
        </p>
        <p>
          The product is intentionally simple: no accounts, no database, and no server-side storage
          of URLs or generated results. It reads publicly available HTML, extracts useful signals,
          and asks OpenAI to draft the prompt. JavaScript-heavy pages may yield limited content;
          when that happens, you will see a notice and still get the best prompt possible from what
          was found.
        </p>
        <p>
          We do not invent statistics, testimonials, ratings, or awards in product copy or generated
          guidance. Honesty about limitations is part of the product.
        </p>
        <p>
          Contact:{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-semibold text-brand hover:underline"
          >
            {CONTACT_EMAIL}
          </a>{" "}
          (placeholder inbox).
        </p>
      </div>
      <p className="mt-8">
        <Link href="/#tool" className="font-semibold text-brand hover:underline">
          Try LinkToPrompt
        </Link>
      </p>
    </div>
  );
}
