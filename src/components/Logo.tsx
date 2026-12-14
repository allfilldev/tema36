import Link from 'next/link';
import { cn } from '@/lib/utils';

/** Glyph kapal dan kontainer dari Header.dc.html (disalin apa adanya). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn('inline-flex size-[38px] shrink-0 items-center justify-center rounded-[9px] bg-logo', className)}>
      <svg width="26" height="26" viewBox="0 0 24 24">
        <path d="M2.5 15.5h19l-2.6 4.2H5.1z" fill="#fff" />
        <rect x="5.5" y="9.5" width="4.2" height="5" fill="#fff" />
        <rect x="10.4" y="9.5" width="4.2" height="5" fill="#fff" />
        <rect x="10.4" y="4.2" width="4.2" height="4.5" fill="#fff" />
        <rect x="15.3" y="11.5" width="3.4" height="3" fill="#fff" />
      </svg>
    </span>
  );
}

/** Mark Haluan + wordmark. `tone` dark untuk latar tinta (footer). */
export function Logo({ tone = 'light', href = '/', className }: { tone?: 'light' | 'dark'; href?: string | null; className?: string }) {
  const inner = (
    <>
      <LogoMark />
      <span className={cn('font-display text-2xl font-bold tracking-[-0.02em] xl:text-[26px]', tone === 'dark' ? 'text-white' : 'text-ink')}>Haluan</span>
    </>
  );
  const cls = cn('inline-flex items-center gap-2.5 xl:gap-3', className);
  if (href === null) return <span className={cls}>{inner}</span>;
  return (
    <Link href={href} aria-label="Haluan, ke beranda" className={cls}>
      {inner}
    </Link>
  );
}
