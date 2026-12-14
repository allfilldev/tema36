import type { ScheduleConfig } from '@/lib/types';

/**
 * Jadwal dihitung di browser dari pola mingguan (PRD 8.2). Data contoh:
 * - noSailing: tanggal tanpa keberangkatan. Saat ini hanya mencakup akhir Desember 2026 sampai awal Januari 2027,
 *   perlu diperbarui klien.
 * - epoch: patokan paritas pelabuhan dua mingguan (pekan ke-0, 2, 4, ... dari tanggal ini berangkat).
 */
export const scheduleConfig: ScheduleConfig = {
  noSailing: ['2026-12-25', '2026-12-31', '2027-01-01'],
  epoch: new Date(2026, 11, 14),
  weeksAhead: 4,
};

/** Tanggal "diperbarui" yang tampil di halaman Jadwal (contoh). */
export const scheduleUpdated = '14 Desember 2026';

export const SCHEDULE_NOTE = 'Jadwal ini perkiraan dan bisa bergeser. Pastikan dulu ke tim kami sebelum booking.';
