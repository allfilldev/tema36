import type { Step } from '@/lib/types';

// Cara kerja enam langkah (Main.dc.html, storyboard bagian 8).
export const processSteps: Step[] = [
  { no: '01', title: 'Penawaran', text: 'Anda kirim rute dan muatan. Kami balas dengan penawaran yang dirinci per komponen.' },
  { no: '02', title: 'Booking', text: 'Setelah Anda setuju, kami pesan ruang di kapal dan kabari jadwalnya.' },
  { no: '03', title: 'Stuffing', text: 'Barang dimuat ke kontainer, di gudang Anda atau di gudang transit kami.' },
  { no: '04', title: 'Pelayaran', text: 'Kontainer naik kapal di Tanjung Emas dan berangkat ke pelabuhan tujuan.' },
  { no: '05', title: 'Bongkar', text: 'Kontainer dibongkar di pelabuhan tujuan. Dokumennya kami selesaikan di sana.' },
  { no: '06', title: 'Antar', text: 'Barang diantar sampai alamat penerima.' },
];
