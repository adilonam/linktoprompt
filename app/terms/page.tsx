import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/lib/config";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for LinkToPrompt — acceptable use, limitations, and disclaimer.",
  alternates: { canonical: absoluteUrl("/terms") },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand">Legal</p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">Terms of Service</h1>
      <p className="mt-3 text-sm text-navy/55">Last updated: December 3, 2026</p>
      <div className="mt-8 space-y-5 text-navy/75 leading-relaxed">
        <p>
          By using LinkToPrompt at https://www.linktoprompt.com you agree to these terms.
        </p>
        <h2 className="text-xl font-bold text-navy">The service</h2>
        <p>
          LinkToPrompt generates AI prompts from publicly available HTML for a URL you provide.
          It does not fully execute JavaScript-heavy pages, does not guarantee perfect fidelity to a
          live app, and does not store your URLs or results as a hosted history.
        </p>
        <h2 className="text-xl font-bold text-navy">Acceptable use</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>Only submit URLs you are allowed to access and analyze.</li>
          <li>Do not attempt to abuse the service, bypass rate limits, or probe internal networks.</li>
          <li>Do not use generated prompts to infringe others’ rights or violate applicable law.</li>
        </ul>
        <h2 className="text-xl font-bold text-navy">AI output</h2>
        <p>
          Prompts are generated with OpenAI models from extracted content. Outputs may be incomplete
          or inaccurate. You are responsible for reviewing and using them appropriately.
        </p>
        <h2 className="text-xl font-bold text-navy">Disclaimer</h2>
        <p>
          The service is provided “as is” without warranties of any kind. To the fullest extent
          permitted by law, LinkToPrompt is not liable for indirect or consequential damages arising
          from use of the service.
        </p>
        <h2 className="text-xl font-bold text-navy">Contact</h2>
        <p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-brand hover:underline">
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </div>
  );
}
