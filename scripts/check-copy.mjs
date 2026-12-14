// Cek aturan copy PRD 6.3 dan kriteria 12-13 di seluruh src/: tanpa em dash, tanpa tanda seru di teks,
// tanpa "murah/promo/diskon", tanpa rupiah, tanpa nama asosiasi asli, sapaan "Anda".
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const files = [];
const walk = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx?|css)$/.test(f) && !p.endsWith('content/map.ts')) files.push(p);
  }
};
walk('src');

const banned = [
  [/\bmurah\b/i, 'kata "murah"'],
  [/\bpromo\b/i, 'kata "promo"'],
  [/\bdiskon\b/i, 'kata "diskon"'],
  [/\bRp\s?\d|rupiah/i, 'angka rupiah'],
  [/\b(INSA|ALFI|ILFA)\b/, 'nama asosiasi asli'],
  [/\b(kamu|anda)\b/, 'sapaan harus "Anda"'],
];

const problems = [];
for (const f of files) {
  readFileSync(f, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      const at = `${f}:${i + 1}`;
      if (line.includes('—')) problems.push(`${at} em dash`);
      // Tanda seru di dalam teks (setelah huruf atau titik, sebelum spasi, kutip, atau tag), bukan operator kode.
      if (/[A-Za-z.]!(\s|['"`<]|$)/.test(line.replace(/!=|!\(|!\w|!!/g, ''))) problems.push(`${at} tanda seru`);
      for (const [re, msg] of banned) if (re.test(line)) problems.push(`${at} ${msg}`);
    });
}

const all = files.map((f) => readFileSync(f, 'utf8')).join('\n');
for (const must of ['Perkiraan, dapat berubah. Konfirmasi ke tim kami.', 'Nama klien, angka, jadwal, dan legalitas di situs ini adalah contoh.', 'Harga dirinci di penawaran.']) {
  if (!all.includes(must)) problems.push(`Kalimat wajib hilang: ${must}`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`OK: ${files.length} file lolos cek copy.`);
