import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon } from '@/components/Icon';
import { Reveal } from '@/components/motion/Reveal';
import { buttonClass } from '@/components/ui/Button';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { FaqList } from '@/components/ui/Faq';
import { faq } from '@/content/faq';
import { INCLUSIONS_NOTE } from '@/content/services';
import { quoteHref } from '@/lib/links';
import type { CostStatus, Service } from '@/lib/types';
import { cn } from '@/lib/utils';

/** Hero kecil detail layanan: breadcrumb, H1, kalimat, tombol, foto 4:3 di kanan. */
export function ServiceHero({ s }: { s: Service }) {
  return (
    <section id="detail-hero" className="bg-surface py-[clamp(32px,4vw,56px)]">
      <div className="wrap">
        <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Layanan', href: '/layanan' }, { label: s.name }]} />
        <div className="flex flex-wrap items-center gap-[clamp(24px,4vw,64px)]">
          <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-5">
            <p className="kicker text-sea">Layanan</p>
            <h1 className="h1-page -mt-2 text-ink">{s.name}</h1>
            <p className="lead text-text">{s.teaser}</p>
            <div>
              <Link href={quoteHref({ layanan: s.name })} className={buttonClass('sea', 'md', 'max-sm:w-full')}>
                Minta penawaran untuk layanan ini
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] min-w-0 flex-[1_1_400px] overflow-hidden rounded-[14px] bg-surface max-sm:basis-full max-sm:-order-1">
            <Image src={s.image} alt={s.imageAlt} fill priority sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Block({ title, id, children }: { title: string; id?: string; children: ReactNode }) {
  return (
    <Reveal as="section" id={id} className="flex flex-col gap-5 border-t border-line pt-10 first:border-t-0 first:pt-0 lg:first:border-t lg:first:pt-10">
      <h2 className="h2-sm tracking-[-0.02em] text-ink">{title}</h2>
      {children}
    </Reveal>
  );
}

const statusClass: Record<CostStatus, string> = {
  Termasuk: 'font-semibold text-sea',
  Opsional: 'font-medium text-ink',
  'Dirinci di penawaran': 'font-medium text-ink',
  'Sesuai aturan pelayaran': 'font-medium text-ink',
  'Tidak berlaku': 'font-medium text-text-muted',
};

export function ServiceBody({ s }: { s: Service }) {
  const cols = s.inclusions.columns;
  return (
    <div className="flex min-w-0 flex-col gap-10">
      <Block title="Cocok untuk">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-4">
          {s.fit.map((f) => (
            <div key={f.title} className="flex flex-col gap-2 rounded-[10px] border border-line bg-white p-5">
              <span aria-hidden="true" className="h-1 w-7 bg-oxide" />
              <h3 className="font-display text-lg font-bold text-ink">{f.title}</h3>
              <p className="text-[15px] leading-normal text-text">{f.text}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Yang kami urus">
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-x-6 gap-y-3.5">
          {s.handles.map((h) => (
            <li key={h} className="flex gap-3 leading-normal text-ink">
              <Icon name="check" size={22} strokeWidth={2.4} className="mt-px flex-none text-sea" />
              {h}
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Proses">
        <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-5">
          {s.process.map((p, i) => (
            <li key={p.title} className="flex flex-col gap-1.5 border-t-4 border-sea pt-3.5">
              <span className="font-display text-[15px] font-bold text-sea">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="font-display text-lg font-bold text-ink">{p.title}</h3>
              <p className="text-[15px] leading-normal text-text">{p.text}</p>
            </li>
          ))}
        </ol>
      </Block>

      {s.documents && (
        <Block title="Dokumen yang dibutuhkan">
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-x-6 gap-y-3.5">
            {s.documents.map((d) => (
              <li key={d} className="flex gap-3 leading-normal text-ink">
                <span aria-hidden="true" className="mt-2 size-2 flex-none bg-sea" />
                {d}
              </li>
            ))}
          </ul>
        </Block>
      )}

      <Block title="Termasuk dan belum termasuk">
        <div className="overflow-x-auto rounded-[10px] border border-line">
          <table className={cn('w-full border-collapse text-[15px]', cols.length > 1 ? 'min-w-[520px]' : 'min-w-[320px]')}>
            <caption className="sr-only">Komponen biaya {s.name}</caption>
            <thead>
              <tr className="bg-surface text-left">
                <th scope="col" className="px-4 py-3.5 font-semibold text-ink">Komponen</th>
                {cols.map((c) => (
                  <th key={c} scope="col" className="px-4 py-3.5 font-semibold text-ink">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {s.inclusions.rows.map((r) => (
                <tr key={r.component} className={cn('border-t border-line align-top', r.emphasis && 'bg-sea-tint')}>
                  <th scope="row" className="px-4 py-3.5 text-left font-semibold text-ink">
                    {r.component}
                  </th>
                  {r.statuses.map((st, i) => (
                    <td key={i} className={cn('px-4 py-3.5', statusClass[st])}>
                      {st}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[13px] text-text-muted">{INCLUSIONS_NOTE}</p>
      </Block>

      <Block title="Pertanyaan tentang layanan ini" id="layanan-faq">
        <FaqList items={s.faq.map((i) => faq[i])} firstOpen={false} />
      </Block>
    </div>
  );
}

/** Kolom samping: menempel di desktop, turun di bawah hero di HP. */
export function ServiceAside({ s }: { s: Service }) {
  return (
    <aside aria-label="Minta penawaran" className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-6 lg:sticky lg:top-[100px]">
      <h2 className="font-display text-[22px] leading-[1.2] font-bold text-ink">Perlu penawaran untuk layanan ini?</h2>
      <p className="text-[15px] leading-[1.55] text-text">Kirim rute dan muatan Anda. Kami balas lewat WhatsApp dengan biaya yang dirinci per komponen.</p>
      <Link href={quoteHref({ layanan: s.name })} className={buttonClass('sea', 'md', 'w-full')}>
        Minta penawaran
      </Link>
      <Link href="/alat-bantu" className={buttonClass('line', 'md', 'w-full')}>
        Hitung volume muatan
      </Link>
      <p className="text-[13px] text-text-muted">Harga dirinci di penawaran.</p>
    </aside>
  );
}
