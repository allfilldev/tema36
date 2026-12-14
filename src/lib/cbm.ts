import { formatNumberId, parseNum } from './format';

// Kalkulator volume (PRD 8.3, port dari AlatBantu.dc.html).

export type CargoLine = { l: string; w: string; h: string; n: string; k: string };

export const MAX_LINES = 5;
export const TEU20_CBM = 33;
export const FCL_HINT_CBM = 12;

export const emptyLine = (): CargoLine => ({ l: '', w: '', h: '', n: '', k: '' });
export const initialLines = (): CargoLine[] => [{ l: '60', w: '50', h: '40', n: '50', k: '25' }];

export type CbmResult = {
  cbm: number;
  kg: number;
  ton: number;
  /** Yang ditagih (W/M): angka yang lebih besar antara CBM dan ton. */
  billed: { value: number; unit: 'CBM' | 'ton' };
  /** Persen terhadap kontainer 20 ft (sekitar 33 CBM), maksimal 100. */
  pct: number;
  advice: string;
};

export function computeCbm(lines: CargoLine[]): CbmResult {
  let cbm = 0;
  let kg = 0;
  for (const r of lines) {
    const n = parseNum(r.n);
    cbm += ((parseNum(r.l) * parseNum(r.w) * parseNum(r.h)) / 1_000_000) * n;
    kg += parseNum(r.k) * n;
  }
  const ton = kg / 1000;
  const billed = ton > cbm ? { value: ton, unit: 'ton' as const } : { value: cbm, unit: 'CBM' as const };
  const pct = Math.min(100, Math.round((cbm / TEU20_CBM) * 100));
  let advice = '';
  if (cbm > TEU20_CBM) advice = 'Volume melewati kapasitas sekitar satu kontainer 20 ft. Bandingkan dengan FCL 20 ft atau 40 ft, atau tanya tim kami.';
  else if (cbm >= FCL_HINT_CBM) advice = 'Mulai belasan CBM, FCL 20 ft biasanya layak dibandingkan. Ini patokan umum, bukan janji.';
  return { cbm, kg, ton, billed, pct, advice };
}

export const fmtCbm = (v: number) => formatNumberId(v, 1);
export const fmtKg = (v: number) => formatNumberId(v, 0);
export const fmtBilled = (b: CbmResult['billed']) => `${formatNumberId(b.value, 1)} ${b.unit}`;

/** Tautan ke form dengan muatan LCL terisi. CBM dibulatkan satu desimal, berat dalam kg. */
export function quoteHrefFromCbm(r: CbmResult): string {
  const q = new URLSearchParams({ layanan: 'Kontainer antar pulau', muatan: 'lcl', cbm: r.cbm.toFixed(1), berat: String(Math.round(r.kg)) });
  return `/minta-penawaran?${q.toString().replace(/\+/g, '%20')}`;
}
