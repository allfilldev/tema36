'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { buttonClass } from '@/components/ui/Button';
import { choiceClass, fieldClass } from '@/components/ui/Chip';
import { findPort, ports, regions } from '@/content/ports';
import {
  cargoTypes,
  CUSTOMS_HINT,
  INTERNATIONAL_NOTE,
  PROJECT_DONE_NOTE,
  REVIEW_NOTE,
  stepNames,
  yesNo,
  type CargoType,
  type YesNo,
} from '@/content/quote';
import { services } from '@/content/services';
import { iso } from '@/lib/format';
import { answersFromQuery, cargoWarning, destinationName, isFcl, stepErrors, type QuoteAnswers } from '@/lib/quote';
import { useToday } from '@/lib/useToday';
import { cn } from '@/lib/utils';
import { buildQuoteMessage, waUrl } from '@/lib/whatsapp';

type Step = 1 | 2 | 3 | 4;
type Set = <K extends keyof QuoteAnswers>(k: K, v: QuoteAnswers[K]) => void;

const ERR: Partial<Record<keyof QuoteAnswers, string>> = {
  wa: 'Isi nomor WhatsApp, minimal 9 digit.',
  layanan: 'Pilih salah satu jenis layanan.',
  tujuan: 'Pilih pelabuhan tujuan.',
};
const errText = (k: string) => ERR[k as keyof QuoteAnswers] ?? 'Wajib diisi.';

const note = 'rounded-lg border border-line bg-surface px-3.5 py-3 text-[15px] leading-[1.55] text-ink';
const labelCls = 'flex min-w-0 flex-col gap-1.5 text-[13px] font-semibold tracking-[0.03em] text-text-muted';
const grid = 'grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4';

/**
 * Form Minta penawaran (PRD 8.4): empat langkah lalu layar setelah kirim. State hanya di komponen,
 * tidak ada data yang dikirim ke server. Pratinjau memakai teks yang sama dengan isi URL WhatsApp.
 */
export function QuoteForm() {
  const params = useSearchParams();
  const [a, setA] = useState<QuoteAnswers>(() => answersFromQuery(params));
  const [step, setStep] = useState<Step>(1);
  const [sent, setSent] = useState(false);
  const [showErr, setShowErr] = useState(false);
  const today = useToday();
  const uid = useId();
  const headRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const set: Set = (k, v) => setA((prev) => ({ ...prev, [k]: v }));
  const errors = step <= 3 ? stepErrors(a, step as 1 | 2 | 3) : [];
  const err = (k: keyof QuoteAnswers) => (showErr && errors.includes(k) ? errText(k) : undefined);
  const id = (k: string) => `${uid}-${k}`;
  const message = buildQuoteMessage(a);
  const port = findPort(a.tujuan);

  // Pindah langkah: fokus ke judul langkah supaya pembaca layar ikut.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headRef.current?.focus();
  }, [step, sent]);

  const next = () => {
    if (errors.length) {
      setShowErr(true);
      requestAnimationFrame(() => document.getElementById(id(errors[0]))?.focus());
      return;
    }
    setShowErr(false);
    setStep((s) => (s + 1) as Step);
  };
  const back = () => {
    setShowErr(false);
    setStep((s) => (s - 1) as Step);
  };
  const edit = () => {
    setSent(false);
    setShowErr(false);
    setStep(1);
  };

  const current = sent ? 5 : step;
  const title = sent ? 'Pesan sudah terbuka di WhatsApp.' : `Langkah ${step} dari 4: ${stepNames[step - 1]}`;

  return (
    <div className="flex min-w-0 flex-col gap-7 rounded-[14px] border border-line p-[clamp(20px,3vw,40px)]">
      <ol aria-label="Langkah" className="flex flex-wrap gap-x-6 gap-y-2">
        {stepNames.map((n, i) => {
          const act = current === i + 1;
          const done = current > i + 1;
          return (
            <li key={n} aria-current={act ? 'step' : undefined} className="flex min-h-11 items-center gap-2.5">
              <span
                className={cn(
                  'inline-flex size-7 items-center justify-center rounded-full text-[13px] font-bold',
                  act || done ? 'bg-sea text-white' : 'border-2 border-line-strong bg-white text-text',
                )}
              >
                {done ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                ) : (
                  i + 1
                )}
                {done && <span className="sr-only">selesai</span>}
              </span>
              <span className={cn('text-[15px]', act ? 'font-bold text-ink' : 'font-medium text-text-muted')}>{n}</span>
            </li>
          );
        })}
      </ol>

      <h2 ref={headRef} tabIndex={-1} className={cn(sent ? 'font-display text-[28px] font-bold text-ink' : 'sr-only')}>
        {title}
      </h2>

      {!sent && step === 1 && (
        <div className="flex flex-col gap-[22px]">
          <div className={grid}>
            <label className={labelCls} htmlFor={id('asal')}>
              PELABUHAN ASAL
              <select id={id('asal')} value={a.asal} onChange={(e) => set('asal', e.target.value as QuoteAnswers['asal'])} className={fieldClass()}>
                <option value="semarang">Semarang (Tanjung Emas)</option>
                <option value="lain">Pelabuhan lain</option>
              </select>
            </label>
            <label className={labelCls} htmlFor={id('tujuan')}>
              PELABUHAN TUJUAN
              <select id={id('tujuan')} value={a.tujuan} onChange={(e) => set('tujuan', e.target.value)} className={fieldClass(!!err('tujuan'))}>
                {regions.map((r) => (
                  <optgroup key={r.id} label={r.name}>
                    {ports
                      .filter((p) => p.region === r.id)
                      .map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                  </optgroup>
                ))}
                <optgroup label="Lainnya">
                  <option value="luar">Luar negeri</option>
                  <option value="lain">Pelabuhan lain</option>
                </optgroup>
              </select>
            </label>
          </div>
          {a.asal === 'lain' && <TextField label="PELABUHAN ASAL (TEKS BEBAS)" k="asalTeks" a={a} set={set} id={id} err={err} placeholder="Contoh: Surabaya" />}
          {a.tujuan === 'luar' && (
            <>
              <div className={grid}>
                <TextField label="NEGARA TUJUAN" k="negara" a={a} set={set} id={id} err={err} placeholder="Contoh: Singapura" />
                <TextField label="PELABUHAN TUJUAN" k="pelLuar" a={a} set={set} id={id} err={err} placeholder="Contoh: Singapore" />
              </div>
              <p className={note}>{INTERNATIONAL_NOTE}</p>
            </>
          )}
          {a.tujuan === 'lain' && <TextField label="PELABUHAN TUJUAN (TEKS BEBAS)" k="tujTeks" a={a} set={set} id={id} err={err} placeholder="Contoh: Gorontalo" />}
          {port && port.route !== 'Langsung' && (
            <p className={note}>
              Rute ke {port.name}: {port.route.toLowerCase()}. Perkiraan transit {port.transit} hari.
            </p>
          )}
          <ChoiceGroup
            label="JENIS LAYANAN"
            id={id('layanan')}
            error={err('layanan')}
            min={230}
            options={services.map((s) => ({ id: s.name, name: s.name }))}
            value={a.layanan}
            onChange={(v) => set('layanan', v)}
          />
        </div>
      )}

      {!sent && step === 2 && (
        <div className="flex flex-col gap-[22px]">
          <ChoiceGroup label="JENIS MUATAN" id={id('muatan')} min={200} options={cargoTypes} value={a.muatan} onChange={(v) => set('muatan', v as CargoType)} />
          {isFcl(a) && <TextField label="JUMLAH KONTAINER" k="jumlah" a={a} set={set} id={id} err={err} placeholder="2" numeric />}
          {a.muatan === 'lcl' && <TextField label="VOLUME (CBM)" k="cbm" a={a} set={set} id={id} err={err} placeholder="6" decimal />}
          {a.muatan === 'project' && (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-4">
                <TextField label="JENIS KARGO" k="pkJenis" a={a} set={set} id={id} err={err} placeholder="Contoh: ekskavator" />
                <TextField label="JUMLAH UNIT" k="pkUnit" a={a} set={set} id={id} err={err} placeholder="1" numeric />
                <TextField label="DIMENSI PER UNIT (P x L x T, M)" k="pkDim" a={a} set={set} id={id} err={err} placeholder="Contoh: 9 x 3 x 3" />
                <TextField label="BERAT PER UNIT (TON)" k="pkBerat" a={a} set={set} id={id} err={err} placeholder="30" decimal />
              </div>
              <YesNoSelect label="PERLU ALAT BONGKAR DI TUJUAN?" id={id('pkAlat')} value={a.pkAlat} onChange={(v) => set('pkAlat', v)} />
              <label className="flex min-h-11 items-center gap-2.5 text-[15px] text-ink">
                <input type="checkbox" checked={a.pkEst} onChange={(e) => set('pkEst', e.target.checked)} className="size-[22px] accent-sea" />
                Dimensi belum final, ini estimasi
              </label>
            </div>
          )}
          <div className={grid}>
            <TextField label="KOMODITAS" k="komoditas" a={a} set={set} id={id} err={err} placeholder="Contoh: bahan bangunan" />
            {a.muatan !== 'project' && (
              <TextField
                label={isFcl(a) ? 'PERKIRAAN BERAT PER KONTAINER (KG)' : 'PERKIRAAN BERAT TOTAL (KG)'}
                k="berat"
                a={a}
                set={set}
                id={id}
                err={(k) => (cargoWarning(a)?.block ? undefined : err(k))}
                placeholder="22000"
                numeric
                describedBy={cargoWarning(a) ? id('warn') : undefined}
                invalid={!!cargoWarning(a)?.block}
              />
            )}
            <label className={labelCls} htmlFor={id('tanggal')}>
              PERKIRAAN TANGGAL MUAT
              <input id={id('tanggal')} type="date" value={a.tanggal} min={today ? iso(today) : undefined} onChange={(e) => set('tanggal', e.target.value)} className={fieldClass(false, 'font-normal tracking-normal')} />
            </label>
          </div>
          {cargoWarning(a) && (
            <p id={id('warn')} role={cargoWarning(a)?.block ? 'alert' : undefined} className={cn(note, cargoWarning(a)?.block && 'border-error')}>
              {cargoWarning(a)?.block && <strong className="text-error">Berat melebihi batas. </strong>}
              {cargoWarning(a)?.message}
            </p>
          )}
        </div>
      )}

      {!sent && step === 3 && (
        <div className="flex flex-col gap-[22px]">
          <div className={grid}>
            <YesNoSelect label="PERLU TRUCKING?" id={id('trucking')} value={a.trucking} onChange={(v) => set('trucking', v)} />
            <YesNoSelect label="PERLU CUSTOMS CLEARANCE?" id={id('customs')} value={a.customs} onChange={(v) => set('customs', v)} />
          </div>
          {a.customs === 'ya' && <p className={note}>{CUSTOMS_HINT}</p>}
          <div className={grid}>
            <TextField label="NAMA PERUSAHAAN" k="perusahaan" a={a} set={set} id={id} err={err} placeholder="PT Contoh Distributor" autoComplete="organization" />
            <TextField label="NAMA PIC" k="pic" a={a} set={set} id={id} err={err} placeholder="Dimas" autoComplete="name" />
            <TextField label="NOMOR WHATSAPP" k="wa" a={a} set={set} id={id} err={err} placeholder="08xx-xxxx-xxxx" type="tel" autoComplete="tel" />
          </div>
          <label className={labelCls} htmlFor={id('catatan')}>
            CATATAN (OPSIONAL)
            <textarea id={id('catatan')} rows={3} value={a.catatan} onChange={(e) => set('catatan', e.target.value)} className={fieldClass(false, 'py-3 font-normal tracking-normal')} />
          </label>
        </div>
      )}

      {!sent && step === 4 && (
        <div className="flex flex-col gap-5">
          <p className="text-[13px] font-semibold tracking-[0.04em] text-text-muted">PRATINJAU PESAN WHATSAPP</p>
          <pre className="rounded-[10px] border border-line bg-surface p-5 font-sans text-[15px] leading-relaxed break-words whitespace-pre-wrap text-ink">{message}</pre>
          <p className={note}>{REVIEW_NOTE}</p>
          <div className="flex flex-wrap gap-3 max-sm:flex-col">
            <a href={waUrl(message)} target="_blank" rel="noopener" onClick={() => setSent(true)} className={buttonClass('sea')}>
              Kirim lewat WhatsApp
            </a>
            <button type="button" onClick={edit} className={buttonClass('line')}>
              Ubah data
            </button>
          </div>
        </div>
      )}

      {sent && (
        <div className="-mt-3 flex flex-col items-start gap-4">
          <p className="text-[17px] leading-relaxed text-text">Selanjutnya tim kami membalas dengan penawaran. Situs ini tidak menyimpan status pesanan.</p>
          {a.muatan === 'project' && <p className="text-[17px] leading-relaxed text-text">{PROJECT_DONE_NOTE}</p>}
          <div className="flex flex-wrap gap-3 max-sm:w-full max-sm:flex-col">
            <Link href={port ? `/jadwal?tujuan=${port.id}` : '/jadwal'} className={buttonClass('line')}>
              Lihat jadwal {port ? port.name : destinationName(a) || 'keberangkatan'}
            </Link>
            <button type="button" onClick={edit} className={buttonClass('line')}>
              Ubah data
            </button>
          </div>
        </div>
      )}

      {!sent && step <= 3 && (
        <div className="flex flex-wrap justify-between gap-3 border-t border-line pt-6">
          {step > 1 ? (
            <button type="button" onClick={back} className={buttonClass('line')}>
              Kembali
            </button>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={next}
            aria-disabled={errors.length > 0}
            className={cn(
              'ml-auto min-h-12 rounded-lg border-2 px-7 font-semibold',
              errors.length > 0 ? 'cursor-not-allowed border-line bg-line text-text-muted' : 'border-sea bg-sea text-white hover:bg-sea-hover',
            )}
          >
            {step === 3 ? 'Tinjau pesan' : 'Lanjut'}
          </button>
          {showErr && errors.length > 0 && (
            <p role="alert" className="w-full text-right text-[15px] font-semibold text-error">
              Masih ada {errors.length} isian yang perlu dilengkapi. Cek yang ditandai.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <span id={id} className="flex items-center gap-1.5 text-sm font-semibold tracking-normal text-error">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v6M12 16.5v.5" />
      </svg>
      {children}
    </span>
  );
}

function TextField({
  label,
  k,
  a,
  set,
  id,
  err,
  placeholder,
  numeric,
  decimal,
  type = 'text',
  autoComplete,
  describedBy,
  invalid,
}: {
  label: string;
  k: keyof QuoteAnswers;
  a: QuoteAnswers;
  set: Set;
  id: (k: string) => string;
  err: (k: keyof QuoteAnswers) => string | undefined;
  placeholder?: string;
  numeric?: boolean;
  decimal?: boolean;
  type?: 'text' | 'tel';
  autoComplete?: string;
  describedBy?: string;
  invalid?: boolean;
}) {
  const e = err(k);
  const errId = `${id(k)}-err`;
  return (
    <label className={labelCls} htmlFor={id(k)}>
      {label}
      <input
        id={id(k)}
        type={type}
        inputMode={numeric ? 'numeric' : decimal ? 'decimal' : undefined}
        autoComplete={autoComplete ?? 'off'}
        value={String(a[k])}
        placeholder={placeholder}
        aria-invalid={!!e || invalid || undefined}
        aria-describedby={[e ? errId : '', describedBy ?? ''].filter(Boolean).join(' ') || undefined}
        onChange={(ev) => set(k, ev.target.value as never)}
        className={fieldClass(!!e || invalid, 'font-normal tracking-normal')}
      />
      <FieldError id={errId}>{e}</FieldError>
    </label>
  );
}

function YesNoSelect({ label, id, value, onChange }: { label: string; id: string; value: YesNo; onChange: (v: YesNo) => void }) {
  return (
    <label className={labelCls} htmlFor={id}>
      {label}
      <select id={id} value={value} onChange={(e) => onChange(e.target.value as YesNo)} className={fieldClass(false, 'font-normal tracking-normal')}>
        {yesNo.map((o) => (
          <option key={o.id} value={o.id}>
            {o.name}
          </option>
        ))}
      </select>
    </label>
  );
}

function ChoiceGroup({
  label,
  id,
  options,
  value,
  onChange,
  min,
  error,
}: {
  label: string;
  id: string;
  options: { id: string; name: string }[];
  value: string;
  onChange: (v: string) => void;
  min: number;
  error?: string;
}): ReactNode {
  return (
    <fieldset className="flex flex-col gap-2.5" aria-describedby={error ? `${id}-err` : undefined}>
      <legend className="mb-2.5 text-[13px] font-semibold tracking-[0.03em] text-text-muted">{label}</legend>
      <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(${min}px, 100%), 1fr))` }}>
        {options.map((o, i) => {
          const on = value === o.id;
          return (
            <button key={o.id} id={i === 0 ? id : undefined} type="button" aria-pressed={on} onClick={() => onChange(o.id)} className={choiceClass(on)}>
              <span className="text-left leading-[1.35] font-semibold">{o.name}</span>
              <span aria-hidden="true" className={cn('text-xs font-semibold text-sea', on ? 'opacity-100' : 'opacity-0')}>
                Dipilih
              </span>
            </button>
          );
        })}
      </div>
      <FieldError id={`${id}-err`}>{error}</FieldError>
    </fieldset>
  );
}
