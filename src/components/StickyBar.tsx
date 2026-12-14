'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { buttonClass } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

/**
 * Bar pesan menempel di HP (Detail layanan, PRD 7.3). Tampil setelah hero lewat, hilang saat bagian
 * Pertanyaan tentang layanan atau CTA penutup terlihat. Saat tampil, ShowcaseCTA naik setinggi bar
 * lewat variabel --sticky-offset di <html>.
 */
export function StickyBar({ href, heroId, hideIds }: { href: string; heroId: string; hideIds: string[] }) {
  const [pastHero, setPastHero] = useState(false);
  const [hidden, setHidden] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const visible = pastHero && !hidden;

  useEffect(() => {
    const hero = document.getElementById(heroId);
    const ends = hideIds.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const seen = new Set<Element>();
    const ioHero = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0));
    const ioEnd = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target);
      setHidden(seen.size > 0);
    });
    if (hero) ioHero.observe(hero);
    ends.forEach((el) => ioEnd.observe(el));
    return () => {
      ioHero.disconnect();
      ioEnd.disconnect();
    };
  }, [heroId, hideIds]);

  useEffect(() => {
    const root = document.documentElement;
    const mobile = window.matchMedia('(max-width: 767px)').matches;
    const h = barRef.current?.offsetHeight ?? 0;
    root.style.setProperty('--sticky-offset', visible && mobile ? `${h}px` : '0px');
    return () => {
      root.style.removeProperty('--sticky-offset');
    };
  }, [visible]);

  return (
    <div
      ref={barRef}
      aria-hidden={!visible}
      className={cn(
        'sticky-bar fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white px-4 py-2.5 shadow-[0_-6px_18px_rgba(12,27,38,0.1)] md:hidden',
        visible ? 'translate-y-0' : 'pointer-events-none translate-y-full',
      )}
    >
      <Link href={href} tabIndex={visible ? 0 : -1} className={buttonClass('sea', 'md', 'w-full')}>
        Minta penawaran
      </Link>
    </div>
  );
}
