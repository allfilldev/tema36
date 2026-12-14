'use client';

import Link from 'next/link';
import { useState } from 'react';
import { buttonClass } from '@/components/ui/Button';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { DEFAULT_PORT_ID, findPort, ports, regionName, regions, TRANSIT_NOTE } from '@/content/ports';
import { scheduleConfig } from '@/content/schedule';
import { waMessages } from '@/content/site';
import { nextDepartureLabel } from '@/lib/schedule';
import { useToday } from '@/lib/useToday';
import { cn } from '@/lib/utils';
import { waUrl } from '@/lib/whatsapp';

const label = 'text-[13px] font-semibold tracking-[0.03em] text-text-muted';

/**
 * Pencari rute di bawah hero (PRD 8.5). R0: Makassar terpilih dan hasil langsung tampil.
 * R1: ganti tujuan, kartu berganti dengan crossfade. Di HP pilihan dibuka lewat bottom sheet.
 */
export function RouteFinder() {
  const [dest, setDest] = useState(DEFAULT_PORT_ID);
  const [sheet, setSheet] = useState(false);
  const today = useToday();
  const p = findPort(dest) ?? ports[6];

  return (
    <div className="rounded-[14px] border border-line bg-white p-[clamp(20px,3vw,40px)] shadow-[0_14px_36px_rgba(12,27,38,0.14)]">
      <div className="flex flex-wrap gap-[clamp(24px,3vw,48px)]">
        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-4">
          <h2 className="h2-sm tracking-[-0.02em] text-ink">Pilih tujuan, lihat perkiraan transitnya.</h2>
          <div className="flex flex-col gap-1.5">
            <span className={label}>ASAL</span>
            <span className="text-[17px] font-semibold text-ink">Semarang (Tanjung Emas)</span>
          </div>
          <label htmlFor="tujuan" className={cn(label, '-mb-2')}>
            TUJUAN
          </label>
          <select
            id="tujuan"
            value={dest}
            onChange={(e) => setDest(e.target.value)}
            className="hidden h-[52px] w-full rounded-lg border-2 border-ink bg-white px-3.5 text-[17px] font-medium text-ink md:block"
          >
            {regions.map((r) => (
              <optgroup key={r.id} label={r.name}>
                {ports
                  .filter((x) => x.region === r.id)
                  .map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.name}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setSheet(true)}
            aria-haspopup="dialog"
            className="flex h-[52px] w-full items-center justify-between rounded-lg border-2 border-ink bg-white px-3.5 text-left text-[17px] font-medium text-ink md:hidden"
          >
            <span>
              {p.name} <span className="text-text-muted">· {regionName(p.region)}</span>
            </span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
            <span className="sr-only">, ubah tujuan</span>
          </button>
          <a href={waUrl(waMessages.otherDestination)} target="_blank" rel="noopener noreferrer" className="link-u text-[15px] font-semibold text-sea">
            Tujuan lain? Tanya tim kami
          </a>
        </div>

        <div key={p.id} aria-live="polite" className="swap-in flex min-w-0 flex-[2_1_460px] flex-col gap-5 rounded-[10px] bg-surface p-[clamp(20px,2.4vw,32px)]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-[clamp(28px,2.8vw,36px)] font-bold tracking-[-0.02em] text-ink">{p.name}</span>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-sm font-semibold text-text">
              <span aria-hidden="true" className="size-2 bg-oxide" />
              {regionName(p.region)}
            </span>
          </div>
          <dl className="flex flex-wrap gap-x-6 gap-y-4">
            {[
              ['TRANSIT', `${p.transit} hari`],
              ['FREKUENSI', p.frequency],
              ['RUTE', p.route],
            ].map(([k, v]) => (
              <div key={k} className="min-w-0 flex-[1_1_140px]">
                <dt className={label}>{k}</dt>
                <dd className="mt-1 font-display text-xl font-bold text-ink tnum">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="text-base text-ink">
            <span className="font-semibold">Keberangkatan terdekat:</span>{' '}
            {today ? <span className="tnum">{nextDepartureLabel(p, scheduleConfig, today)}</span> : <span className="inline-block h-4 w-24 animate-pulse rounded bg-line align-middle" aria-hidden="true" />}
          </p>
          <div className="flex flex-wrap gap-3 max-sm:flex-col">
            <Link href={`/minta-penawaran?tujuan=${p.id}&dari=pencari`} className={buttonClass('sea')}>
              Minta penawaran ke {p.name}
            </Link>
            <Link href={`/jadwal?tujuan=${p.id}`} className={buttonClass('line')}>
              Lihat jadwal {p.name}
            </Link>
          </div>
          <p className="text-[13px] text-text-muted">{TRANSIT_NOTE}</p>
        </div>
      </div>

      <BottomSheet open={sheet} onClose={() => setSheet(false)} title="Pilih tujuan">
        {regions.map((r) => (
          <div key={r.id} role="group" aria-label={r.name} className="pt-4">
            <p className="mb-2 text-[13px] font-semibold tracking-[0.03em] text-text-muted">{r.name.toUpperCase()}</p>
            <div className="flex flex-col">
              {ports
                .filter((x) => x.region === r.id)
                .map((x) => (
                  <button
                    key={x.id}
                    type="button"
                    aria-pressed={x.id === dest}
                    onClick={() => {
                      setDest(x.id);
                      setSheet(false);
                    }}
                    className={cn('flex min-h-12 items-center justify-between border-b border-line text-left text-[17px]', x.id === dest ? 'font-bold text-sea' : 'text-ink')}
                  >
                    {x.name}
                    <span className="text-sm text-text-muted">{x.transit} hari</span>
                  </button>
                ))}
            </div>
          </div>
        ))}
      </BottomSheet>
    </div>
  );
}
