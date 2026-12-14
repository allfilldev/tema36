import type { FaqItem } from '@/lib/types';

/** Daftar FAQ dengan <details> bawaan: tetap bisa dibuka tanpa JavaScript. Butir pertama terbuka sejak awal. */
export function FaqList({ items, firstOpen = true }: { items: FaqItem[]; firstOpen?: boolean }) {
  return (
    <div className="border-t border-line">
      {items.map((f, i) => (
        <details key={f.q} open={firstOpen && i === 0} className="border-b border-line">
          <summary className="flex min-h-11 items-center justify-between gap-4 py-5 font-display text-[19px] leading-[1.3] font-bold text-ink">
            <span>{f.q}</span>
            <svg className="faq-icon shrink-0 text-sea" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </summary>
          <p className="mb-5 max-w-[720px] text-[17px] leading-relaxed text-text">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
