# Haluan

Tema showcase All Fill Dev kategori Company Profile: pelayaran dan freight forwarding skala menengah dengan hub di Pelabuhan Tanjung Emas, Semarang. Situs statis: jadwal dihitung di browser dari pola mingguan, dan semua form berakhir sebagai pesan WhatsApp yang disusun di browser. Acuan build: `docs/PRD.md`, rencana kerja dan status: `docs/PLAN.md`, salinan artboard canvas: `docs/canvas/`.

## Stack

| Bagian | Pilihan |
| --- | --- |
| Framework | Next.js 15.5 (App Router, semua route SSG) |
| UI | React 19, TypeScript ~5.9 |
| Styling | Tailwind CSS 4, token di blok `@theme` di `src/app/globals.css` |
| Font | Schibsted Grotesk (600, 700) dan IBM Plex Sans (400, 500, 600), self-host di `src/fonts` |
| Gambar | `next/image`, sumber webp di `public/images` |
| Peta | SVG inline buatan sendiri (`src/components/RouteMap.tsx`), data di `src/content/map.ts` |
| Package manager | pnpm 10 |

Tanpa library animasi, form, peta, atau state. Motion memakai CSS dan IntersectionObserver.

## Jalankan

```bash
pnpm install
pnpm dev                # http://localhost:3000
pnpm test               # uji jadwal, kalkulator CBM, pesan WhatsApp, kurva peta (kriteria 6, 7, 8)
pnpm check:copy         # cek em dash, tanda seru, murah/promo/diskon, rupiah, nama asosiasi asli
pnpm typecheck
pnpm build && pnpm start
```

## Halaman

| Route | Isi |
| --- | --- |
| `/` | Hero, pencari rute, 6 layanan, peta jaringan, jadwal terdekat, alat bantu, industri, cara kerja, keunggulan dan legalitas, angka, testimoni, FAQ, CTA |
| `/layanan` | Enam kartu layanan dan blok "Belum yakin layanan mana?" |
| `/layanan/[slug]` | 6 halaman detail: cocok untuk, yang kami urus, proses, dokumen, termasuk dan belum termasuk, FAQ, bar pesan di HP |
| `/jaringan` | Chip wilayah, peta dengan pin dan panel pelabuhan, daftar 16 pelabuhan |
| `/jadwal` | Jadwal 4 pekan ke depan, filter wilayah dan tujuan tersimpan di URL (`?wilayah=`, `?tujuan=`) |
| `/alat-bantu` | Kalkulator CBM (maksimal 5 baris, W/M, saran FCL) dan spesifikasi kontainer |
| `/tentang` | Cerita, angka, legalitas, tim pimpinan, hub dan alamat, karier |
| `/minta-penawaran` | Form 4 langkah (rute, muatan, kontak, tinjau) yang menyusun pesan WhatsApp. Membaca query `tujuan`, `layanan`, `muatan`, `cbm`, `berat` |
| `/kontak` | Kartu kontak, form Tanya status kiriman (`#status`), FAQ |

Demo ini `noindex` (metadata dan `robots.txt`).

## Ubah konten

Semua copy, angka, pelabuhan, dan jadwal ada di `src/content/`. Tidak ada teks konten yang ditulis langsung di komponen kecuali judul section dari canvas.

| File | Isi |
| --- | --- |
| `site.ts` | Nama, tagline, URL situs, hub, kontak (WhatsApp, email, alamat, jam, Instagram), menu, pesan WhatsApp terisi |
| `ports.ts` | 5 wilayah dan 16 pelabuhan: transit, frekuensi, rute, hari berangkat, dua mingguan, tutup booking, kode |
| `schedule.ts` | `noSailing`, `epoch`, `weeksAhead`, tanggal "diperbarui" |
| `services.ts` | 6 layanan lengkap dengan isi halaman detail dan tabel termasuk |
| `containers.ts` | 3 tipe kontainer |
| `faq.ts` | 6 pertanyaan (indeksnya dipakai `services.ts`) |
| `industries.ts`, `advantages.ts`, `process.ts`, `stats.ts`, `legality.ts`, `testimonials.ts`, `careers.ts`, `about.ts` | Isi section Beranda dan Tentang |
| `quote.ts` | Opsi form, batas berat, dan kalimat catatan form |
| `map.ts` | Data peta (dihasilkan `scripts/extract-map.mjs` dari SVG canvas, jangan diedit tangan) |

**Jadwal adalah data contoh.** Tanggal keberangkatan dihitung dari tanggal perangkat dan pola `departDow`. Dua hal yang harus dirawat klien:

- `noSailing` saat ini hanya berisi 25 Des 2026, 31 Des 2026, dan 1 Jan 2027. Build menampilkan peringatan `[haluan] noSailing terakhir ... sudah lewat` bila tanggal terakhirnya sudah lewat.
- `epoch` (14 Desember 2026) menentukan pekan mana yang menjadi pekan keberangkatan pelabuhan dua mingguan (Bitung, Kupang, Ambon, Sorong, Jayapura).

Aturan copy (PRD 6.3): sapaan "Anda", tanpa tanda seru, em dash, "murah", "promo", "diskon", atau angka rupiah. Nama klien, angka, jadwal, dan legalitas diberi label contoh. Jalankan `pnpm check:copy` setelah mengubah teks.

## Gambar

Semua foto webp, tanpa logo atau teks. Latar sebelum muat `surface` (terang) atau `ink` (gelap).

| Folder | File | Ukuran |
| --- | --- | --- |
| `public/images/hero/` | `hero-yard.webp` (Beranda, `object-position: 72% 50%`, juga gambar Open Graph) | 2400 × 1350 |
| `public/images/cta/` | `cta-senja.webp` (CTA penutup Beranda) | 2400 × 767 |
| `public/images/layanan/` | `svc-kontainer`, `svc-forwarding`, `svc-customs`, `svc-trucking`, `svc-project`, `svc-gudang` (ubin, kartu, dan hero detail) | 1200 × 900 |
| `public/images/tentang/` | `kantor-semarang` | 1200 × 900 |
| `public/images/tentang/` | `tim-pimpinan-1` sampai `3` | 900 × 1125 |
| `public/images/testimoni/` | `avatar-1` sampai `3` | 256 × 256 |

Mengganti foto cukup dengan file bernama sama dan rasio sama. Foto arsip hero A dan B tidak ikut repo.

## Deploy

Pola sama dengan tema lain (aaPanel dan pm2):

1. Tentukan nomor tema N dan port 30NN, cek port kosong: `ss -ltnp | grep ':30NN'`.
2. Isi `site.url` di `src/content/site.ts` dengan `https://temaN.allfilldev.com`.
3. Di `/www/wwwroot/temaN.allfilldev.com`: `pnpm install --frozen-lockfile && pnpm build`.
4. `pm2 start node_modules/next/dist/bin/next --name temaN-allfilldev -- start -p 30NN -H 127.0.0.1`, lalu `pm2 save`, cek `curl -I http://127.0.0.1:30NN`.
5. Backup conf nginx situs, tambah blok `location /` (proxy ke port, salin dari conf tema7), komentari blok cache statis aaPanel (`gif|jpg|jpeg|png|bmp|swf` dan `js|css`), `nginx -t && nginx -s reload`.
6. SSL Let's Encrypt di aaPanel.

Jangan menyentuh, me-restart, atau menjalankan `pm2 update` pada app lain.
