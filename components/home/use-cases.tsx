import type { Dictionary } from "@/lib/i18n/types";

type Props = {
  dict: Dictionary;
};

export function UseCasesSection({ dict }: Props) {
  return (
    <section
      className="border-y border-blue-100 bg-soft-blue/50"
      aria-labelledby="usecases-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">
            {dict.useCases.eyebrow}
          </p>
          <h2
            id="usecases-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl"
          >
            {dict.useCases.title}
          </h2>
          <p className="mt-3 text-navy/65">{dict.useCases.subtitle}</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {dict.useCases.items.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-blue-100/80 bg-white p-6 shadow-sm"
            >
              <h3 className="text-lg font-bold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/65">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
