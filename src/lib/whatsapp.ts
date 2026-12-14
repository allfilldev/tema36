import { yesNoLabel } from '@/content/quote';
import { site } from '@/content/site';
import { formatLongDate, formatNumberId, parseNum } from './format';
import { destinationName, isFcl, originName, type QuoteAnswers } from './quote';

/** https://wa.me/<phone>?text=<encodeURIComponent(text)> */
export function waUrl(text: string, phone: string = site.contact.whatsapp): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

const num = (x: string) => (parseNum(x) ? formatNumberId(parseNum(x), Number.isInteger(parseNum(x)) ? 0 : 1) : x.trim());

function cargoText(a: QuoteAnswers): string {
  if (a.muatan === 'fcl20') return `FCL 20 ft, ${num(a.jumlah)} kontainer`;
  if (a.muatan === 'fcl40') return `FCL 40 ft atau 40 ft HC, ${num(a.jumlah)} kontainer`;
  if (a.muatan === 'lcl') return `LCL, ${num(a.cbm)} CBM`;
  return `Project cargo, ${num(a.pkUnit)} unit ${a.pkJenis.trim()}`;
}

/**
 * Pesan minta penawaran (PRD 8.4). Baris yang isinya kosong dihapus, Catatan hanya bila diisi.
 * Teks ini juga yang ditampilkan di pratinjau, jadi pratinjau selalu sama dengan isi URL.
 */
export function buildQuoteMessage(a: QuoteAnswers): string {
  const lines: [string, string][] = [
    ['Perusahaan', a.perusahaan.trim()],
    ['PIC', [a.pic.trim(), a.wa.trim()].filter(Boolean).join(', ')],
    ['Rute', `${originName(a)} ke ${destinationName(a)}`],
    ['Layanan', a.layanan],
    ['Muatan', cargoText(a)],
    ['Komoditas', a.komoditas.trim()],
  ];
  if (a.muatan === 'project') {
    lines.push(
      ['Dimensi per unit', a.pkDim.trim() ? `${a.pkDim.trim()} m${a.pkEst ? ' (estimasi)' : ''}` : ''],
      ['Berat per unit', a.pkBerat.trim() ? `${num(a.pkBerat)} ton` : ''],
      ['Alat bongkar di tujuan', yesNoLabel[a.pkAlat]],
    );
  } else {
    lines.push(['Perkiraan berat', parseNum(a.berat) ? `${num(a.berat)} kg${isFcl(a) ? ' per kontainer' : ''}` : '']);
  }
  lines.push(
    ['Perkiraan tanggal muat', a.tanggal ? formatLongDate(a.tanggal) : 'belum ditentukan'],
    ['Trucking', yesNoLabel[a.trucking]],
    ['Customs', yesNoLabel[a.customs]],
    ['Catatan', a.catatan.trim()],
  );
  const body = lines.filter(([, v]) => v !== '').map(([k, v]) => `${k}: ${v}`);
  return ['Halo Haluan, saya ingin minta penawaran.', '', ...body].join('\n');
}

export type StatusAnswers = { jenis: 'bl' | 'booking'; nomor: string; perusahaan: string; wa: string };

/** Pesan Tanya status kiriman (PRD 8.6). Bagian Perusahaan dihilangkan bila kosong. */
export function buildStatusMessage(s: StatusAnswers): string {
  const label = s.jenis === 'bl' ? 'No. BL' : 'No. booking';
  let m = `Halo Haluan, saya ingin menanyakan status kiriman. ${label}: ${s.nomor.trim()}.`;
  if (s.perusahaan.trim()) m += ` Perusahaan: ${s.perusahaan.trim()}.`;
  return m;
}

export const statusNumberValid = (nomor: string) => nomor.replace(/[^A-Za-z0-9]/g, '').length >= 5;
