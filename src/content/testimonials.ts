import type { Testimonial } from '@/lib/types';

// Testimoni dan nama klien fiktif (Main.dc.html).
export const testimonials: Testimonial[] = [
  {
    quote: 'Kapalnya berangkat sesuai jadwal, jadi stok toko di Makassar bisa saya atur dari jauh hari.',
    name: 'Dimas Prakoso',
    role: 'Purchasing, PT Bangun Nusantara Contoh',
    avatar: '/images/testimoni/avatar-1.webp',
  },
  {
    quote: 'Ini ekspor pertama saya. Tim Haluan menjelaskan dokumennya satu per satu, jadi saya tidak menebak-nebak.',
    name: 'Ratna Wulandari',
    role: 'Pemilik, CV Rotan Lestari Contoh',
    avatar: '/images/testimoni/avatar-2.webp',
  },
  {
    quote: 'Alat berat kami sampai di Sorong sesuai rencana muat yang dibahas sejak survei.',
    name: 'Anton Susilo',
    role: 'Manajer proyek, PT Energi Karya Contoh',
    avatar: '/images/testimoni/avatar-3.webp',
  },
];

export const clientNames = [
  'PT Bangun Nusantara Contoh',
  'CV Rotan Lestari Contoh',
  'PT Energi Karya Contoh',
  'PT Sumber Pangan Contoh',
  'CV Kayu Jati Contoh',
  'PT Mitra Otomotif Contoh',
];

export const TESTIMONIALS_NOTE = 'Testimoni dan nama klien adalah contoh.';
