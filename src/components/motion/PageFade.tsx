'use client';

import { useState, type ReactNode } from 'react';

let firstLoad = true;

/**
 * Fade antar halaman. Muat pertama tidak di-fade (halaman tampil sejak paint pertama, LCP tidak tertunda);
 * navigasi berikutnya memasang ulang template sehingga halaman baru masuk dengan fade singkat.
 */
export function PageFade({ children }: { children: ReactNode }) {
  const [animate] = useState(() => {
    if (typeof window === 'undefined') return false;
    const a = !firstLoad;
    firstLoad = false;
    return a;
  });
  return <div className={animate ? 'page-in' : undefined}>{children}</div>;
}
