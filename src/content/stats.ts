import type { Stat } from '@/lib/types';

// Angka perusahaan contoh (Main.dc.html dan Tentang.dc.html).
export const stats: Stat[] = [
  { value: 14, label: 'tahun', detail: 'Mengirim muatan antar pulau' },
  { value: 16, label: 'pelabuhan', detail: 'Tujuan rutin dari Tanjung Emas' },
  { value: 1200, suffix: '+', label: 'TEUs', detail: 'Dikirim tiap bulan' },
  { value: 180, suffix: '+', label: 'klien aktif', detail: 'Pabrik, distributor, dan trader' },
];

export const STATS_NOTE = 'Angka perusahaan adalah contoh.';
