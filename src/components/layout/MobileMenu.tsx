'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Logo } from '@/components/Logo';
import { buttonClass } from '@/components/ui/Button';
import { nav, site, waMessages, type NavId } from '@/content/site';
import { cn } from '@/lib/utils';
import { waUrl } from '@/lib/whatsapp';

const iconBtn = 'flex size-11 shrink-0 items-center justify-center rounded-lg border border-line bg-white text-ink';

/** Header HP (di bawah 1280 px) dan panel menu dari kanan. Panel mengunci scroll dan fokus, Escape menutup. */
export function MobileMenu({ active }: { active: NavId }) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const toggle = toggleRef.current;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'Tab' && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>('a, button');
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
      toggle?.focus();
    };
  }, [open]);

  return (
    <div className="xl:hidden">
      <div className="flex h-16 items-center justify-between gap-2 px-5 max-[379px]:px-4">
        <Logo className="[&>span:last-child]:max-[379px]:text-[22px]" />
        <div className="flex items-center gap-2">
          <Link href="/minta-penawaran" className={buttonClass('sea', 'sm', 'whitespace-nowrap max-[379px]:px-3 max-[379px]:text-sm')}>
            Minta penawaran
          </Link>
          <button ref={toggleRef} type="button" aria-label="Buka menu" aria-expanded={open} aria-controls="menu-hp" onClick={() => setOpen(true)} className={iconBtn}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 z-50">
          <div aria-hidden="true" className="fade-in absolute inset-0 bg-ink/50" onClick={() => setOpen(false)} />
          <div
            ref={panelRef}
            id="menu-hp"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="slide-in-right absolute inset-y-0 right-0 flex w-full max-w-[400px] flex-col overflow-y-auto bg-white text-ink"
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5">
              <Logo />
              <button ref={closeRef} type="button" aria-label="Tutup menu" onClick={() => setOpen(false)} className={iconBtn}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
            <nav aria-label="Navigasi utama" className="flex flex-col px-5 pt-2">
              {nav.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={item.id === active ? 'page' : undefined}
                  className="flex min-h-[52px] items-center border-b border-line text-lg font-semibold"
                >
                  <span className={cn('border-b-[3px] pb-0.5', item.id === active ? 'border-sea' : 'border-transparent')}>{item.label}</span>
                </Link>
              ))}
            </nav>
            <div className="flex flex-col gap-4 px-5 pt-6 pb-8">
              <Link href="/minta-penawaran" className={buttonClass('sea', 'md', 'w-full')}>
                Minta penawaran
              </Link>
              <div className="flex flex-col gap-1 text-[15px] text-text">
                <a href={waUrl(waMessages.general)} target="_blank" rel="noopener noreferrer" className="font-semibold text-sea">
                  WhatsApp {site.contact.whatsappDisplay}
                </a>
                <span>{site.contact.hours}</span>
                <Link href="/kontak#status" className="font-semibold text-sea">
                  Tanya status kiriman
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
