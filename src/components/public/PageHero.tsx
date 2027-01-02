import Link from "next/link";

export function PageHero({
  breadcrumbs,
  title,
  description,
  metaLabel,
  metaValue,
}: {
  breadcrumbs: { label: string; href?: string }[];
  title: string;
  description?: string | null;
  metaLabel?: string;
  metaValue?: string;
}) {
  return (
    <section className="border-b border-[#21231e]/10 bg-[#ece4d7]/55 pb-12 pt-32 md:pb-16 md:pt-36">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex flex-wrap items-center gap-2 text-[0.72rem] uppercase tracking-[0.18em] text-[#66655d]"
            >
              {breadcrumbs.map((crumb, idx) => (
                <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-2">
                  {idx > 0 ? <span aria-hidden="true">/</span> : null}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="transition hover:text-[#21231e]"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#21231e]">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
            <h1 className="font-display text-4xl font-normal tracking-[-0.015em] text-[#21231e] sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            {description ? (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#66655d] md:text-lg">
                {description}
              </p>
            ) : null}
          </div>

          {metaLabel || metaValue ? (
            <div className="shrink-0 border-l border-[#21231e]/18 pl-5 md:text-right md:border-l-0 md:border-r md:pl-0 md:pr-5">
              {metaLabel ? (
                <p className="text-[0.68rem] uppercase tracking-[0.2em] text-[#66655d]">
                  {metaLabel}
                </p>
              ) : null}
              {metaValue ? (
                <p className="mt-1 font-display text-3xl text-[#21231e]">
                  {metaValue}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
