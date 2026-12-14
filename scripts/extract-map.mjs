// Sekali jalan: ambil data peta dari SVG canvas (docs/canvas/Jaringan.dc.html) ke src/content/map.ts.
// Pengganti haluan-map-geo.json (PRD 8.1). Jalankan: node scripts/extract-map.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const src = readFileSync('docs/canvas/Jaringan.dc.html', 'utf8');
const start = src.indexOf('viewBox="0 0 960 360"');
const svg = src.slice(start, src.indexOf('</svg>', start));

const landFill = (fill) => {
  const m = svg.match(new RegExp(`<path d="([^"]+)" fill="${fill}"`));
  if (!m) throw new Error(`Path daratan ${fill} tidak ditemukan`);
  return m[1];
};
const oth = landFill('#E7EDF1');
const ina = landFill('#D5DFE6');

const ports = {};
for (const m of svg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="16"[^>]*\{\{pick\.(\w+)\}\}/g)) {
  ports[m[3]] = [Number(m[1]), Number(m[2])];
}
const hub = svg.match(/<circle cx="([\d.]+)" cy="([\d.]+)" r="9" fill="#B8402B"/);
if (!hub) throw new Error('Titik hub tidak ditemukan');
ports.semarang = [Number(hub[1]), Number(hub[2])];

if (Object.keys(ports).length !== 17) throw new Error(`Jumlah titik ${Object.keys(ports).length}, seharusnya 17`);

const out = `// Dihasilkan oleh scripts/extract-map.mjs dari SVG canvas (Natural Earth lowres, disederhanakan). Jangan diedit tangan.
// PRD 8.1: viewBox 0 0 960 360, daratan Indonesia (ina), negara tetangga (oth), 17 titik (hub + 16 pelabuhan).

export const MAP_W = 960;
export const MAP_H = 360;

/** Daratan negara tetangga. */
export const MAP_OTH = '${oth}';

/** Daratan Indonesia. */
export const MAP_INA = '${ina}';

/** Koordinat [x, y] di viewBox untuk hub Semarang dan 16 pelabuhan, dikunci dengan id pelabuhan. */
export const MAP_POINTS: Record<string, [number, number]> = ${JSON.stringify(ports, null, 2)};
`;
writeFileSync('src/content/map.ts', out);
console.log(`OK: map.ts ditulis (${(out.length / 1024).toFixed(1)} KB, ${Object.keys(ports).length} titik).`);
