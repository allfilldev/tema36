import { regionName } from '@/content/ports';
import { addDays, fmt, iso, rng } from './format';
import type { Port, ScheduleConfig, ScheduleRow } from './types';

const WEEK_MS = 604_800_000;

/**
 * Keberangkatan pelabuhan `p` dalam `weeks` pekan sejak hari ini (PRD 8.2, port dari `deps` canvas).
 * Pelabuhan dua mingguan hanya berangkat pada pekan genap terhadap `epoch`. Tanggal di `noSailing` dilewati.
 */
export function departures(p: Port, weeks: number, cfg: ScheduleConfig, today: Date = new Date()): Date[] {
  const t0 = new Date(today);
  t0.setHours(0, 0, 0, 0);
  const out: Date[] = [];
  for (let i = 0; i < weeks * 7; i++) {
    const d = addDays(t0, i);
    if (!p.departDow.includes(d.getDay())) continue;
    if (p.biweekly) {
      const wk = Math.floor((d.getTime() - cfg.epoch.getTime()) / WEEK_MS);
      if (((wk % 2) + 2) % 2 !== 0) continue;
    }
    if (cfg.noSailing.includes(iso(d))) continue;
    out.push(d);
  }
  return out;
}

export function rowOf(p: Port, d: Date): ScheduleRow {
  return {
    key: p.code + iso(d),
    t: d.getTime(),
    code: p.code,
    port: p.name,
    region: regionName(p.region),
    dep: fmt(d),
    close: fmt(addDays(d, -p.closeDaysBefore)),
    arr: rng(addDays(d, p.transitDays[0]), addDays(d, p.transitDays[1])),
    pid: p.id,
  };
}

/** Pencari rute dan panel pelabuhan: keberangkatan terdekat dalam 8 pekan, atau "Belum terjadwal". */
export function nextDepartureLabel(p: Port, cfg: ScheduleConfig, today: Date = new Date()): string {
  const d = departures(p, 8, cfg, today)[0];
  return d ? fmt(d) : 'Belum terjadwal';
}

/** Semua keberangkatan `weeks` pekan ke depan untuk daftar pelabuhan, diurutkan menurut waktu. */
export function scheduleRows(list: Port[], weeks: number, cfg: ScheduleConfig, today: Date = new Date()): ScheduleRow[] {
  const rows: ScheduleRow[] = [];
  for (const p of list) for (const d of departures(p, weeks, cfg, today)) rows.push(rowOf(p, d));
  return rows.sort((a, b) => a.t - b.t || a.port.localeCompare(b.port));
}

/** Beranda "Jadwal terdekat": gabungan 2 pekan semua pelabuhan, 5 pertama. */
export const nearestRows = (list: Port[], cfg: ScheduleConfig, n = 5, today: Date = new Date()): ScheduleRow[] => scheduleRows(list, 2, cfg, today).slice(0, n);

/** True bila tanggal terakhir `noSailing` sudah lewat: data contoh perlu diperbarui. */
export function noSailingExpired(cfg: ScheduleConfig, today: Date = new Date()): boolean {
  const last = [...cfg.noSailing].sort().at(-1);
  return !!last && last < iso(today);
}
