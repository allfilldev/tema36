import type { Site } from '@/lib/types';

export const site: Site = {
  name: 'Haluan',
  tagline: 'Muatan Anda, kami kawal sampai pulau tujuan.',
  // Diisi https://temaN.allfilldev.com setelah nomor tema ditentukan (PRD 13).
  url: 'https://haluan.allfilldev.com',
  hub: 'Pelabuhan Tanjung Emas, Semarang',
  description: 'Pelayaran dan freight forwarding dari Tanjung Emas, Semarang. Kontainer antar pulau ke 16 pelabuhan, ekspor-impor lewat mitra pelayaran, dan pengurusan kepabeanan.',
  contact: {
    whatsapp: '62895326422692',
    whatsappDisplay: '+62 895-3264-22692',
    email: 'info@allfilldev.com',
    address: 'Pd. Bukit Agung No.1 Blok H, Sumurboto, Banyumanik, Semarang',
    mapsUrl: 'https://maps.app.goo.gl/rhZBkKp7CNydwZQh7',
    hours: 'Senin sampai Sabtu, 07.00 sampai 22.00 WIB',
    instagram: { url: 'https://www.instagram.com/allfilldev', handle: '@allfilldev' },
  },
};

export type NavId = 'beranda' | 'layanan' | 'jaringan' | 'jadwal' | 'alat' | 'tentang' | 'kontak' | 'none';

export const nav: { id: Exclude<NavId, 'none'>; label: string; href: string }[] = [
  { id: 'beranda', label: 'Beranda', href: '/' },
  { id: 'layanan', label: 'Layanan', href: '/layanan' },
  { id: 'jaringan', label: 'Jaringan', href: '/jaringan' },
  { id: 'jadwal', label: 'Jadwal', href: '/jadwal' },
  { id: 'alat', label: 'Alat bantu', href: '/alat-bantu' },
  { id: 'tentang', label: 'Tentang', href: '/tentang' },
  { id: 'kontak', label: 'Kontak', href: '/kontak' },
];

/** Pesan WhatsApp terisi untuk tautan di dalam konten (bukan ShowcaseCTA). */
export const waMessages = {
  general: 'Halo Haluan, saya mau tanya soal pengiriman.',
  unsureService: 'Halo Haluan, saya belum tahu perlu layanan yang mana. Bisa dibantu?',
  otherDestination: 'Halo Haluan, tujuan saya belum ada di daftar. Bisa dibantu?',
};
