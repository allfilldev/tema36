import { findPort } from '@/content/ports';
import { LCL_MAX_CBM, LCL_OVER_MESSAGE, PROJECT_MESSAGE, weightLimits, type CargoType, type YesNo } from '@/content/quote';
import { services } from '@/content/services';
import { parseNum } from './format';

// State dan aturan form Minta penawaran (PRD 8.4, port dari MintaPenawaran.dc.html).

export type QuoteAnswers = {
  asal: 'semarang' | 'lain';
  asalTeks: string;
  /** id pelabuhan, 'luar' (luar negeri), atau 'lain' (teks bebas). */
  tujuan: string;
  negara: string;
  pelLuar: string;
  tujTeks: string;
  layanan: string;
  muatan: CargoType;
  jumlah: string;
  cbm: string;
  komoditas: string;
  berat: string;
  tanggal: string;
  pkJenis: string;
  pkUnit: string;
  pkDim: string;
  pkBerat: string;
  pkAlat: YesNo;
  pkEst: boolean;
  trucking: YesNo;
  customs: YesNo;
  perusahaan: string;
  pic: string;
  wa: string;
  catatan: string;
};

export const defaultAnswers = (): QuoteAnswers => ({
  asal: 'semarang',
  asalTeks: '',
  tujuan: 'makassar',
  negara: '',
  pelLuar: '',
  tujTeks: '',
  layanan: '',
  muatan: 'fcl40',
  jumlah: '2',
  cbm: '',
  komoditas: '',
  berat: '',
  tanggal: '',
  pkJenis: '',
  pkUnit: '1',
  pkDim: '',
  pkBerat: '',
  pkAlat: 'belum',
  pkEst: false,
  trucking: 'belum',
  customs: 'belum',
  perusahaan: '',
  pic: '',
  wa: '',
  catatan: '',
});

const CARGO: CargoType[] = ['fcl20', 'fcl40', 'lcl', 'project'];

/** Nilai awal dari query (dibaca sekali saat dibuka): tujuan, layanan, muatan, cbm, berat. */
export function answersFromQuery(q: { get(name: string): string | null }): QuoteAnswers {
  const a = defaultAnswers();
  const tujuan = q.get('tujuan');
  if (tujuan && findPort(tujuan)) a.tujuan = tujuan;
  const layanan = q.get('layanan');
  if (layanan && services.some((s) => s.name === layanan)) a.layanan = layanan;
  const muatan = q.get('muatan') as CargoType | null;
  if (muatan && CARGO.includes(muatan)) a.muatan = muatan;
  const cbm = q.get('cbm');
  if (cbm && parseNum(cbm)) a.cbm = cbm.replace('.', ',');
  const berat = q.get('berat');
  if (berat && parseNum(berat)) a.berat = String(Math.round(parseNum(berat)));
  return a;
}

export const isFcl = (a: QuoteAnswers) => a.muatan === 'fcl20' || a.muatan === 'fcl40';

export const originName = (a: QuoteAnswers) => (a.asal === 'semarang' ? 'Semarang (Tanjung Emas)' : a.asalTeks.trim());

export function destinationName(a: QuoteAnswers): string {
  const p = findPort(a.tujuan);
  if (p) return p.name;
  if (a.tujuan === 'luar') return [a.pelLuar.trim(), a.negara.trim()].filter(Boolean).join(', ');
  if (a.tujuan === 'lain') return a.tujTeks.trim();
  return '';
}

/** Catatan di bawah isian berat atau volume. `block` menahan tombol lanjut. */
export function cargoWarning(a: QuoteAnswers): { message: string; block: boolean } | null {
  if (isFcl(a)) {
    const lim = weightLimits[a.muatan as 'fcl20' | 'fcl40'];
    if (parseNum(a.berat) > lim.kg) return { message: lim.message, block: true };
    return null;
  }
  if (a.muatan === 'lcl') return parseNum(a.cbm) > LCL_MAX_CBM ? { message: LCL_OVER_MESSAGE, block: false } : null;
  return { message: PROJECT_MESSAGE, block: false };
}

export const waDigits = (wa: string) => wa.replace(/\D/g, '').length;

/** Daftar isian wajib yang belum lengkap pada satu langkah (id field). Kosong berarti boleh lanjut. */
export function stepErrors(a: QuoteAnswers, step: 1 | 2 | 3): string[] {
  const e: string[] = [];
  if (step === 1) {
    if (a.asal === 'lain' && !a.asalTeks.trim()) e.push('asalTeks');
    if (a.tujuan === 'luar') {
      if (!a.negara.trim()) e.push('negara');
      if (!a.pelLuar.trim()) e.push('pelLuar');
    } else if (a.tujuan === 'lain') {
      if (!a.tujTeks.trim()) e.push('tujTeks');
    } else if (!findPort(a.tujuan)) e.push('tujuan');
    if (!a.layanan) e.push('layanan');
  }
  if (step === 2) {
    if (isFcl(a) && !parseNum(a.jumlah)) e.push('jumlah');
    if (a.muatan === 'lcl' && !parseNum(a.cbm)) e.push('cbm');
    if (a.muatan === 'project') {
      if (!a.pkJenis.trim()) e.push('pkJenis');
      if (!parseNum(a.pkUnit)) e.push('pkUnit');
      if (!a.pkDim.trim()) e.push('pkDim');
      if (!parseNum(a.pkBerat)) e.push('pkBerat');
    }
    if (!a.komoditas.trim()) e.push('komoditas');
    if (a.muatan !== 'project' && !parseNum(a.berat)) e.push('berat');
    if (cargoWarning(a)?.block) e.push('berat');
  }
  if (step === 3) {
    if (!a.perusahaan.trim()) e.push('perusahaan');
    if (!a.pic.trim()) e.push('pic');
    if (waDigits(a.wa) < 9) e.push('wa');
  }
  return e;
}
