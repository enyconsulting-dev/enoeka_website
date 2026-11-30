import Link from "next/link";

export type LegalNavItem = {
  id: string;
  label: string;
};

type LegalPageProps = {
  title: string;
  eyebrow: string;
  description: string;
  updated: string;
  sections: LegalNavItem[];
  children: React.ReactNode;
};

export function LegalPage({
  title,
  eyebrow,
  description,
  updated,
  sections,
  children,
}: LegalPageProps) {
  return (
    <main className="bg-warm-white">
      <header className="relative overflow-hidden bg-char px-6 pb-14 pt-12 text-white lg:px-12 lg:pb-20 lg:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border border-pink/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -top-16 h-64 w-64 rounded-full border border-pink/20"
        />
        <div className="relative mx-auto max-w-content">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-pink">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <span aria-hidden="true" className="text-white/35">/</span>
            <span>{eyebrow}</span>
          </div>
          <div className="mt-10 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/50">
              Eno Eka · Legal
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,7vw,5rem)] font-bold leading-[1.05]">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              {description}
            </p>
            <p className="mt-7 inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/65">
              Effective and last updated: {updated}
            </p>
          </div>
          <nav aria-label="Related legal documents" className="mt-10 flex flex-wrap gap-2">
            {[
              { href: "/privacy", label: "Privacy" },
              { href: "/terms", label: "Terms of Use" },
              { href: "/refund", label: "Refund Policy" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.href === currentLegalPath(eyebrow) ? "page" : undefined}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                  item.href === currentLegalPath(eyebrow)
                    ? "border-pink bg-pink text-char"
                    : "border-white/20 text-white/75 hover:border-pink hover:text-pink"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <div className="mx-auto grid max-w-content gap-10 px-6 py-10 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-14 lg:px-12 lg:py-16">
        <aside className="self-start lg:sticky lg:top-8">
          <details className="rounded-xl border border-border bg-white p-4 lg:hidden">
            <summary className="cursor-pointer text-sm font-semibold text-char">
              On this page
            </summary>
            <nav aria-label={`${title} sections`} className="legal-toc mt-3">
              <ol>
                {sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>{section.label}</a>
                  </li>
                ))}
              </ol>
            </nav>
          </details>
          <div className="hidden lg:block">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
              On this page
            </p>
            <nav aria-label={`${title} sections`} className="legal-toc">
              <ol>
                {sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>{section.label}</a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
          <div className="mt-4 rounded-2xl bg-pink-light p-5 lg:mt-7">
            <p className="font-display text-lg font-bold text-char">Need help?</p>
            <p className="mt-2 text-sm leading-relaxed text-mid">
              Contact us about this document at{" "}
              <a className="font-semibold text-pink-deep underline" href="mailto:eno@enoeka.com">
                eno@enoeka.com
              </a>
              .
            </p>
          </div>
        </aside>
        <article className="legal-document min-w-0 space-y-5">{children}</article>
      </div>
    </main>
  );
}

function currentLegalPath(eyebrow: string) {
  if (eyebrow === "Privacy") return "/privacy";
  if (eyebrow === "Refund Policy") return "/refund";
  return "/terms";
}

export function LegalSection({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-8 rounded-2xl border border-border/80 bg-white p-6 shadow-[0_8px_32px_rgba(26,26,26,0.025)] sm:p-9"
    >
      <h2>
        {number && <span className="legal-section-number">{number}</span>}
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function LegalSubsection({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mt-7 scroll-mt-8 first:mt-0">
      <h3>{title}</h3>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export function LegalCallout({ children }: { children: React.ReactNode }) {
  return <div className="legal-callout">{children}</div>;
}
