// Pemformat angka dan tanggal. Ditulis manual supaya hasil server dan browser selalu sama.

const DN = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const MN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

/** 1250 → "1.250", (6, 1) → "6,0". Format id-ID. */
export function formatNumberId(n: number, digits = 0): string {
  const fixed = Math.abs(n).toFixed(digits);
  const [int, dec] = fixed.split('.');
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (n < 0 ? '-' : '') + grouped + (dec ? ',' + dec : '');
}

/** "60", "2,5", "2.5" → angka. Kosong, tidak valid, atau <= 0 → 0. */
export function parseNum(x: string | number | null | undefined): number {
  const v = parseFloat(String(x ?? '').trim().replace(',', '.'));
  return Number.isFinite(v) && v > 0 ? v : 0;
}

export const addDays = (d: Date, n: number): Date => {
  const x = new Date(d.getTime());
  x.setDate(x.getDate() + n);
  return x;
};

/** Tanggal lokal perangkat → "2026-12-15". */
export const iso = (d: Date): string => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** "Sen, 15 Des" */
export const fmt = (d: Date): string => `${DN[d.getDay()]}, ${d.getDate()} ${MN[d.getMonth()]}`;

/** "15 sampai 18 Des" bila bulan sama, "28 Des sampai 3 Jan" bila beda bulan. */
export const rng = (a: Date, b: Date): string =>
  a.getMonth() === b.getMonth() ? `${a.getDate()} sampai ${b.getDate()} ${MN[b.getMonth()]}` : `${a.getDate()} ${MN[a.getMonth()]} sampai ${b.getDate()} ${MN[b.getMonth()]}`;

/** "2026-12-25" → "25 Des" */
export const shortDate = (isoDate: string): string => {
  const [, m, d] = isoDate.split('-').map(Number);
  return `${d} ${MN[m - 1]}`;
};

/** "2026-12-20" → "20 Desember 2026". Selain format ISO dikembalikan apa adanya. */
export function formatLongDate(isoDate: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!m) return isoDate;
  return `${Number(m[3])} ${BULAN[Number(m[2]) - 1]} ${m[1]}`;
}
