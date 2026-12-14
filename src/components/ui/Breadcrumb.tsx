import Link from 'next/link';

/** Breadcrumb halaman dalam: Beranda / ... / halaman aktif. */
export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-sm text-text-muted">
      <ol className="flex flex-wrap items-center gap-x-2">
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {it.href ? (
              <Link href={it.href} className="link-u text-text-muted">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-semibold text-ink">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Kepala halaman dalam (latar surface): breadcrumb, H1, kalimat pengantar. */
export function PageHeader({ crumbs, title, lead, children }: { crumbs: { label: string; href?: string }[]; title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <section className="bg-surface py-[clamp(36px,4.5vw,64px)]">
      <div className="wrap">
        <Breadcrumb items={crumbs} />
        <h1 className="h1-page max-w-[900px] text-ink">{title}</h1>
        {lead && <p className="lead mt-4 max-w-[720px] text-text">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
