'use client';

import { useEffect } from 'react';

const SELECTOR = '[data-reveal]:not(.is-in), [data-draw]:not(.is-in)';

/**
 * Satu IntersectionObserver untuk semua elemen [data-reveal] di halaman.
 * Dipasang di template.tsx sehingga dijalankan ulang di setiap navigasi. MutationObserver ikut mendaftarkan
 * elemen yang muncul belakangan (misalnya setelah Suspense selesai).
 * Tanpa JS konten langsung tampil karena kelas .js tidak terpasang; saat reduced motion gerak dimatikan di CSS.
 */
export function RevealObserver() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll(SELECTOR).forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    const scan = (root: ParentNode) => root.querySelectorAll(SELECTOR).forEach((el) => io.observe(el));
    scan(document);
    const mo = new MutationObserver((records) => {
      for (const r of records)
        r.addedNodes.forEach((n) => {
          if (n instanceof Element) {
            if (n.matches(SELECTOR)) io.observe(n);
            scan(n);
          }
        });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
