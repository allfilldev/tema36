import assert from 'node:assert/strict';
import { test } from 'node:test';
import { MAP_POINTS } from '../src/content/map';
import { findPort, ports } from '../src/content/ports';
import { scheduleConfig } from '../src/content/schedule';
import { computeCbm, fmtBilled, fmtCbm, fmtKg, initialLines, quoteHrefFromCbm } from '../src/lib/cbm';
import { fmt, formatNumberId, iso, rng } from '../src/lib/format';
import { routePath } from '../src/lib/map';
import { answersFromQuery, cargoWarning, defaultAnswers, stepErrors, type QuoteAnswers } from '../src/lib/quote';
import { departures, nearestRows, nextDepartureLabel, scheduleRows } from '../src/lib/schedule';
import { buildQuoteMessage, buildStatusMessage, waUrl } from '../src/lib/whatsapp';

const port = (id: string) => {
  const p = findPort(id);
  assert.ok(p, id);
  return p;
};
const day = (y: number, m: number, d: number) => new Date(y, m - 1, d);

test('format', () => {
  assert.equal(formatNumberId(1250), '1.250');
  assert.equal(formatNumberId(6, 1), '6,0');
  assert.equal(fmt(day(2026, 12, 14)), 'Sen, 14 Des');
  assert.equal(rng(day(2026, 12, 15), day(2026, 12, 18)), '15 sampai 18 Des');
  assert.equal(rng(day(2026, 12, 28), day(2027, 1, 3)), '28 Des sampai 3 Jan');
});

test('kriteria 6: jadwal mingguan, dua mingguan, dan noSailing', () => {
  const today = day(2026, 12, 14); // Senin, sama dengan epoch
  // Makassar Senin dan Kamis, 4 pekan: 14, 17, 21, 24, 28 Des, 31 Des dilewati (noSailing), 4, 7 Jan
  const mks = departures(port('makassar'), 4, scheduleConfig, today).map(iso);
  assert.deepEqual(mks, ['2026-12-14', '2026-12-17', '2026-12-21', '2026-12-24', '2026-12-28', '2027-01-04', '2027-01-07']);
  // Kendari Jumat: 25 Des dan 1 Jan dilewati
  const kdi = departures(port('kendari'), 4, scheduleConfig, today).map(iso);
  assert.deepEqual(kdi, ['2026-12-18', '2027-01-08']);
  // Bitung Kamis dua mingguan: pekan genap dari epoch saja. Pekan 2 (31 Des) kena noSailing, 7 Jan pekan ganjil.
  const bit = departures(port('bitung'), 6, scheduleConfig, today).map(iso);
  assert.deepEqual(bit, ['2026-12-17', '2027-01-14']);
  // Ambon Senin dua mingguan
  assert.deepEqual(departures(port('ambon'), 4, scheduleConfig, today).map(iso), ['2026-12-14', '2026-12-28']);
  // Hari ini dihitung, tutup booking N hari sebelum, perkiraan tiba rentang
  const rows = scheduleRows([port('makassar')], 4, scheduleConfig, today);
  assert.equal(rows[0].dep, 'Sen, 14 Des');
  assert.equal(rows[0].close, 'Jum, 11 Des');
  assert.equal(rows[0].arr, '18 sampai 20 Des');
  // Tidak ada tanggal noSailing di seluruh jadwal
  const all = scheduleRows(ports, 4, scheduleConfig, today);
  for (const r of all) assert.ok(!scheduleConfig.noSailing.some((d) => r.key.endsWith(d)), r.key);
  // Urut menurut waktu
  for (let i = 1; i < all.length; i++) assert.ok(all[i].t >= all[i - 1].t);
  // Beranda: 5 baris terdekat
  const near = nearestRows(ports, scheduleConfig, 5, today);
  assert.equal(near.length, 5);
  assert.equal(near[0].dep, 'Sen, 14 Des');
  // Pencari rute
  assert.equal(nextDepartureLabel(port('makassar'), scheduleConfig, day(2026, 12, 15)), 'Kam, 17 Des');
});

test('kriteria 7: kalkulator CBM', () => {
  const r = computeCbm(initialLines());
  assert.equal(fmtCbm(r.cbm), '6,0');
  assert.equal(fmtKg(r.kg), '1.250');
  assert.equal(fmtBilled(r.billed), '6,0 CBM');
  assert.equal(r.pct, 18);
  assert.equal(r.advice, '');
  assert.equal(quoteHrefFromCbm(r), '/minta-penawaran?layanan=Kontainer%20antar%20pulau&muatan=lcl&cbm=6.0&berat=1250');
  // Koma desimal, nilai tidak valid dihitung 0
  assert.equal(fmtCbm(computeCbm([{ l: '100', w: '100', h: '100', n: '12', k: '' }]).cbm), '12,0');
  assert.match(computeCbm([{ l: '100', w: '100', h: '100', n: '12', k: '' }]).advice, /^Mulai belasan CBM/);
  assert.match(computeCbm([{ l: '100', w: '100', h: '100', n: '34', k: 'x' }]).advice, /^Volume melewati/);
  assert.equal(computeCbm([{ l: '100', w: '100', h: '100', n: '34', k: '' }]).pct, 100);
  // Berat lebih besar dari volume: ditagih dalam ton
  assert.equal(fmtBilled(computeCbm([{ l: '50', w: '50', h: '50', n: '10', k: '300' }]).billed), '3,0 ton');
  assert.equal(computeCbm([{ l: '2,5', w: '', h: '10', n: '3', k: '' }]).cbm, 0);
});

const flowA = (): QuoteAnswers => ({
  ...defaultAnswers(),
  tujuan: 'makassar',
  layanan: 'Kontainer antar pulau',
  muatan: 'fcl40',
  jumlah: '2',
  komoditas: 'Bahan bangunan',
  berat: '22000',
  perusahaan: 'PT Bangun Nusantara Contoh',
  pic: 'Dimas',
  wa: '0812-3456-7890',
});

const decoded = (msg: string) => decodeURIComponent(waUrl(msg).split('?text=')[1]);

test('kriteria 8 alur A: Dimas, 2 kontainer 40 ft HC ke Makassar', () => {
  const a = flowA();
  for (const s of [1, 2, 3] as const) assert.deepEqual(stepErrors(a, s), [], `langkah ${s}`);
  const msg = buildQuoteMessage(a);
  assert.equal(
    msg,
    [
      'Halo Haluan, saya ingin minta penawaran.',
      '',
      'Perusahaan: PT Bangun Nusantara Contoh',
      'PIC: Dimas, 0812-3456-7890',
      'Rute: Semarang (Tanjung Emas) ke Makassar',
      'Layanan: Kontainer antar pulau',
      'Muatan: FCL 40 ft atau 40 ft HC, 2 kontainer',
      'Komoditas: Bahan bangunan',
      'Perkiraan berat: 22.000 kg per kontainer',
      'Perkiraan tanggal muat: belum ditentukan',
      'Trucking: Belum tahu',
      'Customs: Belum tahu',
    ].join('\n'),
  );
  assert.equal(decoded(msg), msg);
  // Berat di atas batas menahan lanjut, angka tidak diubah
  const heavy = { ...a, berat: '27000' };
  assert.equal(cargoWarning(heavy)?.block, true);
  assert.ok(stepErrors(heavy, 2).includes('berat'));
  assert.equal(heavy.berat, '27000');
  assert.equal(cargoWarning({ ...a, muatan: 'fcl20', berat: '28300' })?.block, true);
  assert.equal(cargoWarning({ ...a, muatan: 'fcl20', berat: '28200' }), null);
});

test('kriteria 8 alur B: Ratna, 6 CBM LCL ekspor dari kalkulator', () => {
  const q = new URLSearchParams('layanan=Kontainer%20antar%20pulau&muatan=lcl&cbm=6.0&berat=1250');
  const fromCalc = answersFromQuery(q);
  assert.equal(fromCalc.muatan, 'lcl');
  assert.equal(fromCalc.cbm, '6,0');
  assert.equal(fromCalc.berat, '1250');
  const a: QuoteAnswers = {
    ...fromCalc,
    tujuan: 'luar',
    negara: 'Singapura',
    pelLuar: 'Singapore',
    layanan: 'Freight forwarding ekspor-impor',
    komoditas: 'Kerajinan rotan',
    tanggal: '2027-01-12',
    customs: 'ya',
    perusahaan: 'CV Rotan Lestari Contoh',
    pic: 'Ratna',
    wa: '081234567891',
    catatan: 'Ekspor pertama.',
  };
  for (const s of [1, 2, 3] as const) assert.deepEqual(stepErrors(a, s), [], `langkah ${s}`);
  const msg = buildQuoteMessage(a);
  assert.match(msg, /\nRute: Semarang \(Tanjung Emas\) ke Singapore, Singapura\n/);
  assert.match(msg, /\nMuatan: LCL, 6 CBM\n/);
  assert.match(msg, /\nPerkiraan berat: 1\.250 kg\n/);
  assert.match(msg, /\nPerkiraan tanggal muat: 12 Januari 2027\n/);
  assert.match(msg, /\nCustoms: Ya\nCatatan: Ekspor pertama\.$/);
  assert.equal(decoded(msg), msg);
  assert.equal(cargoWarning({ ...a, cbm: '34' })?.block, false);
});

test('kriteria 8 alur C: Anton, project cargo ke Sorong', () => {
  const a: QuoteAnswers = {
    ...answersFromQuery(new URLSearchParams('tujuan=sorong&dari=pencari')),
    layanan: 'Project cargo',
    muatan: 'project',
    pkJenis: 'ekskavator',
    pkUnit: '2',
    pkDim: '9 x 3 x 3',
    pkBerat: '30',
    pkAlat: 'ya',
    pkEst: true,
    komoditas: 'Alat berat',
    perusahaan: 'PT Energi Karya Contoh',
    pic: 'Anton',
    wa: '0813 1111 2222',
  };
  assert.equal(a.tujuan, 'sorong');
  for (const s of [1, 2, 3] as const) assert.deepEqual(stepErrors(a, s), [], `langkah ${s}`);
  const msg = buildQuoteMessage(a);
  assert.match(msg, /\nMuatan: Project cargo, 2 unit ekskavator\n/);
  assert.match(msg, /\nDimensi per unit: 9 x 3 x 3 m \(estimasi\)\nBerat per unit: 30 ton\nAlat bongkar di tujuan: Ya\n/);
  assert.doesNotMatch(msg, /Perkiraan berat/);
  assert.equal(decoded(msg), msg);
});

test('validasi langkah', () => {
  const a = defaultAnswers();
  assert.deepEqual(stepErrors(a, 1), ['layanan']);
  assert.deepEqual(stepErrors({ ...a, layanan: 'Project cargo', asal: 'lain', tujuan: 'lain' }, 1), ['asalTeks', 'tujTeks']);
  assert.ok(stepErrors({ ...a, wa: '0812 345' }, 3).includes('wa'));
});

test('pesan status kiriman', () => {
  assert.equal(
    buildStatusMessage({ jenis: 'bl', nomor: 'HLSMG240018', perusahaan: 'PT Contoh', wa: '' }),
    'Halo Haluan, saya ingin menanyakan status kiriman. No. BL: HLSMG240018. Perusahaan: PT Contoh.',
  );
  assert.equal(buildStatusMessage({ jenis: 'booking', nomor: 'BK12345', perusahaan: ' ', wa: '' }), 'Halo Haluan, saya ingin menanyakan status kiriman. No. booking: BK12345.');
});

test('routePath sama dengan kurva di canvas', () => {
  const hub = MAP_POINTS.semarang;
  assert.equal(routePath(hub, MAP_POINTS.makassar), 'M328.4,263.0Q411.0,208.8 508.2,226.6');
  assert.equal(routePath(hub, MAP_POINTS.belawan), 'M328.4,263.0Q254.1,108.8 94.0,48.4');
  assert.equal(routePath(hub, MAP_POINTS.jayapura), 'M328.4,263.0Q613.6,97.6 934.2,174.6');
  for (const p of ports) assert.ok(MAP_POINTS[p.id], p.id);
});
