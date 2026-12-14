'use client';

import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { buttonClass } from '@/components/ui/Button';
import { fieldClass } from '@/components/ui/Chip';
import { cn } from '@/lib/utils';
import { buildStatusMessage, statusNumberValid, waUrl, type StatusAnswers } from '@/lib/whatsapp';

const KINDS: { id: StatusAnswers['jenis']; name: string }[] = [
  { id: 'bl', name: 'No. BL' },
  { id: 'booking', name: 'No. booking' },
];
const labelCls = 'flex min-w-0 flex-col gap-1.5 text-[13px] font-semibold tracking-[0.03em] text-text-muted';

/** Form Tanya status kiriman (PRD 8.6). Pesan dibuka di WhatsApp, situs tidak menampilkan posisi kapal. */
export function StatusForm() {
  const [s, setS] = useState<StatusAnswers>({ jenis: 'bl', nomor: '', perusahaan: '', wa: '' });
  const [touched, setTouched] = useState(false);
  const uid = useId();
  const radios = useRef<(HTMLButtonElement | null)[]>([]);
  const valid = statusNumberValid(s.nomor);
  const message = buildStatusMessage({ ...s, nomor: s.nomor || '(belum diisi)' });
  const showErr = touched && !valid;

  const onRadioKey = (e: KeyboardEvent, i: number) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    const n = (i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + KINDS.length) % KINDS.length;
    setS((x) => ({ ...x, jenis: KINDS[n].id }));
    radios.current[n]?.focus();
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <span id={`${uid}-jenis`} className="text-[13px] font-semibold tracking-[0.03em] text-text-muted">
          JENIS NOMOR
        </span>
        <div role="radiogroup" aria-labelledby={`${uid}-jenis`} className="flex flex-wrap gap-2.5">
          {KINDS.map((k, i) => {
            const on = s.jenis === k.id;
            return (
              <button
                key={k.id}
                ref={(el) => {
                  radios.current[i] = el;
                }}
                type="button"
                role="radio"
                aria-checked={on}
                tabIndex={on ? 0 : -1}
                onClick={() => setS((x) => ({ ...x, jenis: k.id }))}
                onKeyDown={(e) => onRadioKey(e, i)}
                className={cn('min-h-11 rounded-lg border-2 px-[18px] text-[15px] font-semibold', on ? 'border-ink bg-ink text-white' : 'border-line-strong bg-white text-ink')}
              >
                {k.name}
              </button>
            );
          })}
        </div>
      </div>
      <label className={labelCls} htmlFor={`${uid}-nomor`}>
        NOMOR (MINIMAL 5 HURUF ATAU ANGKA)
        <input
          id={`${uid}-nomor`}
          type="text"
          autoComplete="off"
          value={s.nomor}
          placeholder="Contoh: HLSMG240018"
          aria-invalid={showErr || undefined}
          aria-describedby={showErr ? `${uid}-nomor-err` : undefined}
          onBlur={() => setTouched(true)}
          onChange={(e) => setS((x) => ({ ...x, nomor: e.target.value }))}
          className={fieldClass(showErr, 'font-normal tracking-normal')}
        />
        {showErr && (
          <span id={`${uid}-nomor-err`} className="text-sm font-semibold tracking-normal text-error">
            Nomor terlalu pendek. Isi minimal 5 huruf atau angka.
          </span>
        )}
      </label>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-4">
        <label className={labelCls} htmlFor={`${uid}-perusahaan`}>
          NAMA PERUSAHAAN (OPSIONAL)
          <input id={`${uid}-perusahaan`} type="text" autoComplete="organization" value={s.perusahaan} onChange={(e) => setS((x) => ({ ...x, perusahaan: e.target.value }))} className={fieldClass(false, 'font-normal tracking-normal')} />
        </label>
        <label className={labelCls} htmlFor={`${uid}-wa`}>
          NOMOR WHATSAPP (OPSIONAL)
          <input id={`${uid}-wa`} type="tel" autoComplete="tel" value={s.wa} onChange={(e) => setS((x) => ({ ...x, wa: e.target.value }))} className={fieldClass(false, 'font-normal tracking-normal')} />
        </label>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-[13px] font-semibold tracking-[0.03em] text-text-muted">PRATINJAU PESAN</span>
        <pre aria-live="polite" className="rounded-lg border border-line bg-white p-4 font-sans text-[15px] leading-relaxed break-words whitespace-pre-wrap text-ink">
          {message}
        </pre>
      </div>
      {valid ? (
        <a href={waUrl(buildStatusMessage(s))} target="_blank" rel="noopener" className={buttonClass('sea', 'md', 'self-start max-sm:w-full')}>
          Kirim lewat WhatsApp
        </a>
      ) : (
        <button type="button" aria-disabled="true" onClick={() => {
          setTouched(true);
          document.getElementById(`${uid}-nomor`)?.focus();
        }} className="min-h-12 self-start rounded-lg border-2 border-line bg-line px-6 font-semibold text-text-muted max-sm:w-full">
          Kirim lewat WhatsApp
        </button>
      )}
    </div>
  );
}
