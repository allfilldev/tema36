import type { NextConfig } from 'next';
import { scheduleConfig } from './src/content/schedule';

// Data contoh jadwal (PRD 15 butir 4): beri peringatan saat build bila noSailing sudah basi.
const lastNoSailing = [...scheduleConfig.noSailing].sort().at(-1);
const todayIso = new Date().toISOString().slice(0, 10);
if (lastNoSailing && lastNoSailing < todayIso) {
  console.warn(`\n[haluan] noSailing terakhir ${lastNoSailing} sudah lewat. Perbarui src/content/schedule.ts (noSailing dan epoch).\n`);
}

const nextConfig: NextConfig = {
  images: {
    // Hanya WebP: encode AVIF terlalu berat untuk VPS dan membuat gambar lama muncul saat pertama dibuka.
    formats: ['image/webp'],
    // Simpan hasil olahan gambar 30 hari supaya tidak diproses ulang.
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
