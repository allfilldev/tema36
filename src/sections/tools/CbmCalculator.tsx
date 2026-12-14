'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import { Num } from '@/components/Num';
import { buttonClass } from '@/components/ui/Button';
import { computeCbm, emptyLine, fmtBilled, fmtCbm, fmtKg, initialLines, MAX_LINES, quoteHrefFromCbm, type CargoLine } from '@/lib/cbm';

const FIELDS: { key: keyof CargoLine; label: string; placeholder?: string }[] = [
  { key: 'l', label: 'PANJANG (CM)' },
  { key: 'w', label: 'LEBAR (CM)' },
  { key: 'h', label: 'TINGGI (CM)' },
  { key: 'n', label: 'JUMLAH KOLI' },
  { key: 'k', label: 'BERAT PER KOLI (KG)', placeholder: 'opsional' },
];

/**
 * Kalkulator CBM (PRD 8.3). Maksimal 5 baris; menghapus satu-satunya baris mengosongkannya.
 * Server merender baris awal 60 x 50 x 40, 50 koli, 25 kg, jadi hasil contoh tetap terbaca tanpa JavaScript.
 */
export function CbmCalculator() {
  const [lines, setLines] = useState<CargoLine[]>(initialLines);
  const uid = useId();
  const r = computeCbm(lines);
  const has = r.cbm > 0;

  const set = (i: number, key: keyof CargoLine, v: string) => setLines((ls) => ls.map((l, j) => (j === i ? { ...l, [key]: v } : l)));
  const remove = (i: number) => setLines((ls) => (ls.length > 1 ? ls.filter((_, j) => j !== i) : [emptyLine()]));

  return (
    <div className="flex flex-wrap items-start gap-6">
      <div className="flex min-w-0 flex-[3_1_520px] flex-col gap-4">
        {lines.map((line, i) => (
          <fieldset key={i} className="flex flex-col gap-3 rounded-[10px] border border-line bg-white p-4">
            <div className="flex items-center justify-between gap-3">
              <legend className="float-left font-semibold text-ink">Muatan {i + 1}</legend>
              <button type="button" onClick={() => remove(i)} aria-label={`Hapus muatan ${i + 1}`} className="min-h-11 min-w-11 text-sm font-semibold text-text-muted hover:text-ink">
                Hapus
              </button>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] items-end gap-3">
              {FIELDS.map((f) => (
                <label key={f.key} htmlFor={`${uid}-${i}-${f.key}`} className="flex min-w-0 flex-col gap-1.5 text-[13px] font-semibold tracking-[0.03em] text-text-muted">
                  {f.label}
                  <input
                    id={`${uid}-${i}-${f.key}`}
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    value={line[f.key]}
                    placeholder={f.placeholder}
                    onChange={(e) => set(i, f.key, e.target.value)}
                    className="h-12 w-full rounded-lg border-[1.5px] border-text-muted bg-white px-3 text-base font-normal tracking-normal text-ink tnum"
                  />
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        {lines.length < MAX_LINES && (
          <div>
            <button type="button" onClick={() => setLines((ls) => [...ls, emptyLine()])} className="min-h-12 rounded-lg border-2 border-sea bg-white px-5 font-semibold text-sea hover:bg-sea-tint">
              Tambah baris
            </button>
          </div>
        )}
        <p className="text-sm text-text-muted">Rumus: panjang x lebar x tinggi (cm) dibagi 1.000.000, dikali jumlah koli. Maksimal 5 baris.</p>
      </div>

      <aside aria-live="polite" aria-label="Hasil perhitungan" className="on-ink flex min-w-0 flex-[2_1_340px] flex-col gap-[18px] self-start rounded-[14px] bg-ink p-7 text-white">
        {has ? (
          <>
            <p className="text-[13px] font-semibold tracking-[0.04em] text-text-on-ink">TOTAL VOLUME</p>
            <p className="font-display text-[56px] leading-none font-bold tracking-[-0.03em] text-sea-light tnum">
              <Num value={fmtCbm(r.cbm)} /> <span className="text-2xl">CBM</span>
            </p>
            <p className="text-[17px] tnum">
              Total berat: <strong>{fmtKg(r.kg)} kg</strong>
            </p>
            <div className="flex flex-col gap-2">
              <div className="h-3 overflow-hidden rounded-md bg-[#22394A]" role="img" aria-label={`Sekitar ${r.pct} persen dari kontainer 20 ft`}>
                <div className="bar-fill h-full bg-sea-light" style={{ width: `${r.pct}%` }} />
              </div>
              <span className="text-sm text-text-on-ink">Sekitar {r.pct}% dari kontainer 20 ft (sekitar 33 CBM).</span>
            </div>
            <p className="border-t border-[#2A4458] pt-3.5 text-[15px] leading-[1.55] text-text-on-ink">
              <strong className="text-white">Catatan W/M:</strong> LCL biasanya ditagih memakai angka yang lebih besar antara CBM dan ton, dengan 1 CBM dianggap setara 1 ton. Contoh: 4,2 CBM dan 2,8 ton ditagih sebagai 4,2. Muatan Anda ditagih sebagai{' '}
              <strong className="text-white">{fmtBilled(r.billed)}</strong>.
            </p>
            {r.advice && <p className="rounded-lg bg-[#16303F] px-3.5 py-3 text-[15px] leading-[1.55]">{r.advice}</p>}
            <Link href={quoteHrefFromCbm(r)} className={buttonClass('white')}>
              Minta penawaran LCL {fmtCbm(r.cbm)} CBM
            </Link>
          </>
        ) : (
          <>
            <p className="font-display text-2xl font-bold">Hasilnya muncul di sini.</p>
            <p className="leading-[1.55] text-text-on-ink">Isi panjang, lebar, tinggi, dan jumlah koli. Total CBM dan berat langsung dihitung.</p>
          </>
        )}
        <p className="text-[13px] text-text-on-ink">Tidak ada harga di kalkulator. Harga dirinci di penawaran.</p>
      </aside>
    </div>
  );
}
