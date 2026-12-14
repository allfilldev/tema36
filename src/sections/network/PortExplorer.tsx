'use client';

import Link from 'next/link';
import { useState } from 'react';
import { RouteMap } from '@/components/RouteMap';
import { buttonClass } from '@/components/ui/Button';
import { chipClass } from '@/components/ui/Chip';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { DEFAULT_PORT_ID, findPort, ports, regionName, regions, TRANSIT_NOTE } from '@/content/ports';
import { scheduleConfig } from '@/content/schedule';
import { nextDepartureLabel } from '@/lib/schedule';
import type { RegionId } from '@/lib/types';
import { useMediaQuery } from '@/lib/useMediaQuery';
import { useToday } from '@/lib/useToday';
import { cn } from '@/lib/utils';

type Filter = RegionId | 'all';
const DIM = 0.2;
const meta = 'text-xs font-semibold tracking-[0.03em] text-text-muted';

/**
 * Jaringan (PRD 7.4, 8.1): chip wilayah meredupkan rute lain, klik pin membuka panel pelabuhan.
 * HP: peta ilustrasi tanpa pin yang dapat diklik dan tanpa panel; pemilihan lewat chip dan daftar.
 * Daftar pelabuhan dirender lengkap di server, jadi tetap terbaca tanpa JavaScript.
 */
export function PortExplorer() {
  const [region, setRegion] = useState<Filter>('all');
  const [sel, setSel] = useState(DEFAULT_PORT_ID);
  const desktop = useMediaQuery('(min-width: 768px)', true);
  const today = useToday();
  const sp = findPort(sel) ?? ports[6];
  const list = ports.filter((p) => region === 'all' || p.region === region);
  const opacity = Object.fromEntries(regions.map((r) => [r.id, region === 'all' || region === r.id ? 1 : DIM])) as Record<RegionId, number>;

  const chooseRegion = (id: Filter) => {
    setRegion(id);
    if (id !== 'all' && sp.region !== id) setSel(ports.find((p) => p.region === id)!.id);
  };
  const pick = (id: string) => {
    const p = findPort(id);
    if (!p) return;
    setSel(id);
    setRegion(p.region);
  };

  return (
    <>
      <section className="section bg-white">
        <div className="wrap flex flex-col gap-6">
          <div role="group" aria-label="Filter wilayah" className="-mx-1 flex gap-2.5 overflow-x-auto px-1 pb-1 md:flex-wrap">
            {[{ id: 'all' as Filter, name: 'Semua' }, ...regions].map((c) => (
              <button key={c.id} type="button" aria-pressed={region === c.id} onClick={() => chooseRegion(c.id)} className={chipClass(region === c.id)}>
                {c.name}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-start gap-6">
            <div className="min-w-0 flex-[2_1_560px] rounded-xl border border-line bg-[#F7F9FA] p-[clamp(8px,1.5vw,20px)]">
              <RouteMap mode="live" regionOpacity={opacity} selected={desktop ? sel : null} onPick={desktop ? pick : undefined} />
            </div>
            <aside aria-label="Pelabuhan terpilih" aria-live="polite" className="hidden max-w-[400px] min-w-0 flex-[1_1_300px] flex-col gap-[18px] self-start rounded-xl border border-line bg-white p-6 md:flex">
              <p className="text-[13px] font-semibold tracking-[0.03em] text-text-muted">PELABUHAN TERPILIH</p>
              <div key={sp.id} className="swap-in flex flex-col gap-[18px]">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="font-display text-[32px] font-bold tracking-[-0.02em] text-ink">{sp.name}</h2>
                  <span className="inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1 text-sm font-semibold text-text">
                    <span aria-hidden="true" className="size-2 bg-oxide" />
                    {regionName(sp.region)}
                  </span>
                </div>
                <dl className="grid grid-cols-[repeat(auto-fit,minmax(110px,1fr))] gap-3.5">
                  {[
                    ['TRANSIT', `${sp.transit} hari`],
                    ['FREKUENSI', sp.frequency],
                    ['RUTE', sp.route],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className={meta}>{k}</dt>
                      <dd className="mt-1 text-[17px] font-semibold text-ink tnum">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="text-ink">
                  <strong>Keberangkatan terdekat:</strong> <span className="tnum">{today ? nextDepartureLabel(sp, scheduleConfig, today) : ''}</span>
                </p>
                <Link href={`/minta-penawaran?tujuan=${sp.id}&dari=jaringan`} className={buttonClass('sea')}>
                  Minta penawaran ke {sp.name}
                </Link>
                <Link href={`/jadwal?tujuan=${sp.id}`} className={buttonClass('line')}>
                  Lihat jadwal
                </Link>
                <p className="text-[13px] text-text-muted">{TRANSIT_NOTE}</p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="wrap">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <SectionHeading kicker="Daftar pelabuhan" title="16 pelabuhan tujuan (contoh)." />
            <p aria-live="polite" className="text-[15px] text-text-muted">
              {list.length} pelabuhan ditampilkan
            </p>
          </div>
          <ul aria-label="Daftar pelabuhan tujuan" className="overflow-hidden rounded-xl border border-line bg-white">
            {list.map((p) => (
              <li key={p.id} className={cn('flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-line px-5 py-4 first:border-t-0', sel === p.id ? 'bg-surface' : 'bg-white')}>
                <button type="button" aria-pressed={sel === p.id} onClick={() => setSel(p.id)} className="flex min-h-11 min-w-0 flex-[1_1_180px] flex-col gap-0.5 text-left">
                  <span className="text-lg font-semibold text-ink">{p.name}</span>
                  <span className="text-[13px] text-text-muted">{regionName(p.region)}</span>
                </button>
                <dl className="contents text-[15px] text-ink">
                  <div className="flex-[1_1_130px]">
                    <dt className="sr-only">Transit</dt>
                    <dd className="tnum">{p.transit} hari</dd>
                  </div>
                  <div className="flex-[1_1_120px]">
                    <dt className="sr-only">Frekuensi</dt>
                    <dd>{p.frequency}</dd>
                  </div>
                  <div className="flex-[1_1_140px]">
                    <dt className="sr-only">Rute</dt>
                    <dd>{p.route}</dd>
                  </div>
                </dl>
                <div className="flex flex-wrap gap-4">
                  <Link href={`/minta-penawaran?tujuan=${p.id}&dari=jaringan`} className="link-u inline-flex min-h-11 items-center text-[15px] font-semibold text-sea">
                    Minta penawaran<span className="sr-only"> ke {p.name}</span>
                  </Link>
                  <Link href={`/jadwal?tujuan=${p.id}`} className="link-u inline-flex min-h-11 items-center text-[15px] font-semibold text-sea">
                    Jadwal<span className="sr-only"> {p.name}</span>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-text-muted">{TRANSIT_NOTE} Transit dihitung dari pelabuhan ke pelabuhan. Waktu trucking dan kepabeanan belum termasuk.</p>
        </div>
      </section>
    </>
  );
}
