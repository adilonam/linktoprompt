import Link from "next/link";
import { ArrowRight, ClipboardPaste, Wand2, type LucideIcon } from "lucide-react";
import { LogoMark } from "@/components/logo-mark";

type Step = {
  title: string;
  body: string;
  icon?: LucideIcon;
  brand?: boolean;
};

const steps: Step[] = [
  {
    icon: ClipboardPaste,
    title: "Paste any public URL",
    body: "Drop in a website or web app link. LinkToPrompt fetches the public HTML and extracts structure, copy, and design signals.",
  },
  {
    icon: Wand2,
    title: "Pick a mode and tool",
    body: "Rebuild, copy the design, use the page as context, or describe a custom goal. Tune the prompt for ChatGPT, Claude, Cursor, v0, and more.",
  },
  {
    brand: true,
    title: "Copy a polished prompt",
    body: "Get a ready-to-paste prompt with counts, download, and optional Open in ChatGPT / Claude links when the prompt is short enough.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="how-heading">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">How it works</p>
          <h2 id="how-heading" className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Three steps from link to prompt
          </h2>
          <p className="mt-3 text-navy/65">
            No account required. Nothing is stored server-side — your URL and generated prompt stay in the request.
          </p>
        </div>
        <Link
          href="/how-it-works"
          className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
        >
          Full how-it-works guide
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
      <ol className="mt-10 grid gap-6 md:grid-cols-3">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-soft-blue text-brand">
                {step.brand ? (
                  <LogoMark size={22} className="h-[22px] w-[22px]" />
                ) : step.icon ? (
                  <step.icon className="h-5 w-5" aria-hidden />
                ) : null}
              </span>
              <span className="text-sm font-semibold text-navy/45">Step {index + 1}</span>
            </div>
            <h3 className="mt-4 text-lg font-bold text-navy">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-navy/65">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
