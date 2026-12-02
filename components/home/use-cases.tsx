const cases = [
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
];

export function UseCasesSection() {
  return (
    <section
      className="border-y border-blue-100 bg-soft-blue/50"
      aria-labelledby="usecases-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">Use cases</p>
          <h2 id="usecases-heading" className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Built for builders, designers, and curious readers
          </h2>
          <p className="mt-3 text-navy/65">
            One tool, four modes — so the same link can become a rebuild brief, a design system, or page context.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {cases.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-blue-100/80 bg-white p-6 shadow-sm"
            >
              <h3 className="text-lg font-bold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/65">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
