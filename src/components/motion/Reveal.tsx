import type { CSSProperties, ElementType, ReactNode } from 'react';

/**
 * Pembungkus muncul saat digulir. Server component: hanya memasang atribut data-reveal,
 * animasinya diurus RevealObserver dan CSS. `index` memberi jeda bertingkat 70 ms per item.
 * Tanpa JS (html tanpa kelas .js) konten langsung tampil.
 */
export function Reveal({ as, index = 0, className, children, id }: { as?: ElementType; index?: number; className?: string; children: ReactNode; id?: string }) {
  const Tag = as ?? 'div';
  return (
    <Tag data-reveal="" id={id} className={className} style={{ '--i': index } as CSSProperties}>
      {children}
    </Tag>
  );
}
