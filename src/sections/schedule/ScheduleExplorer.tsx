'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { chipClass } from '@/components/ui/Chip';
import { findPort, ports, regions } from '@/content/ports';
import { scheduleConfig } from '@/content/schedule';
import { waMessages } from '@/content/site';
import { scheduleRows } from '@/lib/schedule';
import type { RegionId } from '@/lib/types';
import { useToday } from '@/lib/useToday';
import { waUrl } from '@/lib/whatsapp';
import { ScheduleTable } from './ScheduleTable';

const PAGE = 12;
const isRegion = (x: string | null): x is RegionId => regions.some((r) => r.id === x);

/** Filter jadwal tersimpan di URL (?wilayah= dan ?tujuan=), 4 pekan ke depan dari tanggal perangkat (PRD 7.5). */
export function ScheduleExplorer() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const today = useToday();
  const [limit, setLimit] = useState(PAGE);

  const destParam = params.get('tujuan');
  const dest = findPort(destParam)?.id ?? 'all';
  const regionParam = params.get('wilayah');
  const region: RegionId | 'all' = isRegion(regionParam) ? regionParam : dest !== 'all' ? findPort(dest)!.region : 'all';

  const update = (next: { wilayah?: string; tujuan?: string }) => {
    const q = new URLSearchParams();
    if (next.wilayah && next.wilayah !== 'all') q.set('wilayah', next.wilayah);
    if (next.tujuan && next.tujuan !== 'all') q.set('tujuan', next.tujuan);
    setLimit(PAGE);
    router.replace(q.size ? `${pathname}?${q}` : pathname, { scroll: false });
  };

  const list = ports.filter((p) => (region === 'all' || p.region === region) && (dest === 'all' || p.id === dest));
  const all = today ? scheduleRows(list, scheduleConfig.weeksAhead, scheduleConfig, today) : [];
  const shown = all.slice(0, limit);
  const destOptions = ports.filter((p) => region === 'all' || p.region === region);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-1.5">
          <span id="label-wilayah" className="text-[13px] font-semibold tracking-[0.03em] text-text-muted">
            WILAYAH
          </span>
          <div role="group" aria-labelledby="label-wilayah" className="-mx-1 flex gap-2.5 overflow-x-auto px-1 pb-1 md:flex-wrap">
            {[{ id: 'all', name: 'Semua' }, ...regions].map((c) => (
              <button key={c.id} type="button" aria-pressed={region === c.id} onClick={() => update({ wilayah: c.id })} className={chipClass(region === c.id)}>
                {c.name}
              </button>
            ))}
          </div>
        </div>
        <label className="flex w-full min-w-0 flex-[0_1_260px] flex-col gap-1.5 text-[13px] font-semibold tracking-[0.03em] text-text-muted">
          TUJUAN
          <select
            value={dest}
            onChange={(e) => update({ wilayah: region, tujuan: e.target.value })}
            className="h-12 w-full rounded-lg border-[1.5px] border-text-muted bg-white px-3 text-base font-normal tracking-normal text-ink"
          >
            <option value="all">Semua tujuan</option>
            {destOptions.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p aria-live="polite" className="text-[15px] text-text-muted">
        {today ? (
          <>
            <span className="font-semibold text-ink tnum">{all.length}</span> keberangkatan dalam 4 pekan
            {all.length > 0 && `, menampilkan ${shown.length} pertama`}.
          </>
        ) : (
          'Menghitung jadwal dari tanggal hari ini.'
        )}
      </p>

      {today && all.length === 0 ? (
        <div className="flex flex-col items-start gap-3.5 rounded-[10px] border border-dashed border-text-muted p-8">
          <h2 className="font-display text-[22px] font-bold text-ink">Belum ada keberangkatan untuk pilihan ini</h2>
          <p className="text-text">Coba ganti wilayah atau tujuan. Kalau tetap kosong, tanya tim kami.</p>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => update({})} className="min-h-12 rounded-lg border-2 border-ink bg-white px-6 font-semibold text-ink">
              Hapus filter
            </button>
            <ButtonLink href={waUrl(waMessages.general)}>Tanya tim kami</ButtonLink>
          </div>
        </div>
      ) : (
        <ScheduleTable rows={shown} label="Jadwal keberangkatan" withAction withRegion skeleton={today ? 0 : 8} />
      )}

      {all.length > limit && (
        <div>
          <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="min-h-12 rounded-lg border-2 border-ink bg-white px-6 font-semibold text-ink">
            Tampilkan lebih banyak
          </button>
        </div>
      )}
    </div>
  );
}
