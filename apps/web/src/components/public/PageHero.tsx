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
    <section className="border-b border-[#326009]/12 bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex flex-wrap items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-[#4c6a24]"
            >
              {breadcrumbs.map((crumb, idx) => (
                <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-2">
                  {idx > 0 ? <span aria-hidden="true" className="text-[#cf9b63]">/</span> : null}
                  {crumb.href ? (
                    <Link href={crumb.href} className="transition hover:text-[#326009]">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#1f2817]">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
            <h1 className="font-display text-4xl font-medium tracking-[-0.015em] text-[#1f2817] sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <div aria-hidden="true" className="mt-4 h-[2px] w-14 bg-[#cf9b63]" />
            {description ? (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#56614a] md:text-lg">
                {description}
              </p>
            ) : null}
          </div>

          {metaLabel || metaValue ? (
            <div className="shrink-0 rounded-sm border-l-2 border-[#cf9b63] bg-[#f8f7f0] px-5 py-3.5 md:text-right md:border-l-0 md:border-r-2">
              {metaLabel ? (
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#4c6a24]">
                  {metaLabel}
                </p>
              ) : null}
              {metaValue ? (
                <p className="mt-0.5 font-display text-3xl font-semibold text-[#326009]">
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
