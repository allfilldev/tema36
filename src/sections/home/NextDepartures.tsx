'use client';

import { ports } from '@/content/ports';
import { scheduleConfig } from '@/content/schedule';
import { nearestRows } from '@/lib/schedule';
import { useToday } from '@/lib/useToday';
import { ScheduleTable } from '@/sections/schedule/ScheduleTable';

/** Lima keberangkatan terdekat (gabungan 2 pekan), dihitung dari tanggal perangkat setelah hidrasi. */
export function NextDepartures() {
  const today = useToday();
  const rows = today ? nearestRows(ports, scheduleConfig, 5, today) : [];
  return <ScheduleTable rows={rows} label="Jadwal keberangkatan terdekat" skeleton={today ? 0 : 5} />;
}
