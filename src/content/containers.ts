import type { ContainerSpec } from '@/lib/types';

// AlatBantu.dc.html dan storyboard 2.3. Angka patokan umum, bervariasi per pelayaran dan pemilik kontainer.

export const containers: ContainerSpec[] = [
  { type: '20 ft', inner: 'sekitar 5,89 x 2,35 x 2,36 m', volume: 'sekitar 33 m3', maxLoad: '21,7 sampai 28,2 ton' },
  { type: '40 ft', inner: 'sekitar 12,03 x 2,35 x 2,39 m', volume: '66 sampai 68 m3', maxLoad: 'sekitar 26,5 ton' },
  { type: '40 ft HC', inner: 'sekitar 12,02 x 2,35 x 2,70 m', volume: '76 m3', maxLoad: 'sekitar 26,5 ton' },
];

export const CONTAINER_ROW_NOTE = 'Bervariasi per pelayaran';
export const CONTAINER_NOTE = 'Bervariasi per pelayaran dan pemilik kontainer.';
export const CONTAINER_SOURCE_NOTE = 'Ini angka patokan umum dari beberapa penyedia, dan bisa berbeda tipis antar pabrikan. Bervariasi per pelayaran dan pemilik kontainer.';
