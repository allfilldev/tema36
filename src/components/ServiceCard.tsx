import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import type { Service } from '@/lib/types';

/** Ubin layanan berfoto 4:3 (Beranda) dan kartu /layanan (dengan 3 butir bertanda kotak biru). */
export function ServiceCard({ s, withBullets, headingLevel = 'h3' }: { s: Service; withBullets?: boolean; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel;
  return (
    <Link href={`/layanan/${s.slug}`} className="card-lift flex w-full flex-col overflow-hidden rounded-xl border border-line bg-white text-ink">
      <div className="relative aspect-[4/3] bg-surface">
        <Image src={s.image} alt={s.imageAlt} fill sizes="(min-width: 1280px) 420px, (min-width: 700px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-6">
        <H className="h3">{s.name}</H>
        <p className="leading-[1.55] text-text">{s.teaser}</p>
        {withBullets && (
          <ul className="mt-1.5 flex flex-col gap-2">
            {s.bullets.map((b) => (
              <li key={b} className="flex gap-2.5 text-[15px] leading-normal text-text">
                <span aria-hidden="true" className="mt-[7px] size-2 flex-none bg-sea" />
                {b}
              </li>
            ))}
          </ul>
        )}
        <span className="mt-auto inline-flex items-center gap-2 pt-2 font-semibold text-sea">
          Lihat layanan <Icon name="arrow" size={18} strokeWidth={2} />
        </span>
      </div>
    </Link>
  );
}
