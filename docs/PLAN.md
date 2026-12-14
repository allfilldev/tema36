# Plan Implementasi Haluan

14 Desember 2026. Turunan dari `docs/PRD.md`. Fase mengikuti PRD bagian 14. Langkah pertama implementasi: salin plan ini ke `haluan/docs/PLAN.md` (pola sama dengan `kemudi/docs/PLAN.md`).

## Context

Folder `haluan/` baru berisi `docs/PRD.md`. PRD meminta situs company profile pelayaran "Haluan" (Next.js 15.5, SSG, 14 halaman + 404) yang dibangun dari PRD, canvas mockup, dan storyboard. Plan ini memetakan sumber yang sudah bisa diakses, cara mengambilnya, dan urutan build sampai kriteria selesai PRD bagian 12 terpenuhi. Pola kode dan tooling mengikuti tema saudara `../kemudi` (dibangun hari ini dengan PRD berformat sama).

## 0. Hasil pengecekan sumber

| Sumber | Status | Tindakan saat build |
| --- | --- | --- |
| Canvas `claude.ai/artifact/JsUjpPYKHvpfQFDZZi1uBo` (versi `1797222496-4a87`) | **Bisa diakses.** 24 file `project/*.dc.html` + `canvas.json` sudah terunduh ke scratchpad `.../scratchpad/artifact-files/90b7a3d7-.../project/` | Salin ke `haluan/docs/canvas/` (pengganti `haluan-canvas-src.zip`) lalu baca per artboard di tiap fase |
| 17 foto canvas (aset `/_blob/<id>`) | **Bisa diunduh** lewat `Artifact read` dengan `path=<id>`; semua id cocok dengan Lampiran A | Unduh 15 file ke `public/images/{hero,cta,layanan,tentang,testimoni}/` dengan nama Lampiran A. 2 arsip (`hero-dermaga`, `hero-kapal`) tidak masuk repo |
| `haluan-map-geo.json` | Tidak ada di disk, **tapi geometrinya sudah tertanam** di SVG `Jaringan.dc.html` dan `Beranda2.dc.html` (path daratan, `viewBox 0 0 960 360`, kurva rute `M..Q..` dengan titik ujung = koordinat pelabuhan) | Ekstrak dengan skrip sekali jalan (`scripts/extract-map.mjs`) ke `src/content/map.ts`: `W`, `H`, `ina`, `oth`, `ports` (17 titik dari titik awal/akhir kurva) |
| `PORTS`, `REGS`, `NOSAIL`, `EPOCH`, `DN`, `MN`, `WA` | Ada di `renderVals()` `Main`/`Jaringan`/`Beranda2` | Port ke `content/ports.ts`, `content/schedule.ts`, `lib/schedule.ts` (canvas menang bila beda dengan tabel PRD 6.4) |
| `Logo.tsx` + `.afd-logo-mark`, `ShowcaseCTA.tsx`, `allfilldev-logo.png` | Ada lokal di `../kemudi` (sudah versi terbaru: `src/components/Logo.tsx`, `ShowcaseCTA.tsx`, `public/brand/`) | Salin dari kemudi; logo AFD dijadikan `AfdLogo.tsx` |
| `Storyboard-Haluan.md`, `Storyboard-Motion-Haluan.md`, `Keputusan-Mockup-Haluan.md` | **Tidak ditemukan** (bukan artifact, tidak di Drive/Notion/disk; ada di project Menyala) | Tidak memblokir: data inti sudah ada di PRD + canvas. Motion ditulis dari ringkasan PRD (fade naik, garis rute digambar, count up, crossfade) lalu disesuaikan bila file masuk ke `docs/` |
| Toolchain dan pola | `../kemudi`: Next 15.5.29, React 19.1.1, Tailwind 4.3, TS ~5.9.3, pnpm@10.28, `node --test` + `tsx`, `scripts/check-copy.mjs`, `next.config.ts` (webp only, cache 30 hari) | Salin konfigurasi tersebut |

Keputusan default untuk pertanyaan terbuka PRD 15: (2) mark Haluan di header, logo AFD di footer, sesuai canvas; (3) lima detail layanan ditulis saat build mengikuti 6.5; (4) `noSailing`/`epoch` dicatat di README + peringatan `console.warn` saat build bila tanggal terakhir `noSailing` sudah lewat; (5) foto arsip tidak masuk repo; (1) nomor tema dan port menunggu Alan.

## Fase 1. Scaffold dan kerangka layout

1. `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `.gitignore` disalin dari `../kemudi`, nama diganti `haluan`. `pnpm install`.
2. Font self-host di `src/fonts`: Schibsted Grotesk 600/700, IBM Plex Sans 400/500/600 (woff2 latin dari `@fontsource`, unduh sekali) + lisensi OFL. `next/font/local`, variabel `--font-display`, `--font-sans`.
3. `globals.css`: `@theme` 13 token warna PRD 5.1 + `#EAF3F9`, `#C8D1D8`; breakpoint 5.3; util kontainer (`max-w-[1440px] px-[clamp(20px,5.5vw,80px)]`), section padding; fokus `outline 3px` sea di terang dan sea-light di gelap (lewat kelas `.on-ink`); `.afd-logo-mark`; keyframes `wa-ring`; kelas motion (`.js .reveal`).
4. `Logo.tsx` (SVG mark dari `Header.dc.html`, apa adanya), `AfdLogo.tsx`.
5. `components/layout/`: `Header` (client: UtilityBar 36 px, bar 76 px, nav 7 item, garis aktif 3 px, versi HP 64 px), `MobileMenu` (panel kanan, fokus trap, Escape, kunci scroll), `Footer` (4 kolom, baris bawah dengan AfdLogo).
6. `sections/shared/CtaBand.tsx`, `ShowcaseCTA.tsx` (render setelah Footer, naik lewat variabel CSS saat `StickyBar` tampil).
7. `layout.tsx` (`lang="id"`, metadata noindex, OG `hero-yard`, set kelas `js` di `<html>` via script inline), `template.tsx` (fade), `robots.ts` (disallow all).

Cek: halaman kosong cocok dengan artboard `Header`, `Footer`, `CtaBand` di 1440 dan 390.

## Fase 2. Tipe, konten, aset

1. `lib/types.ts` sesuai PRD 6.1 + `ScheduleConfig`, `ScheduleRow`, `QuoteAnswers`, `StatusAnswers`.
2. Salin canvas ke `docs/canvas/`, jalankan `scripts/extract-map.mjs` untuk `content/map.ts`.
3. Isi `src/content/*` (15 file PRD 6.2) dari markup dan `renderVals()` canvas: `ports.ts` (5 wilayah, 16 pelabuhan), `schedule.ts`, `containers.ts`, `industries.ts` (+ path ikon dari `ICONS`), `advantages.ts`, `stats.ts`, `legality.ts` (teks placeholder keputusan Alan), `testimonials.ts`, `faq.ts`, `process.ts`, `careers.ts`, `quote.ts`, `site.ts`, `services.ts`.
4. `services.ts`: Kontainer antar pulau disalin persis dari `Detail.dc.html`; lima lainnya ditulis mengikuti aturan PRD 6.5 (3 fit, 6 handles, 4 process, documents hanya forwarding/customs/project, tabel inclusions dengan kolom per layanan, 2 sampai 3 indeks FAQ). Tanpa harga, tanpa klaim baru.
5. Unduh 15 foto dari aset canvas ke `public/images/...` sesuai Lampiran A, cek ukuran dengan `identify`/`sharp`.

Cek: `pnpm build` lolos, `pnpm typecheck` bersih.

## Fase 3. Logika `lib/` dan uji unit

- `format.ts`: `formatNumberId`, `fmt` (`Sen, 15 Des`), `rng` (`15 sampai 18 Des` / `28 Des sampai 3 Jan`).
- `schedule.ts`: `departures`, `rowOf`, `nextDeparture`, `nearest(5)` (PRD 8.2, port dari `deps`/`rowOf` canvas).
- `cbm.ts`: baris muatan, parse koma/titik, CBM, kg, W/M, persen 20 ft, saran 12/33 (PRD 8.3).
- `whatsapp.ts`: `waUrl`, `buildQuoteMessage` (FCL/LCL/project, luar negeri, baris kosong dihapus), `buildStatusMessage` (PRD 8.4, 8.6).
- `map.ts`: `routePath` persis PRD 8.1.
- `tests/lib.test.ts` (`node --test` + `tsx`): kriteria 6 (tanggal tetap, pelabuhan dua mingguan hanya pekan genap terhadap epoch `2026-12-14`, `noSailing` terlewati), kriteria 7 (60x50x40, 50 koli, 25 kg = 6,0 CBM, 1.250 kg, 18%), kriteria 8 (alur A Dimas, B Ratna, C Anton; `decodeURIComponent` URL == pratinjau), `routePath` == path di canvas untuk Makassar.

## Fase 4. Motion dan UI dasar

- `components/motion/`: `Reveal` (IntersectionObserver, konten tampil penuh tanpa kelas `js`, reduced motion = fade singkat), `HeroImage` (fade/zoom pelan saat load), `CountUp` (tabular, berhenti di nilai akhir pada reduced motion). Pola dari `../kemudi/src/components/motion`.
- `components/ui/`: `Button` (varian sea, putih, garis putih, ink), `Kicker` (kotak oksida 10 px), `SectionHeading`, `Accordion` (`<details>`, ikon plus berputar), `Chip` (`aria-pressed`), `Stepper`, `Segmented` (`radiogroup`), `BottomSheet` (fokus trap, Escape), `DataTable` (tabel desktop, kartu baris HP dengan label kolom).

## Fase 5. Beranda (`/`)

12 section PRD 7.1 dari `Main.dc.html` (hero sampai layanan) dan `Beranda2.dc.html` (jaringan sampai CTA): `Hero` (overlay `overlayC`, `hero-yard` priority, `object-position 72% 50%`, padding bawah +128), `RouteFinder` (client, `id="rute"`, -72 px overlap, Makassar default, `<optgroup>` per wilayah, bottom sheet di HP, crossfade kartu, fallback `<noscript>` tabel), `ServicesGrid`, `NetworkBand` (`RouteMap` mode band, statis; ilustrasi di HP), `NextDepartures` (kerangka server, isi setelah hidrasi), `Tools`, `Industries`, `Process`, `Advantages` + `Stats` (CountUp), `Testimonials`, `Faq`, `ClosingCta`.

Cek: bandingkan 1440 dengan `Main` + `Beranda2`, 390 dengan `M-Main1..3` (render artboard canvas lewat browser untuk perbandingan visual).

## Fase 6. Layanan dan Detail

- `/layanan`: kepala surface, 6 kartu `auto-fit minmax(300px)`, blok bantu WA, CtaBand.
- `/layanan/[slug]`: `generateStaticParams` 6 slug, `dynamicParams=false`, `generateMetadata`. Section 6.5 berurutan, kolom samping sticky (`?layanan=<nama>`), `StickyBar` HP (tampil setelah hero, sembunyi saat FAQ/CTA terlihat, set variabel CSS untuk ShowcaseCTA).

Cek: `Layanan`, `Detail`, `M-Detail`.

## Fase 7. Jaringan dan Jadwal

- `/jaringan`: `PortExplorer` (client) = chip wilayah + `RouteMap` mode live (kelompok per wilayah opacity 1/0.2, pin hit area r=16, cincin oksida + label, hub r=9) + `PortPanel`; `PortList` tabel/kartu dirender server (jalur keyboard dan tanpa JS). HP: peta ilustrasi, chip geser.
- `/jadwal`: `ScheduleFilters` + `ScheduleTable` dalam `<Suspense>`, state di `?wilayah=`/`?tujuan=` via `router.replace({scroll:false})`, 4 pekan, jumlah hasil, empty state, kerangka pola mingguan dari server.

Cek: kriteria 6 dan 9; artboard `Jaringan`, `M-Jaringan`, `Jadwal`, `M-Jadwal`.

## Fase 8. Alat bantu dan Tentang

- `/alat-bantu`: `CbmCalculator` (maks 5 baris, hasil W/M, batang %, saran, tombol ke form dengan query), rumus tertulis untuk tanpa JS, `ContainerSpecs`.
- `/tentang`: 7 section PRD 7.7, nama pimpinan disalin persis dari `Tentang.dc.html`.

## Fase 9. Minta penawaran dan Kontak

- `/minta-penawaran`: `QuoteForm` dalam `<Suspense>` membaca query awal sekali; 4 langkah + layar terkirim; validasi per langkah, pembatas berat (28.200 / 26.500 kg menahan, LCL >33 saran), catatan rute transit / luar negeri / customs; `ReviewMessage` `<pre>` == teks URL; fokus ke field salah pertama. Teks galat persis dari `MintaPenawaran.dc.html`.
- `/kontak`: kartu kontak, `StatusForm` (`id="status"`, segmented BL/booking, min 5 alfanumerik), FAQ 6.

Cek: alur A, B, C diklik manual di browser sampai tombol WhatsApp.

## Fase 10. Penyempurnaan dan audit

- `not-found.tsx`, metadata semua route ("<Halaman> · Haluan").
- `scripts/check-copy.mjs` (adaptasi kemudi): em dash, tanda seru, "murah/promo/diskon", "Rp"/rupiah, "INSA/ALFI/ILFA", sapaan selain "Anda"; wajib ada "Perkiraan, dapat berubah. Konfirmasi ke tim kami.".
- README (Stack, Jalankan, Halaman, Ubah konten, Gambar, Deploy, catatan `noSailing`/`epoch`).
- Audit: tanpa JS (matikan JS di Playwright), keyboard, reduced motion, 360 px tanpa scroll horizontal, Lighthouse mobile (Perf >= 90, A11y >= 95).

## Fase 11. Screenshot dan deploy

Screenshot 1440 dan 390 semua route dengan Playwright (cek blank lazy-load). Deploy (PRD 13) menunggu nomor tema N dan port 30NN; tidak menyentuh app pm2 lain.

## File kunci yang dipakai ulang

- `../kemudi/src/components/{Logo.tsx,ShowcaseCTA.tsx,motion/*,layout/MobileMenu.tsx}`, `../kemudi/public/brand/allfilldev-logo.png`
- `../kemudi/{package.json,next.config.ts,tsconfig.json,scripts/check-copy.mjs,tests/lib.test.ts}` (pola)
- Canvas `docs/canvas/*.dc.html` untuk copy, data, dan path SVG

## Verifikasi end-to-end

1. `pnpm typecheck && pnpm test && pnpm check:copy && pnpm build` lolos; output build menunjukkan 14 halaman statis + 404.
2. `pnpm start`, lalu Playwright: buka tiap route di 1440 dan 390, screenshot, bandingkan dengan render artboard canvas (`#artboard-<nama>`).
3. Interaksi manual: pencari rute (Makassar default, ganti tujuan, tombol bawa `tujuan`), jadwal (filter di URL, empty state), peta (chip, klik pin), kalkulator (contoh uji), form A/B/C, form status.
4. Jalankan ulang dengan JavaScript nonaktif dan dengan `prefers-reduced-motion: reduce`.

## Yang dibutuhkan dari Alan (tidak memblokir fase 1 sampai 10)

1. Salinan `Storyboard-Motion-Haluan.md`, `Storyboard-Haluan.md`, `Keputusan-Mockup-Haluan.md` ke `haluan/docs/` agar motion dan teks galat bisa dicocokkan.
2. Nomor tema dan port (fase 11).

## Status

| Fase | Status (14 Desember 2026) |
| --- | --- |
| 0 | Selesai. Plan di `docs/PLAN.md`, canvas di `docs/canvas/`, 15 foto di `public/images/` (ukuran cocok Lampiran A) |
| 1 | Selesai. `pnpm typecheck` dan `pnpm build` lolos. Header (bar utilitas ikut tergulir, bar utama menempel), menu HP (fokus trap, Escape), Footer, CtaBand, ShowcaseCTA, favicon. Dicek di 1440, 390, 360 tanpa scroll horizontal |

| 2 | Selesai. Tipe, 16 file konten, peta diekstrak dari SVG canvas (`scripts/extract-map.mjs` ke `src/content/map.ts`, 8,8 KB, 17 titik), ikon canvas di `components/icon-paths.ts`. Typecheck dan build lolos |
| 3 | Selesai. `lib/format, schedule, cbm, quote, whatsapp, map`. `pnpm test`: 9 uji lolos (kriteria 6, 7, 8 alur A/B/C, pesan status, `routePath` sama persis dengan kurva canvas) |
| 4 | Selesai. Reveal, CountUp, fade foto hero, garis rute digambar, BottomSheet, FAQ `<details>`, chip, kartu pilihan |
| 5 | Selesai. Beranda 12 section, cocok dengan `Main` + `Beranda2` dan `M-Main1..3` |
| 6 | Selesai. `/layanan` dan 6 detail dari satu templat, kolom samping menempel, bar pesan HP |
| 7 | Selesai. Jaringan (chip, pin, panel, daftar) dan Jadwal (filter di URL, 12 baris + tampilkan lebih banyak, empty state) |
| 8 | Selesai. Kalkulator CBM dan spesifikasi kontainer, halaman Tentang |
| 9 | Selesai. Form Minta penawaran 4 langkah + layar terkirim, form Tanya status kiriman |
| 10 | Selesai. 404, `robots.ts`, `check-copy`, README, peringatan build bila `noSailing` basi. Uji browser: pencari rute, jadwal, peta, kalkulator, alur A/B/C, status, bar HP, bottom sheet, menu, tanpa JS, reduced motion semua lolos |
| 11 | Screenshot 1440 dan 390 untuk 15 route di `docs/screenshots/`. Deploy menunggu nomor tema dan port |

Catatan fase 3 sampai 11:
- Lighthouse mobile (simulasi, server lokal): Beranda 92 sampai 93, Jaringan 90, Detail 94, Jadwal 98, Alat bantu 95, Tentang 91, Minta penawaran 95. Aksesibilitas 100 dan Best practices 100 di semua halaman yang diaudit. LCP Beranda sekitar 3,0 detik (target PRD 2,5 detik belum tercapai di simulasi; sebagian besar render delay karena hidrasi JS).
- Fade antar halaman hanya saat navigasi, tidak saat muat pertama (fade opacity di muat pertama membuat Chrome tidak mencatat LCP).
- Animasi masuk hero hanya transform, tanpa opacity, supaya teks hero tidak menunda LCP.
- IBM Plex Sans tidak di-preload (hanya Schibsted). PRD meminta preload Schibsted 700 dan Plex 400 saja; next/font tidak bisa memilih per bobot, dan preload 5 file membuat foto hero berebut bandwidth.
- Tombol Lanjut tampak nonaktif (abu) sampai isian lengkap, tetapi tetap bisa ditekan untuk menampilkan galat dan memindah fokus ke isian pertama yang salah (PRD 8.4 dan 11 sekaligus).
- Pesan status kiriman mengikuti format PRD 8.6 persis (nomor WhatsApp opsional tidak ikut ke pesan).
- Pemisah ribuan dan desimal di angka besar (1.200+, 6,0 CBM) dirender tanpa tabular-nums karena Schibsted membuatnya selebar digit.
- Motion ditulis tanpa storyboard motion (file belum tersedia). Perlu dicocokkan bila `Storyboard-Motion-Haluan.md` masuk ke `docs/`.
