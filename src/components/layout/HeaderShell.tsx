'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Pembungkus header: menempel, dan memberi bayangan tipis setelah halaman digulir. */
export function HeaderShell({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 transition-shadow duration-200 xl:-top-9',
        scrolled && 'shadow-[0_6px_20px_rgba(12,27,38,0.08)]',
      )}
    >
      {children}
    </header>
  );
}
