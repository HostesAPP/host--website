import type { ReactNode } from "react";

export type PolicySection = {
  title: string;
  content: ReactNode;
};

type PolicyPageProps = {
  title: string;
  description: string;
  highlights: string[];
  sections: PolicySection[];
  contactTitle: string;
  contactDescription: string;
};

export default function PolicyPage({
  title,
  description,
  highlights,
  sections,
  contactTitle,
  contactDescription,
}: PolicyPageProps) {
  const [firstWord, ...remainingWords] = title.split(" ");

  return (
    <main className="min-h-screen bg-background">
      <section className="border-b border-border-subtle px-6 py-20 md:py-28">
        <div className="mx-auto max-w-5xl">
          <span className="inline-flex rounded-full border border-primary px-4 py-1.5 text-xs font-medium text-primary">
            LEGAL
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
            {firstWord}{" "}
            <span className="text-primary">{remainingWords.join(" ")}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
            {description}
          </p>
        </div>
      </section>

      <section className="px-6 py-12 md:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 border-l-4 border-primary bg-surface-muted px-6 py-6 md:px-8">
            <h2 className="text-lg font-bold">Key points</h2>
            <ul className="mt-5 space-y-3 text-sm leading-7 md:text-base">
              {highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-10">
            {sections.map((section) => (
              <article key={section.title}>
                <h2 className="text-xl font-bold tracking-tight md:text-2xl">
                  {section.title}
                </h2>
                <div className="mt-4 space-y-4 text-sm leading-7 md:text-base">
                  {section.content}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 border-t border-border-subtle pt-10">
            <h2 className="text-2xl font-bold">{contactTitle}</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 md:text-base">
              {contactDescription}
            </p>
            <a
              href="mailto:hello@bookhostes.com"
              className="mt-6 inline-flex items-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Contact Hosté
            </a>
            <p className="mt-6 text-xs text-muted-foreground">
              Hosté Technology Limited · Lagos, Nigeria
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
