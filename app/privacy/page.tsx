import type { Metadata } from "next";
import { CONTACT_EMAIL, GTM_ID } from "@/lib/config";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for LinkToPrompt — what we process, what we do not store, and how OpenAI is used.",
  alternates: { canonical: absoluteUrl("/privacy") },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand">Legal</p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">Privacy Policy</h1>
      <p className="mt-3 text-sm text-navy/55">Last updated: December 3, 2026</p>
      <div className="prose-like mt-8 space-y-5 text-navy/75 leading-relaxed">
        <p>
          LinkToPrompt (“we”, “us”) provides a web tool that turns a public URL into an AI prompt.
          This policy explains what information is processed when you use https://www.linktoprompt.com.
        </p>
        <h2 className="text-xl font-bold text-navy">Information we process</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>URL and options you submit</strong> — the page URL, mode, target tool, language,
            and optional custom goal are sent to our API to generate a prompt.
          </li>
          <li>
            <strong>Page content</strong> — we fetch publicly available HTML from the URL you provide
            (with SSRF protections) and extract signals such as title, meta tags, headings, and visible text.
          </li>
          <li>
            <strong>Optional page screenshot</strong> — when you request a screenshot, we ask a
            screenshot service to capture the public page so we can show a preview beside your prompt.
            LinkToPrompt does not store that image.
          </li>
          <li>
            <strong>Technical data</strong> — standard request metadata such as IP address may be used
            temporarily for an in-memory rate limit. We do not operate user accounts.
          </li>
        </ul>
        <h2 className="text-xl font-bold text-navy">What we do not store</h2>
        <p>
          There is no product database of accounts, saved URLs, generated prompts, or screenshots.
          Request data is processed to fulfill your generation or screenshot request and is not retained
          as a user history feature.
        </p>
        <h2 className="text-xl font-bold text-navy">OpenAI processing</h2>
        <p>
          Extracted page content and your options are sent to OpenAI to generate the prompt, using the
          configured model (default gpt-4o-mini). Screenshots are not sent to OpenAI by LinkToPrompt.
          OpenAI processes prompt-generation content according to its own terms and policies. Do not
          submit URLs or goals that include secrets you are not allowed to share.
        </p>
        <h2 className="text-xl font-bold text-navy">Cookies and analytics</h2>
        <p>
          The core tool does not require an account cookie. LinkToPrompt uses Google Tag Manager
          (container {GTM_ID}) to load analytics and related tags. Google may set cookies or
          collect usage data (such as pages viewed and approximate location derived from IP)
          according to Google’s policies. Hosting providers may also keep standard technical logs
          used to operate and secure the site.
        </p>
        <h2 className="text-xl font-bold text-navy">Contact</h2>
        <p>
          Questions:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-brand hover:underline">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
