# PRD: Haluan

14 Desember 2026 · Alan

Tema showcase All Fill Dev kategori Company Profile: website pelayaran dan freight forwarding skala menengah dengan brand mock **Haluan**, hub Semarang (Tanjung Emas), tagline **"Muatan Anda, sampai ke pulau mana pun."** Dokumen ini adalah acuan build. Siapa pun yang mengerjakan (Claude Code atau developer tim) harus bisa membangun situs hanya dari PRD ini, canvas mockup, storyboard, dan storyboard motion.

## 1. Sumber kebenaran

Kalau ada perbedaan antar sumber, urutan prioritasnya:

| Prioritas | Sumber | Isi | Lokasi |
| --- | --- | --- | --- |
| 1 | PRD ini | Arsitektur, route, model konten, aturan perilaku, kriteria selesai | `haluan/PRD-Haluan.md` di project Menyala |
| 2 | Canvas mockup | Layout, copy final, warna, ukuran, data mock, foto, logika kalkulator, form, dan jadwal | https://claude.ai/artifact/JsUjpPYKHvpfQFDZZi1uBo (versi `1797222496-4a87`, slug `90b7a3d7-9537-4118-9599-70f33816a352`) |
| 3 | Keputusan mockup | 10 keputusan terbuka yang di-acc Alan, 5 catatan Alan, hero yang dipilih | `haluan/Keputusan-Mockup-Haluan.md` |
| 4 | Storyboard motion | Semua animasi, urutan load, aturan HP dan reduced motion | `haluan/Storyboard-Motion-Haluan.md` |
| 5 | Storyboard | Data lengkap (pelabuhan, jadwal, kontainer, FAQ, komponen biaya), tiga alur pengguna, aturan form dan kalkulator | `haluan/Storyboard-Haluan.md` (v1.0) |
| 6 | Dokumen prompt aset | Nama file foto, rasio, ukuran akhir | `haluan/Prompt-Generate-Gambar-Haluan.md` |
| Arsip | Riset referensi | Pola dari referensi | `haluan/Riset-Referensi-Haluan.md` |

Hal yang storyboard v1.0 nyatakan tetapi sudah berubah:
- Hero: yang dibangun hanya **hero C (Dermaga Gelap)**, dan garis rute dekoratif di dalamnya sudah dihapus dari mockup. Hero A dan B hanya arsip.
- Bagian 12 storyboard (tabel gerak ringkas M1 sampai M9) diganti seluruhnya oleh storyboard motion.

Berkas pendamping yang diserahkan bersama PRD ini:
- `haluan-assets.zip`: 17 foto webp (sudah dicrop, dinamai sesuai slot). Hanya 15 yang dipakai build (lihat Lampiran A).
- `haluan-map-geo.json`: data peta Indonesia (batas pantai yang disederhanakan dan koordinat 17 titik).
- `haluan-canvas-src.zip`: salinan semua file `.dc.html` dan `canvas.json` untuk dibaca offline. Gambar di dalamnya masih berupa URL `/_blob/<id>` milik canvas.

File mentah hasil Flow disimpan di `Company-Profile/_assets/haluan/`.

## 2. Cara membaca canvas

### 2.1 Akses

- **Lewat browser:** buka link canvas. Page `awal` berisi tiga varian hero (C dipakai). Page `haluan` berisi 10 halaman desktop dan 3 komponen. Page `hp` berisi versi lebar 390. Tombol Play menjalankan alur dengan link antar halaman, pencari rute, peta, filter jadwal, kalkulator, dan form.
- **Lewat tools (Claude Code dengan MCP artifacts):**
  - `list_files` dengan slug `90b7a3d7-9537-4118-9599-70f33816a352` untuk daftar file.
  - `read_file` dengan `path`, misalnya `project/Main.dc.html`, untuk membaca satu artboard.
  - `project/canvas.json` berisi posisi, ukuran, dan judul tiap artboard.
- **Link langsung ke artboard:** `https://claude.ai/artifact/JsUjpPYKHvpfQFDZZi1uBo#artboard-<nama tanpa .dc.html>`, misalnya `#artboard-Jaringan`.
- **Offline:** `haluan-canvas-src.zip`.

### 2.2 Peta artboard ke route

| Artboard | Judul di canvas | Route atau komponen | Lebar |
| --- | --- | --- | --- |
| `Header.dc.html` | Komponen · Header | `components/layout/Header.tsx` | 1440 (prop `mobile` untuk 390) |
| `Footer.dc.html` | Komponen · Footer | `components/layout/Footer.tsx` | 1440 |
| `CtaBand.dc.html` | Komponen · CTA | `sections/shared/CtaBand.tsx`, dipakai di Layanan, Detail, Jaringan, Jadwal, Alat bantu, Tentang | 1440 |
| `Main.dc.html` (part `d1`) | Beranda atas | `/` section 1 sampai 5 (Hero sampai Layanan sampai Jaringan, lihat 7.1) | 1440 |
| `Beranda2.dc.html` (part `d2`) | Beranda bawah | `/` section 6 sampai 12 | 1440 |
| `Layanan.dc.html` | Layanan | `/layanan` | 1440 |
| `Detail.dc.html` | Detail layanan (Kontainer antar pulau) | `/layanan/[slug]`, dibangun dari templat ini untuk keenam slug | 1440 |
| `Jaringan.dc.html` | Jaringan | `/jaringan` | 1440 |
| `Jadwal.dc.html` | Jadwal | `/jadwal` | 1440 |
| `AlatBantu.dc.html` | Alat bantu | `/alat-bantu` | 1440 |
| `Tentang.dc.html` | Tentang | `/tentang` | 1440 |
| `MintaPenawaran.dc.html` | Minta penawaran | `/minta-penawaran` | 1440 |
| `Kontak.dc.html` | Kontak | `/kontak` | 1440 |
| `M-Main1`, `M-Main2`, `M-Main3` | HP · Beranda 1, 2, 3 | Acuan responsif `/` di bawah 768 px (part `m1`, `m2`, `m3`) | 390 |
| `M-Detail`, `M-Jaringan`, `M-Jadwal`, `M-AlatBantu`, `M-MintaPenawaran` | HP · halaman yang sama | Acuan responsif halaman itu di bawah 768 px | 390 |
| `HeroA`, `HeroB` | Varian hero arsip | Tidak dibangun | 1440 |
| `HeroC` | Hero C · Dermaga Gelap | Hero Beranda (isinya sama dengan bagian atas `Main`) | 1440 |

Halaman yang tidak punya artboard HP (Layanan, Tentang, Kontak) mengikuti aturan responsif di bagian 7.9.

### 2.3 Format file `.dc.html`

Setiap artboard adalah satu file HTML dengan template mirip JSX. Hal yang perlu diketahui saat menerjemahkan ke React:

- **Markup** ada di dalam `<x-dc>`. Gaya ditulis inline (`style="..."`). Terjemahkan ke utility Tailwind dan token bagian 5, jangan salin inline style mentah.
- `{{ nama }}` adalah nilai dari `renderVals()`. `<sc-for list="{{ x }}" as="item">` adalah perulangan (`.map`). `<sc-if value="{{ x }}">` adalah kondisi.
- `<dc-import name="Header" active="layanan" mobile="{{ mobile }}">` adalah pemakaian komponen dengan props. Prop `active` menandai link nav aktif. Prop `mobile` memilih tata letak HP.
- **Halaman HP adalah pembungkus tipis** yang meng-import halaman desktop yang sama dengan `mobile="{{ true }}"` (Beranda memakai `part="m1"`, `"m2"`, `"m3"` untuk memotong tiga bagian). Jadi tata letak adalah **satu markup fluid** yang berubah lewat `clamp()`, grid `auto-fit`, dan `flex-wrap`. Di build cukup satu komponen per section dengan breakpoint, bukan dua versi. Artboard `M-*` hanya menunjukkan hasilnya di 390 px, dan prop `mobile` hanya mengganti beberapa hal: jumlah kolom grid, tautan ke halaman `M-*`, dan header HP.
- **Data mock dan logika** ada di `<script type="text/x-dc">` pada method `renderVals()`. Isinya yang harus dipindahkan ke `src/content/*` dan `src/lib/*`:
  - `PORTS`, `REGS`, `NOSAIL`, `EPOCH`, fungsi `deps` dan `rowOf` (bagian 6.2 dan 8.2): ada di `Main`, `Beranda2`, `Jaringan`, `Jadwal`, `MintaPenawaran`, `Kontak`.
  - Rumus kalkulator CBM (bagian 8.3): `AlatBantu.dc.html`.
  - Validasi, pembatas berat, dan penyusun pesan WhatsApp (bagian 8.4): `MintaPenawaran.dc.html`.
  - Peta: `<svg>` di `Jaringan`, `Beranda2` (mode band), digambar dari data di `haluan-map-geo.json` (bagian 8.1).
- **Gambar** memakai URL `/_blob/<id>`. Saat build, ganti dengan file di `public/images/` sesuai Lampiran A. Atribut `alt` di canvas boleh dipakai sebagai alt teks.
- **Tinggi artboard di canvas adalah perkiraan**, bukan spesifikasi. Yang mengikat adalah padding section, ukuran font, dan rasio gambar.
- Beranda dipecah menjadi dua artboard (`Main` dan `Beranda2`) hanya karena batas 8000 px per artboard. Di build keduanya satu halaman `/` utuh.

### 2.4 Yang tidak ada di canvas

- Motion: semuanya di storyboard motion. Canvas menampilkan state akhir dan interaksi klik.
- Konten detail untuk lima layanan selain Kontainer antar pulau (bagian 6.5 menjelaskan cara menulisnya).
- Panel menu HP yang terbuka (canvas hanya menampilkan tombol menu), bottom sheet pilih tujuan di HP, dan bar pesan menempel di HP selain di Detail. Spesifikasinya di storyboard dan storyboard motion.
- Halaman 404, `robots.ts`, dan kode untuk keadaan tanpa JavaScript.
- ShowcaseCTA All Fill Dev (tombol beli tema).
- Logo All Fill Dev. Footer di canvas hanya teks "Tema showcase oleh All Fill Dev".

## 3. Ruang lingkup

### Termasuk

- 8 route utama dan 6 halaman detail layanan dari templat yang sama (total 14 halaman statis), plus 404.
- Responsif 360 px sampai 1920 px.
- Semua interaksi di canvas: pencari rute, peta jaringan dengan chip wilayah dan panel pelabuhan, jadwal terfilter, kalkulator CBM, form Minta penawaran tiga langkah dengan tinjau dan layar setelah kirim, form Tanya status kiriman, FAQ, menu HP.
- Semua motion di storyboard motion.
- Semua copy, angka, pelabuhan, dan jadwal diatur dari file konten.
- Aksesibilitas, ShowcaseCTA, README.

### Tidak termasuk

- Backend, database, CMS, login, atau pengiriman email. Form hanya menyusun pesan WhatsApp.
- Pelacakan kontainer atau posisi kapal real-time, dan harga otomatis. Situs harus jujur bahwa ini situs statis (bagian 9).
- Analytics dan cookie banner.
- Blog atau artikel.
- Multi-bahasa. Seluruh situs berbahasa Indonesia dengan sapaan "Anda".
- Pengindeksan mesin pencari. Demo `noindex` (keputusan 9).

## 4. Arsitektur

### 4.1 Stack

| Bagian | Pilihan | Catatan |
| --- | --- | --- |
| Framework | Next.js 15.5, App Router | Semua route di-generate statis (SSG) |
| UI | React 19, TypeScript ~5.9 | TypeScript 7 belum kompatibel |
| Styling | Tailwind CSS 4 | Token di blok `@theme` di `globals.css` |
| Font | `next/font/local`, file di `src/fonts` | Schibsted Grotesk dan IBM Plex Sans, self-host |
| Gambar | `next/image` | Sumber webp di `public/images` |
| Peta | SVG inline buatan sendiri | Tanpa Leaflet, Mapbox, atau ubin eksternal |
| Package manager | pnpm 10 | Lockfile ikut di-commit |
| Runtime produksi | `next start` di pm2 | Bukan `output: export`, supaya pola deploy sama dengan tema lain |

Tidak ada library animasi, smooth scroll, form, atau peta. Semua motion cukup CSS dan IntersectionObserver, hitung naik angka dan peta ditulis sendiri (storyboard motion bagian 12).

### 4.2 Struktur folder

Folder kerja: `D:\Documents\1 Production\Assets\Brata\local-theme\Company-Profile\haluan`

```
haluan/
  public/
    brand/allfilldev-logo.png
    images/                      (lihat Lampiran A)
  src/
    app/
      layout.tsx                 font, Header, Footer, ShowcaseCTA, kelas js
      template.tsx               fade antar halaman
      globals.css                @theme token, kelas motion, .afd-logo-mark, wa-ring
      page.tsx                   Beranda
      layanan/page.tsx
      layanan/[slug]/page.tsx
      jaringan/page.tsx
      jadwal/page.tsx
      alat-bantu/page.tsx
      tentang/page.tsx
      minta-penawaran/page.tsx
      kontak/page.tsx
      not-found.tsx
      robots.ts                  disallow semua (demo noindex)
    components/
      layout/                    Header, UtilityBar, MobileMenu, Footer
      motion/                    Reveal, HeroImage, CountUp
      ui/                        Button, Kicker, SectionHeading, Accordion, Chip, Stepper, Segmented, BottomSheet, DataTable
      Logo.tsx                   mark Haluan + wordmark
      AfdLogo.tsx                mask logo All Fill Dev (.afd-logo-mark)
      ShowcaseCTA.tsx
      StickyBar.tsx
      RouteMap.tsx               peta SVG (mode band dan live)
    sections/
      home/                      Hero, RouteFinder, ServicesGrid, NetworkBand, NextDepartures, Tools, Industries, Process, Advantages, Stats, Testimonials, Faq, ClosingCta
      services/                  ServicesHeader, ServiceHero, FitList, Handles, ServiceProcess, Documents, Inclusions, ServiceFaq
      network/                   PortExplorer, PortPanel, PortList
      schedule/                  ScheduleTable, ScheduleFilters
      tools/                     CbmCalculator, ContainerSpecs
      about/                     AboutStory, Legality, Team, HubAddress, Careers
      quote/                     QuoteForm, StepRoute, StepCargo, StepContact, ReviewMessage, DoneState
      contact/                   ContactCards, StatusForm
      shared/                    CtaBand
    content/
      site.ts  services.ts  ports.ts  schedule.ts  containers.ts  industries.ts  advantages.ts
      stats.ts  legality.ts  testimonials.ts  faq.ts  process.ts  careers.ts  map.ts  quote.ts
    lib/
      schedule.ts                deps, rowOf, helper tanggal
      cbm.ts                     hitung CBM, berat, W/M, saran
      whatsapp.ts                buildQuoteMessage, buildStatusMessage, waUrl
      format.ts                  formatNumberId
      map.ts                     routePath (kurva rute)
      types.ts
    fonts/
```

### 4.3 Server dan client component

Default semua komponen adalah Server Component. Hanya komponen berikut yang `'use client'`:

| Komponen | Alasan |
| --- | --- |
| `Reveal`, `HeroImage`, `CountUp` | IntersectionObserver, scroll-driven, cek reduced motion |
| `Header` (pembungkus `UtilityBar`) | Tutup bar utilitas dan garis bawah saat scroll |
| `MobileMenu`, `BottomSheet` | State buka tutup, kunci scroll dan fokus |
| `RouteFinder` | Pilihan tujuan, kartu hasil, hari keberangkatan dari tanggal perangkat |
| `NextDepartures`, `ScheduleTable`, `ScheduleFilters` | Tanggal dihitung di browser (bagian 8.2) |
| `PortExplorer` (dan `RouteMap` mode live) | Chip wilayah, pin, panel pelabuhan |
| `CbmCalculator` | State baris muatan |
| `QuoteForm` dan anaknya | State form, query awal |
| `StatusForm` | State form |
| `Accordion` | FAQ (bila memakai `<details>` bawaan, cukup CSS dan satu kelas, tidak perlu client) |
| `StickyBar` | Tampil dan sembunyi mengikuti scroll |
| `ShowcaseCTA` | Naik saat bar pesan tampil |

Halaman yang membaca query (`/minta-penawaran`, `/jadwal`) membungkus komponen kliennya dengan `<Suspense>` karena memakai `useSearchParams`, supaya tetap SSG.

### 4.4 Route dan generate statis

| Route | Sumber data | Catatan |
| --- | --- | --- |
| `/` | `site`, `ports`, `services`, `schedule`, `containers`, `industries`, `process`, `advantages`, `stats`, `legality`, `testimonials`, `faq` | 12 section |
| `/layanan` | `services` | Enam kartu berfoto, blok "Belum yakin layanan mana?" |
| `/layanan/[slug]` | `services` | `generateStaticParams` dari 6 slug, `dynamicParams = false` |
| `/jaringan` | `ports`, `map` | Filter wilayah di klien |
| `/jadwal` | `ports`, `schedule` | Filter disimpan di URL |
| `/alat-bantu` | `containers` | Kalkulator di klien |
| `/tentang` | `stats`, `legality`, `careers`, `site` | |
| `/minta-penawaran` | `services`, `ports`, `quote` | Form di klien, membaca query awal |
| `/kontak` | `site`, `faq` | Form status di klien |

Setiap route mengekspor `metadata` (judul "<Halaman> · Haluan", deskripsi satu kalimat) dengan `robots: { index: false, follow: false }`. Detail layanan memakai `generateMetadata`.

## 5. Design system

### 5.1 Token warna (`@theme`)

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `--color-sea` | `#0E6FA6` | Biru laut. Tombol utama, tautan, kartu terpilih, angka langkah. Teks di putih 5,46:1 |
| `--color-sea-light` | `#4FB0E3` | Biru muda. Hanya di latar gelap: tautan, sorotan, angka di band tinta. Di tinta 7,21:1. **Bukan** untuk teks atau garis fokus di latar terang (2,43:1 di putih) |
| `--color-ink` | `#0C1B26` | Hero overlay, band, footer, judul di area terang, tombol sekunder gelap |
| `--color-oxide` | `#B8402B` | Merah oksida. Hanya bidang kecil: kotak kicker, garis aksen, penanda terpilih. Tidak untuk tombol utama |
| `--color-oxide-light` | `#E0674F` | Merah terang di latar gelap, hanya bidang atau garis kecil |
| `--color-surface` | `#F2F5F7` | Section abu dan kartu |
| `--color-line` | `#E1E6EA` | Garis dan border |
| `--color-text` | `#3A4650` | Teks isi, 9,67:1 di putih |
| `--color-text-muted` | `#5B6770` | Teks sekunder, 5,80:1 di putih dan 5,30:1 di surface |
| `--color-text-on-ink` | `#C5D0D8` | Teks sekunder di atas tinta, 11,15:1 |
| `--color-white` | `#FFFFFF` | Latar section terang |
| `--color-logo` | `#0E6FA6` | Logo di header terang |
| `--color-logo-light` | `#FFFFFF` | Logo di footer dan latar gelap |

Tambahan yang dipakai canvas pada form: `#EAF3F9` (latar pilihan terpilih) dan `#C8D1D8` (border lingkaran langkah belum selesai). Jarak warna dari tema lain dicek di mockup. Merah oksida tidak pernah menjadi warna tombol utama.

### 5.2 Tipografi

Font: **Schibsted Grotesk** (600, 700) untuk judul dan **IBM Plex Sans** (400, 500, 600) untuk isi, tabel, dan form. Variabel CSS `--font-display` dan `--font-sans`. Angka pada tabel, jadwal, hasil kalkulator, angka perusahaan, dan kartu pencari rute memakai `font-variant-numeric: tabular-nums`. Tanpa font mono.

| Peran | Ukuran | Font |
| --- | --- | --- |
| H1 hero | `clamp(40px, 5.2vw, 72px)` / 1.04, tracking -0.03em, 700 | Schibsted Grotesk |
| H1 halaman dalam | `clamp(34px, 4.4vw, 60px)` / 1.06, tracking -0.03em, 700 | Schibsted Grotesk |
| H2 section | `clamp(28px, 3.2vw, 44px)` / 1.12, tracking -0.02em, 700 | Schibsted Grotesk |
| H2 kecil (sub-bagian, blok bantu) | `clamp(24px, 2.4vw, 32px)` / 1.15, 700 | Schibsted Grotesk |
| H3 kartu | 20 sampai 22 / 1.2, 700 | Schibsted Grotesk |
| Angka perusahaan | `clamp(34px, 3.8vw, 52px)` / 1.05, 700, tabular | Schibsted Grotesk |
| Kicker | 14, tracking 0.04em, 600, didahului kotak 10 px merah oksida | IBM Plex Sans |
| Body | 16 sampai 18 / 1.6, 400 | IBM Plex Sans |
| Kalimat pengantar halaman | `clamp(17px, 1.5vw, 20px)` / 1.55 | IBM Plex Sans |
| Label field | 13, tracking 0.03em, 600, kapital | IBM Plex Sans |
| Tombol | 16, 600 | IBM Plex Sans |

Tanpa kapital berlebih di judul.

### 5.3 Layout

- Kontainer: `max-width: 1440px`, padding sisi `clamp(20px, 5.5vw, 80px)`.
- Padding vertikal section: `clamp(48px, 6vw, 80px)`.
- Tombol: tinggi minimal 48 px (44 px di header), radius 8, border 2 px. Target sentuh minimal 44 px.
- Kartu: radius 10 sampai 14, border 1 px `line`. Foto kartu layanan 4:3 tanpa radius di dalam kartu.
- Kartu pencari rute menimpa dasar hero sebesar -72 px dengan bayangan lembut; hero diberi padding bawah tambahan 128 px agar tombol hero tidak tertutup.
- Garis fokus: `outline: 3px solid` dengan warna `--color-sea` di latar terang dan `--color-sea-light` di latar gelap, offset 2 px. **Canvas memakai `#4FB0E3` di semua latar. Di putih kontrasnya 2,43:1, kurang dari batas 3:1 untuk indikator fokus, jadi build memakai aturan di atas.**
- Breakpoint: `sm` 640, `md` 768, `lg` 1024, `xl` 1280. Tata letak mayoritas intrinsik (grid `auto-fit`, flex wrap), breakpoint hanya untuk perubahan struktural (peta menjadi ilustrasi, tabel menjadi kartu, bottom sheet).

### 5.4 Logo

- **Mark Haluan:** persegi 38 px radius 9 berwarna biru laut dengan glyph kapal dan kontainer putih (SVG ada di `Header.dc.html`, salin apa adanya), diikuti wordmark "Haluan" (Schibsted Grotesk 700, 26 px di desktop, 24 px di HP, tracking -0.02em). Ini mark brand mock Haluan.
- **Logo All Fill Dev:** salin `src/components/Logo.tsx` dan blok `.afd-logo-mark` dari `E-Commerce/kirana-parfum`, dirender sebagai mask dari `/brand/allfilldev-logo.png` dengan `currentColor`. Dipakai di baris bawah footer di samping "Tema showcase oleh". Warna: `--color-logo-light` di latar tinta.
- Lihat pertanyaan terbuka 2 untuk keputusan posisi logo All Fill Dev.

## 6. Model konten

Semua copy dan angka di situs berasal dari file berikut. Isi awalnya disalin dari canvas (teks markup dan `renderVals()`) dan dari bagian 2 storyboard.

### 6.1 Tipe

```ts
// src/lib/types.ts
export type RegionId = 'sumatra' | 'kalimantan' | 'sulawesi' | 'balint' | 'malpap'

export type Region = { id: RegionId; name: string }

export type Port = {
  id: string                 // 'makassar'
  name: string               // 'Makassar'
  region: RegionId
  transit: string            // '4 sampai 6'   (hari, tampil apa adanya)
  transitDays: [number, number]  // [4, 6]      (dipakai untuk perkiraan tiba)
  frequency: string          // '2x per minggu' | '1x per minggu' | '2 mingguan'
  route: 'Langsung' | 'Transit Makassar' | 'Transit'
  departDow: number[]        // hari berangkat, 0 = Minggu ... 6 = Sabtu
  biweekly: boolean          // true: berangkat tiap dua pekan
  closeDaysBefore: number    // 3 atau 4: tutup booking N hari sebelum berangkat
  code: string               // 'HL-MKS'
}

export type Site = {
  name: 'Haluan'
  tagline: string            // 'Muatan Anda, sampai ke pulau mana pun.'
  url: string                // 'https://temaN.allfilldev.com'
  hub: string                // 'Pelabuhan Tanjung Emas, Semarang'
  contact: {
    whatsapp: string         // '62895326422692'
    whatsappDisplay: string  // '+62 895-3264-22692'
    email: string            // 'info@allfilldev.com'
    address: string          // 'Pd. Bukit Agung No.1 Blok H, Sumurboto, Banyumanik, Semarang'
    mapsUrl: string          // 'https://maps.app.goo.gl/rhZBkKp7CNydwZQh7'
    hours: string            // 'Senin sampai Sabtu, 07.00 sampai 22.00 WIB'
    instagram: { url: string; handle: string }  // https://www.instagram.com/allfilldev, '@allfilldev'
  }
  scheduleUpdated?: string   // tanggal "diperbarui" bila ingin ditampilkan
}

export type CostStatus = 'Termasuk' | 'Opsional' | 'Dirinci di penawaran' | 'Tidak berlaku' | 'Sesuai aturan pelayaran'

export type Service = {
  slug: 'kontainer-antar-pulau' | 'freight-forwarding' | 'customs-clearance' | 'trucking' | 'project-cargo' | 'gudang-transit'
  name: string               // 'Kontainer antar pulau'
  teaser: string             // satu kalimat untuk ubin
  bullets: string[]          // 3 butir di kartu /layanan
  image: string              // '/images/layanan/svc-kontainer.webp'
  imageAlt: string
  fit: { title: string; text: string }[]       // 3 poin "Cocok untuk"
  handles: string[]          // 6 butir "Yang kami urus"
  process: { title: string; text: string }[]   // 4 langkah
  documents?: string[]       // hanya forwarding, customs, project cargo
  inclusions: { component: string; columns: { label: string; status: CostStatus }[] }  // lihat 6.5
  faq: number[]              // indeks ke faq.ts, 2 sampai 3 butir
}

export type FaqItem = { q: string; a: string }
export type Step = { no: string; title: string; text: string }
export type Industry = { icon: string; name: string }
export type Advantage = { title: string; text: string }
export type Stat = { value: number; suffix?: string; label: string; detail: string }  // 14 'tahun'; 1.200 + '+ TEUs'
export type Testimonial = { quote: string; name: string; role: string; avatar: string }
export type ContainerSpec = { type: '20 ft' | '40 ft' | '40 ft HC'; inner: string; volume: string; maxLoad: string }
export type Job = { title: string; place: string }
```

### 6.2 File konten

| File | Isi | Sumber |
| --- | --- | --- |
| `site.ts` | Tipe `Site` | Bagian "Build" skill showcase. `url` diisi setelah nomor tema ditentukan |
| `ports.ts` | 5 wilayah dan 16 pelabuhan | `PORTS` dan `REGS` di `Main.dc.html` (identik dengan storyboard 2.1) |
| `schedule.ts` | `noSailing` (daftar tanggal tanpa keberangkatan), `epoch` (patokan paritas dua mingguan), `weeksAhead` (4) | `NOSAIL` dan `EPOCH` di canvas: saat ini `['2026-12-25', '2026-12-31', '2027-01-01']` dan `2026-12-14` |
| `containers.ts` | 3 tipe kontainer dengan catatan "Bervariasi per pelayaran dan pemilik kontainer" | Storyboard 2.3 dan `AlatBantu.dc.html` |
| `industries.ts` | 8 sektor dengan nama ikon | `INDS` dan `ICONS` di `Main.dc.html` |
| `advantages.ts` | 4 keunggulan | `Main.dc.html` |
| `stats.ts` | 4 angka | `Main.dc.html` dan `Tentang.dc.html` |
| `legality.ts` | 4 placeholder legalitas | Keputusan Alan catatan 1: tanpa nama asosiasi asli. "Anggota asosiasi pelayaran nasional", "Anggota asosiasi forwarder", "Izin PPJK", "Sistem manajemen mutu ISO 9001" |
| `testimonials.ts` | 3 testimoni fiktif | `Main.dc.html` (Dimas Prakoso, Ratna Wulandari, Anton Susilo) |
| `faq.ts` | 6 pertanyaan | `Main.dc.html` dan storyboard 2.7 |
| `process.ts` | 6 langkah cara kerja | `Main.dc.html` dan storyboard bagian 8 |
| `careers.ts` | 3 posisi contoh | `Tentang.dc.html` |
| `services.ts` | 6 layanan | `Layanan.dc.html`, `Detail.dc.html`, dan bagian 6.5 |
| `map.ts` | Data peta dari `haluan-map-geo.json` | Bagian 8.1 |
| `quote.ts` | Opsi form (nama layanan, tipe muatan, batas berat) | `MintaPenawaran.dc.html` |

### 6.3 Aturan isi yang harus dijaga (hasil keputusan)

- **Legalitas:** tanpa nama asosiasi asli (INSA, ALFI/ILFA) dan tanpa logo. Teks saja. Diberi label "Legalitas (contoh)" di Beranda.
- **Foto:** kontainer berwarna natural, tanpa logo atau teks. Kapal tanpa nama dan logo. Tidak ada wordmark HALUAN pada truk dan gudang.
- **Contoh diberi label:** nama klien, angka perusahaan, jadwal, dan legalitas ditandai contoh ("Angka perusahaan adalah contoh", "(contoh)"). Footer: "Nama klien, angka, jadwal, dan legalitas di situs ini adalah contoh."
- **Tanpa harga.** Tidak ada angka rupiah di situs. Teks "Harga dirinci di penawaran."
- **Transit adalah perkiraan:** selalu diberi catatan "Perkiraan, dapat berubah. Konfirmasi ke tim kami."
- **Spesifikasi kontainer:** semua tipe diberi catatan "Bervariasi per pelayaran dan pemilik kontainer", dan muatan maksimal 20 ft ditampilkan sebagai rentang 21,7 sampai 28,2 ton.
- Sapaan "Anda" di seluruh situs. Tidak ada tanda seru, kata "murah", "promo", atau "diskon".
- Tidak ada em dash di teks mana pun.
- Hub operasional "Pelabuhan Tanjung Emas, Semarang" ditulis sebagai teks. Alamat di situs adalah alamat All Fill Dev.

### 6.4 Data pelabuhan (ringkas, nilai lengkap di `ports.ts`)

Wilayah (urutan chip): Sumatra, Kalimantan, Sulawesi, Bali dan Nusa Tenggara, Maluku dan Papua.

| Pelabuhan | Wilayah | Transit (hari) | Frekuensi | Rute | Hari berangkat | Dua mingguan | Tutup booking | Kode |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Belawan | Sumatra | 8 sampai 10 | 1x per minggu | Langsung | Kamis | Tidak | 3 hari | HL-BLW |
| Palembang | Sumatra | 5 sampai 7 | 1x per minggu | Langsung | Rabu | Tidak | 3 hari | HL-PLM |
| Panjang | Sumatra | 3 sampai 4 | 1x per minggu | Langsung | Selasa | Tidak | 3 hari | HL-PJG |
| Banjarmasin | Kalimantan | 3 sampai 4 | 2x per minggu | Langsung | Selasa dan Jumat | Tidak | 3 hari | HL-BDJ |
| Pontianak | Kalimantan | 4 sampai 5 | 1x per minggu | Langsung | Senin | Tidak | 3 hari | HL-PNK |
| Balikpapan | Kalimantan | 4 sampai 5 | 1x per minggu | Langsung | Rabu | Tidak | 3 hari | HL-BPN |
| Makassar | Sulawesi | 4 sampai 6 | 2x per minggu | Langsung | Senin dan Kamis | Tidak | 3 hari | HL-MKS |
| Kendari | Sulawesi | 7 sampai 9 | 1x per minggu | Transit Makassar | Jumat | Tidak | 3 hari | HL-KDI |
| Palu | Sulawesi | 8 sampai 10 | 1x per minggu | Transit Makassar | Selasa | Tidak | 3 hari | HL-PLU |
| Bitung | Sulawesi | 9 sampai 11 | 2 mingguan | Transit Makassar | Kamis | Ya | 4 hari | HL-BIT |
| Benoa | Bali dan Nusa Tenggara | 3 sampai 4 | 1x per minggu | Langsung | Selasa | Tidak | 3 hari | HL-BNO |
| Lembar | Bali dan Nusa Tenggara | 4 sampai 5 | 1x per minggu | Langsung | Rabu | Tidak | 3 hari | HL-LMB |
| Kupang | Bali dan Nusa Tenggara | 6 sampai 8 | 2 mingguan | Transit | Jumat | Ya | 4 hari | HL-KOE |
| Ambon | Maluku dan Papua | 9 sampai 11 | 2 mingguan | Transit Makassar | Senin | Ya | 4 hari | HL-AMQ |
| Sorong | Maluku dan Papua | 11 sampai 14 | 2 mingguan | Transit Makassar | Selasa | Ya | 4 hari | HL-SOQ |
| Jayapura | Maluku dan Papua | 13 sampai 16 | 2 mingguan | Transit Makassar | Rabu | Ya | 4 hari | HL-DJJ |

`departDow` memakai angka JavaScript (Minggu 0): Senin 1, Selasa 2, Rabu 3, Kamis 4, Jumat 5. Bila ada selisih dengan `PORTS` di `Main.dc.html`, canvas yang benar.

### 6.5 Layanan dan halaman detail

Canvas hanya menulis penuh satu halaman detail: **Kontainer antar pulau** (`Detail.dc.html`). Lima layanan lain memakai struktur yang sama dan **isinya ditulis saat build** dengan aturan berikut:

- Struktur section detail (urutan tetap): hero kecil, Cocok untuk (3 kartu), Yang kami urus (6 butir), Proses (4 langkah), Dokumen yang dibutuhkan (hanya Freight forwarding, Customs clearance, Project cargo), Termasuk dan belum termasuk (tabel), Pertanyaan tentang layanan ini (2 sampai 3 butir dari `faq.ts`).
- Kolom samping (di desktop): kartu "Perlu penawaran untuk layanan ini?" dengan tombol "Minta penawaran" (membawa `?layanan=<nama layanan>`) dan "Hitung volume muatan" (ke `/alat-bantu`).
- Setiap butir ditulis 1 kalimat, dengan pola dan nada sama dengan `Detail.dc.html`. Tanpa harga.
- Tabel "Termasuk dan belum termasuk" memakai komponen dan status dari storyboard 2.6. Pilih hanya baris yang relevan (5 sampai 9 baris) dan hanya empat label status yang ada di sana ditambah "Sesuai aturan pelayaran". Kolom:

| Layanan | Kolom tabel |
| --- | --- |
| Kontainer antar pulau | FCL antar pulau, LCL antar pulau (persis seperti `Detail.dc.html`) |
| Freight forwarding ekspor-impor | Ekspor-impor |
| Customs clearance (PPJK) | Ekspor-impor (baris customs diberi penekanan) |
| Trucking first dan last mile | Satu kolom "Trucking" dengan baris relevan (trucking, stuffing dan lashing, penumpukan, asuransi) |
| Project cargo | Project cargo |
| Gudang transit | Satu kolom "Gudang transit" dengan baris relevan (penumpukan, stuffing dan lashing, konsolidasi LCL, trucking) |

- Bahan awal per layanan (diambil dari `parts.py` canvas, tulis ulang jadi `handles` dan `bullets`):

| Layanan | Teaser (ubin) | Butir awal |
| --- | --- | --- |
| Kontainer antar pulau | FCL dan LCL dari Tanjung Emas ke 16 pelabuhan, dengan keberangkatan rutin tiap pekan. | Booking ruang kapal FCL dan LCL; stuffing dan lashing; dokumen pengapalan (BL, packing list) |
| Freight forwarding ekspor-impor | Booking, dokumen pengapalan, dan koordinasi mitra pelayaran internasional. | Koordinasi mitra pelayaran; dokumen ekspor dan impor; pemantauan jadwal |
| Customs clearance (PPJK) | Pengurusan dokumen kepabeanan ekspor dan impor oleh tim PPJK kami. | Pengurusan PIB dan PEB; pengecekan kode HS dan dokumen; koordinasi dengan bea cukai |
| Trucking first dan last mile | Jemput dari gudang Anda, antar sampai alamat akhir di pulau tujuan. | Jemput dari gudang pengirim; antar ke alamat tujuan akhir; armada sesuai ukuran kontainer |
| Project cargo | Alat berat dan muatan besar: survei, rencana muat, lashing, dan pengawalan. | Survei lokasi dan rencana muat; lashing dan pengamanan muatan; izin angkut dan pengawalan darat |
| Gudang transit | Penumpukan dan stuffing di dekat pelabuhan sebelum kapal berangkat. | Penumpukan sementara; stuffing ke kontainer; konsolidasi LCL |

- Foto hero halaman detail memakai foto layanan itu sendiri (`svc-*.webp`), rasio 4:3 seperti ubin.
- Bila tidak ada yang berubah dari layanan lain, jangan menambah fitur: jangan menulis klaim di luar isi storyboard (misalnya jumlah armada atau nama pelayaran).

## 7. Spesifikasi halaman

Kolom "Motion" merujuk ke bagian di `Storyboard-Motion-Haluan.md`. Kolom "Canvas" adalah artboard acuan.

### 7.1 Beranda (`/`), canvas `Main.dc.html` (d1) dan `Beranda2.dc.html` (d2), HP `M-Main1`, `M-Main2`, `M-Main3`

| No | Section | Komponen | Latar | Isi pokok | Canvas | Motion |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Hero C | `Hero` | tinta | Foto `hero-yard` dengan lapisan tinta dari kiri, kicker "Pelayaran dan freight forwarding, Semarang", H1 tagline, dua baris pendukung, tombol "Minta penawaran" (putih) dan "Lihat rute" (garis putih, gulir halus ke `#rute`). Header dengan bar utilitas di atas. Tanpa garis rute dekoratif | `Main` | 2, 4 B01 |
| 2 | Pencari rute | `RouteFinder` | kartu putih menimpa hero | Lihat 8.5 | `Main` | 4 B02 |
| 3 | Layanan | `ServicesGrid` | putih | Kicker, H2 "Satu pintu, dari gudang sampai dermaga.", 6 ubin berfoto 4:3 dengan nama, satu kalimat, "Lihat layanan" | `Main` | 4 B03 |
| 4 | Jaringan | `NetworkBand` | tinta | Kicker, H2 "Dari Tanjung Emas ke enam belas pelabuhan.", kalimat, tombol "Lihat jaringan lengkap", peta SVG mode band (statis) | `Beranda2` | 4 B04 |
| 5 | Jadwal terdekat | `NextDepartures` | surface | Kicker, H2 "Jadwal jelas, kabar jelas.", tabel lima keberangkatan (lihat 8.2), catatan "Jadwal perkiraan, dapat berubah. Konfirmasi ke tim kami sebelum booking.", tautan "Lihat semua jadwal" | `Beranda2` | 4 B05 |
| 6 | Alat bantu | `Tools` | putih | H2 "Hitung dulu, minta penawaran kemudian.", dua kartu: Kalkulator volume (CBM) dan Spesifikasi kontainer | `Beranda2` | 4 B06 |
| 7 | Industri | `Industries` | surface | H2 "Untuk sektor yang bergantung pada pengiriman antar pulau.", 8 sektor dengan ikon (4 kolom desktop, 2 kolom HP) | `Beranda2` | 4 B07 |
| 8 | Cara kerja | `Process` | putih | H2 "Enam langkah, satu tim yang mengawal.", 6 langkah bergaris atas biru laut dan bernomor | `Beranda2` | 4 B08 |
| 9 | Keunggulan dan angka | `Advantages`, `Stats` | surface lalu tinta | H2 "Kenapa memilih Haluan.", 4 keunggulan, baris "Legalitas (contoh)" dengan 4 teks bertanda centang; band tinta dengan 4 angka dan "Angka perusahaan adalah contoh." | `Beranda2` | 4 B09 |
| 10 | Klien dan testimoni | `Testimonials` | putih | H2 "Dipercaya untuk muatan yang tidak boleh terlambat.", 3 kartu kutipan dengan avatar bulat 56 px, baris nama klien contoh (teks) | `Beranda2` | 4 B10 |
| 11 | FAQ | `Faq` | putih | Kolom kiri H2 dan "Tanya tim kami", kolom kanan 6 pertanyaan, satu terbuka sejak awal, ikon plus berputar saat buka | `Beranda2` | 4 B11 |
| 12 | CTA penutup | `ClosingCta` | foto + tinta 72% | Foto `cta-senja`, H2 "Ceritakan muatan Anda, kami hitung rutenya.", kalimat, tombol "Minta penawaran" dan "Chat WhatsApp" | `Beranda2` | 4 B12 |

Setelah section 12: `Footer`, lalu `ShowcaseCTA`.

Catatan HP (`M-Main1` sampai `M-Main3`): hero satu kolom dengan dua CTA bertumpuk; pencari rute memakai bottom sheet untuk memilih tujuan; peta band menjadi ilustrasi; tabel jadwal terdekat menjadi kartu baris; industri dua kolom; langkah cara kerja satu kolom.

### 7.2 Layanan (`/layanan`), canvas `Layanan.dc.html`

| No | Section | Isi |
| --- | --- | --- |
| 1 | Kepala (surface) | Breadcrumb, H1 "Satu pintu, dari gudang sampai dermaga.", kalimat "Enam layanan untuk muatan antar pulau dan ekspor-impor, dari satu tim." |
| 2 | Enam kartu | Grid `auto-fit` minimal 300 px. Setiap kartu: foto 4:3, nama, satu kalimat, 3 butir bertanda kotak biru, "Lihat layanan". Link ke `/layanan/<slug>` |
| 3 | Blok bantu | Panel surface: H2 "Belum yakin layanan mana yang Anda butuhkan?", kalimat, tombol "Tanya tim kami" (WhatsApp dengan pesan terisi) |
| 4 | CTA | `CtaBand` |

### 7.3 Detail layanan (`/layanan/[slug]`), canvas `Detail.dc.html`, HP `M-Detail.dc.html`

Struktur dan isi di bagian 6.5. Tambahan:

- Hero kecil: breadcrumb (Beranda / Layanan / nama), H1 nama layanan, satu kalimat, foto di kanan.
- Kolom utama dan kolom samping di desktop (samping menempel). Di HP kolom samping turun di bawah hero.
- **Bar pesan menempel di HP** (hanya halaman ini): tombol "Minta penawaran" selebar layar di bawah. Tampil setelah hero lewat, hilang saat bagian Pertanyaan tentang layanan atau CTA penutup terlihat. ShowcaseCTA naik setinggi bar saat bar tampil (storyboard 3.3, motion bagian 3).
- Section akhir: `CtaBand` dan `Footer`.

### 7.4 Jaringan (`/jaringan`), canvas `Jaringan.dc.html`, HP `M-Jaringan.dc.html`

| No | Section | Isi |
| --- | --- | --- |
| 1 | Kepala | Breadcrumb, H1 "Dari Tanjung Emas ke enam belas pelabuhan.", kalimat |
| 2 | Peta dan chip | Chip wilayah (Semua, Sumatra, Kalimantan, Sulawesi, Bali dan Nusa Tenggara, Maluku dan Papua). Peta mode live: hub Semarang berpin besar merah oksida, rute melengkung ke 16 pelabuhan, pin dapat diklik. Panel samping: nama, wilayah, transit, frekuensi, rute, tombol "Minta penawaran ke {pelabuhan}" dan "Lihat jadwal" |
| 3 | Daftar pelabuhan | H2 "16 pelabuhan tujuan (contoh).", tabel (desktop) atau kartu baris (HP): nama, wilayah, transit, frekuensi, rute, dua tombol kecil. Terfilter oleh chip |
| 4 | CTA | `CtaBand` |

HP: peta adalah ilustrasi non-interaktif, chip bisa digeser, tidak ada panel samping. Tanpa JavaScript: tabel statis seluruh pelabuhan tetap terbaca. Lihat 8.1 untuk peta.

### 7.5 Jadwal (`/jadwal`), canvas `Jadwal.dc.html`, HP `M-Jadwal.dc.html`

Kepala dengan H1 "Jadwal jelas, kabar jelas." dan catatan tetap di atas tabel "Jadwal perkiraan, konfirmasi ke tim kami sebelum booking", filter (chip wilayah dan pilihan tujuan), tabel 4 pekan ke depan (kolom: Rute dengan kode, Berangkat, Tutup booking, Perkiraan tiba, aksi "Minta penawaran" yang membawa tujuan), jumlah hasil, empty state "Belum ada keberangkatan untuk pilihan ini" dengan tombol "Hapus filter" dan "Tanya tim kami". Filter tersimpan di URL (`?wilayah=` dan `?tujuan=`). Aturan hitung di 8.2.

### 7.6 Alat bantu (`/alat-bantu`), canvas `AlatBantu.dc.html`, HP `M-AlatBantu.dc.html`

Dua bagian: H2 "Berapa CBM muatan Anda?" (kalkulator, 8.3) dan H2 "Tiga tipe kontainer umum." (tabel spesifikasi dengan catatan "Bervariasi per pelayaran dan pemilik kontainer"). Tanpa JavaScript: rumus tertulis dan tabel spesifikasi tetap tampil.

### 7.7 Tentang (`/tentang`), canvas `Tentang.dc.html`

| No | Section | Isi |
| --- | --- | --- |
| 1 | Kepala | H1 "Mengawal muatan antar pulau sejak Tanjung Emas.", kalimat |
| 2 | Cerita kami | H2 "Dari satu dermaga ke enam belas pelabuhan.", paragraf, foto `kantor-semarang` (4:3), 4 angka perusahaan (band tinta) |
| 3 | Legalitas | H2 "Legalitas yang dapat Anda periksa.", 4 kartu bertanda perisai (teks placeholder) |
| 4 | Tim pimpinan | H2 "Orang yang mengawal muatan Anda.", 3 potret 4:5 dengan nama dan jabatan (Direktur Utama, Direktur Operasional, Kepala Kepabeanan) |
| 5 | Hub dan alamat | H2 "Hub di Pelabuhan Tanjung Emas.", alamat All Fill Dev dan teks hub, tautan peta |
| 6 | Karier | H2 "Bergabung dengan tim kami.", 3 posisi contoh (teks), "Kirim CV ke info@allfilldev.com" |
| 7 | CTA | `CtaBand` |

Nama tiga orang pimpinan dan teks lengkap ada di `Tentang.dc.html`. Salin persis.

### 7.8 Minta penawaran (`/minta-penawaran`) dan Kontak (`/kontak`)

**Minta penawaran,** canvas `MintaPenawaran.dc.html` dan `M-MintaPenawaran.dc.html`: kepala (breadcrumb, H1 "Ceritakan muatan Anda, kami hitung rutenya.", kalimat), kartu form besar di kiri (stepper empat langkah, isi langkah, tombol navigasi), kolom samping "Yang perlu Anda siapkan". Spesifikasi lengkap di 8.4.

**Kontak,** canvas `Kontak.dc.html`: H1 "Hubungi tim Haluan.", kartu kontak (WhatsApp, email, alamat, jam, Instagram, tautan peta, hub operasional), blok "Tanya status kiriman" (`id="status"`, 8.6), FAQ lengkap 6 pertanyaan.

### 7.9 Responsif halaman tanpa artboard HP

Layanan, Tentang, dan Kontak: grid menjadi satu kolom di bawah 768 px, foto selalu di atas teks, tabel menjadi kartu baris bila lebih dari tiga kolom, H1 memakai ukuran `clamp` di tabel 5.2. Tombol bertumpuk dan selebar kontainer.

## 8. Perilaku

### 8.1 Peta Indonesia (SVG buatan sendiri)

- Sumber: `haluan-map-geo.json` dari Natural Earth lowres yang disederhanakan. Isi: `W` 960, `H` 360 (ukuran `viewBox`), `ina` (13 potongan path Indonesia), `oth` (8 potongan path negara tetangga), dan `ports` (17 titik `[x, y]` untuk `semarang` dan 16 pelabuhan, diberi kunci `id` pelabuhan).
- Digambar sebagai satu `<svg viewBox="0 0 960 360">` dengan `role="img"` dan `aria-label="Peta sederhana rute dari Semarang ke 16 pelabuhan tujuan"`.
- Warna: mode band (latar tinta) daratan `#1B3A4D`, negara lain `#132D3D`, rute dan pin biru muda; mode live (latar terang) daratan `#D5DFE6`, negara lain `#E7EDF1`, rute biru laut, pin putih bergaris biru laut.
- **Rute** adalah kurva kuadrat dari hub ke pelabuhan, melengkung ke atas:

```ts
// lib/map.ts
export function routePath([x0, y0]: [number, number], [x1, y1]: [number, number]): string {
  const dx = x1 - x0, dy = y1 - y0
  const dist = Math.hypot(dx, dy)
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2
  let nx = -dy / dist, ny = dx / dist
  if (ny > 0) { nx = -nx; ny = -ny }          // lengkung ke atas
  const off = 0.2 * dist
  return `M${x0.toFixed(1)},${y0.toFixed(1)}Q${(mx + nx * off).toFixed(1)},${(my + ny * off).toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)}`
}
```

- Setiap path rute diberi `pathLength="1"` dan `stroke-dasharray="1"` agar dapat digambar dengan `stroke-dashoffset` (motion B04 dan Jaringan).
- **Mode live** (Jaringan, desktop): rute dan pin dikelompokkan per wilayah. Chip wilayah mengubah opacity kelompok (1 untuk terpilih, 0.2 untuk lainnya). Pin terpilih mendapat cincin merah oksida dan label nama. Area klik pin berupa lingkaran transparan berjari-jari 16. Hub Semarang selalu terlihat (titik merah oksida berjari-jari 9, label "Semarang").
- **HP:** peta hanya ilustrasi non-interaktif tanpa pin yang dapat diklik. Pemilihan lewat chip dan daftar.

### 8.2 Jadwal keberangkatan

Jadwal **dihitung di browser dari pola mingguan**, supaya demo tidak kedaluwarsa. Port dari fungsi `deps` dan `rowOf` di canvas:

```ts
// lib/schedule.ts
export function departures(p: Port, weeks: number, cfg: ScheduleConfig, today = new Date()): Date[] {
  const t0 = new Date(today); t0.setHours(0, 0, 0, 0)
  const out: Date[] = []
  for (let i = 0; i < weeks * 7; i++) {
    const d = addDays(t0, i)
    if (!p.departDow.includes(d.getDay())) continue
    if (p.biweekly) {
      const wk = Math.floor((d.getTime() - cfg.epoch.getTime()) / 604_800_000)
      if (((wk % 2) + 2) % 2 !== 0) continue
    }
    if (cfg.noSailing.includes(iso(d))) continue
    out.push(d)
  }
  return out
}

export function rowOf(p: Port, d: Date): ScheduleRow {
  return {
    key: p.code + iso(d), t: d.getTime(), code: p.code, port: p.name, region: regionName(p.region),
    dep: fmt(d),                                   // 'Sen, 15 Des'
    close: fmt(addDays(d, -p.closeDaysBefore)),    // tutup booking
    arr: rng(addDays(d, p.transitDays[0]), addDays(d, p.transitDays[1])),  // '19 sampai 21 Des'
    pid: p.id,
  }
}
```

Pemformat tanggal: `fmt` = singkatan hari (Min Sen Sel Rab Kam Jum Sab) + tanggal + singkatan bulan (Jan Feb Mar Apr Mei Jun Jul Agu Sep Okt Nov Des). `rng` menulis "15 sampai 18 Des" bila bulan sama, atau "28 Des sampai 3 Jan" bila beda bulan. Pakai tanggal lokal perangkat.

- **Pencari rute:** keberangkatan terdekat = `departures(port, 8)[0]`, atau "Belum terjadwal" bila kosong.
- **Beranda "Jadwal terdekat":** gabungan `departures(port, 2)` semua pelabuhan, diurutkan menurut `t`, ambil 5 pertama.
- **Halaman Jadwal:** `departures(port, 4)` (4 pekan) untuk pelabuhan yang lolos filter, diurutkan menurut `t`.
- **Render:** tabel dihitung di klien setelah hidrasi (`useEffect`), supaya tidak terjadi hydration mismatch. Server merender kerangka statis berisi tabel pelabuhan (pola jadwal: hari berangkat, frekuensi) yang sama dengan keadaan tanpa JavaScript.
- **Perhatian:** `noSailing` dan `epoch` adalah data contoh. `noSailing` saat ini hanya mencakup akhir Desember 2026 sampai awal Januari 2027 dan harus diperbarui klien. `epoch` menentukan pekan mana yang menjadi pekan keberangkatan untuk pelabuhan dua mingguan.

### 8.3 Kalkulator volume (CBM), `lib/cbm.ts`

Port dari `AlatBantu.dc.html`:

- Baris muatan: panjang, lebar, tinggi (cm), jumlah koli, berat per koli (kg, opsional). Maksimal 5 baris. Baris awal: 60 x 50 x 40, 50 koli, 25 kg. Menghapus satu-satunya baris mengosongkan baris, bukan menghilangkannya.
- Angka diparse dengan koma atau titik desimal; nilai tidak valid atau 0 dihitung 0.
- `cbm = sum( (p x l x t / 1.000.000) x jumlah )`, `kg = sum(berat x jumlah)`, `ton = kg / 1000`.
- **Hasil W/M:** tagihan = yang lebih besar antara CBM dan ton (1 CBM dianggap setara 1 ton). Tampil sebagai "{x} CBM" atau "{x} ton", format `id-ID` satu desimal. Catatan tetap: "Tarif LCL umumnya memakai angka yang lebih besar antara CBM dan ton (1 CBM dianggap setara 1 ton). Contoh: 4,2 CBM dan 2,8 ton ditagih sebagai 4,2."
- **Batang persentase:** `min(100, round(cbm / 33 x 100))` persen terhadap kontainer 20 ft (sekitar 33 CBM).
- **Saran:** di atas 33 CBM: "Volume melewati kapasitas sekitar satu kontainer 20 ft. Bandingkan dengan FCL 20 ft atau 40 ft, atau tanya tim kami." Antara 12 dan 33 CBM: "Mulai belasan CBM, FCL 20 ft biasanya layak dibandingkan. Ini patokan umum, bukan janji."
- Hasil kosong atau 0: kartu hasil tidak tampil, diganti pesan singkat.
- Tombol "Minta penawaran LCL {x} CBM" menuju `/minta-penawaran?layanan=Kontainer%20antar%20pulau&muatan=lcl&cbm=<x>&berat=<kg>`. Tidak ada harga.
- Contoh uji: 60 x 50 x 40, 50 koli, 25 kg = **6,0 CBM, 1.250 kg, ditagih 6,0 CBM, sekitar 18% dari 20 ft** (alur B storyboard).

### 8.4 Form Minta penawaran

Empat langkah bernama: **Rute dan layanan**, **Muatan**, **Perusahaan dan kontak**, **Tinjau**, lalu layar setelah kirim. State disimpan di komponen (tanpa sessionStorage). Data tidak dikirim ke server mana pun.

**Query awal** (dibaca sekali saat dibuka, hanya nilai awal, bukan kunci): `tujuan` (id pelabuhan), `dari` (`pencari`, tidak dipakai di UI), `layanan` (nama layanan), `muatan` (`fcl20` | `fcl40` | `lcl` | `project`), `cbm`, `berat`.

| Langkah | Field | Wajib |
| --- | --- | --- |
| 1 | Pelabuhan asal: Semarang (Tanjung Emas) atau "Pelabuhan lain" dengan teks bebas | Ya (teks bebas wajib bila "Pelabuhan lain") |
| | Pelabuhan tujuan: 16 pelabuhan, "Luar negeri" (negara dan pelabuhan teks bebas), atau "Pelabuhan lain" (teks bebas). Default Makassar | Ya |
| | Jenis layanan: 6 kartu pilihan | Ya |
| 2 | Jenis muatan: FCL 20 ft, FCL 40 ft atau 40 ft HC, LCL (dalam CBM), Project cargo. Default FCL 40 ft atau 40 ft HC | Ya |
| | FCL: jumlah kontainer (default 2). LCL: volume CBM. Project cargo: jenis kargo, jumlah unit, dimensi per unit (P x L x T, m), berat per unit (ton), perlu alat bongkar di tujuan (belum tahu, ya, tidak), centang "Dimensi belum final, ini estimasi" | Ya sesuai jenis |
| | Komoditas | Ya |
| | Perkiraan berat (kg): per kontainer untuk FCL, total untuk LCL. Tidak ada untuk project cargo | Ya (kecuali project cargo) |
| | Perkiraan tanggal muat (kontrol tanggal, tidak boleh lampau) | Tidak |
| 3 | Perlu trucking (belum tahu, ya, tidak), perlu customs (belum tahu, ya, tidak) | Tidak (default "Belum tahu") |
| | Nama perusahaan, nama PIC | Ya |
| | Nomor WhatsApp (minimal 9 digit) | Ya |
| | Catatan | Tidak |

**Perilaku:**
- Tombol "Lanjut" nonaktif sampai isian wajib langkah itu lengkap. Di langkah 3 labelnya "Tinjau pesan".
- Memilih tujuan yang rutenya bukan "Langsung" menampilkan catatan: "Rute ke {pelabuhan}: {rute huruf kecil}. Perkiraan transit {transit} hari."
- Memilih "Luar negeri" menampilkan catatan "Pelayaran internasional kami jalankan lewat mitra."
- Memilih customs "Ya" menampilkan "Anda belum perlu menyiapkan semua dokumen, kami bantu setelah pesan terkirim."
- **Pembatas berat** (angka tidak pernah diubah diam-diam; lanjut ditahan):
  - FCL 20 ft: di atas 28.200 kg per kontainer menampilkan "20 ft maksimal sekitar 28,2 ton (bervariasi per pelayaran). Tambah kontainer atau tanya tim kami." dan menahan lanjut.
  - FCL 40 ft atau 40 ft HC: di atas 26.500 kg menampilkan "40 ft HC maksimal sekitar 26,5 ton. Tambah kontainer atau tanya tim kami." dan menahan lanjut.
  - LCL di atas 33 CBM: saran "Volume LCL di atas sekitar 33 CBM. Bandingkan dengan FCL, atau tanya tim kami." (tidak menahan).
  - Project cargo: catatan "Tim kami akan memeriksa dimensi dan berat." tanpa batas berat.
- Langkah Tinjau: pratinjau pesan apa adanya di dalam blok `pre`, catatan "Belum ada harga di sini. Tim kami membalas dengan penawaran lewat WhatsApp.", tombol "Kirim lewat WhatsApp" (`<a target="_blank" rel="noopener">`, klik juga mengubah state ke "terkirim") dan "Ubah data".
- Setelah kirim: "Pesan sudah terbuka di WhatsApp." "Selanjutnya tim kami membalas dengan penawaran. Situs ini tidak menyimpan status pesanan." Tautan "Lihat jadwal {tujuan}" dan tombol "Ubah data". Untuk project cargo, tambah kalimat dari storyboard C6: "Untuk project cargo, biasanya kami jadwalkan survei dan kirim rencana muat sebelum penawaran akhir."

**Penyusun pesan** (`lib/whatsapp.ts`):

```ts
export function buildQuoteMessage(a: QuoteAnswers): string
export function waUrl(phone: string, text: string): string   // https://wa.me/<phone>?text=<encodeURIComponent(text)>
```

Format pesan (baris dengan isi kosong dihapus, baris `Catatan` hanya bila diisi):

```text
Halo Haluan, saya ingin minta penawaran.

Perusahaan: <perusahaan>
PIC: <pic>, <wa>
Rute: <asal> ke <tujuan>
Layanan: <nama layanan>
Muatan: <FCL 20 ft, N kontainer | FCL 40 ft atau 40 ft HC, N kontainer | LCL, X CBM | Project cargo, N unit <jenis>>
Komoditas: <komoditas>
Perkiraan berat: <berat dalam format id-ID> kg[ per kontainer]
Perkiraan tanggal muat: <tanggal | belum ditentukan>
Trucking: <Ya | Tidak | Belum tahu>
Customs: <Ya | Tidak | Belum tahu>
Catatan: <catatan>
```

Untuk project cargo, baris "Perkiraan berat" diganti tiga baris: `Dimensi per unit: <P x L x T> m[ (estimasi)]`, `Berat per unit: <n> ton`, `Alat bongkar di tujuan: <Ya | Tidak | Belum tahu>`. Tujuan luar negeri ditulis "<pelabuhan>, <negara>". Teks pesan di pratinjau **harus sama persis** dengan teks yang ada di URL WhatsApp.

### 8.5 Pencari rute (di bawah hero)

- **Isian:** satu pilihan "Tujuan" (daftar dikelompokkan per wilayah dengan `<optgroup>`). Asal tetap "Semarang (Tanjung Emas)". Di HP pilihan dibuka lewat bottom sheet.
- **Hasil (kartu):** nama pelabuhan, lencana wilayah, tiga statistik (TRANSIT, FREKUENSI, RUTE), baris "Keberangkatan terdekat: {tanggal}" (8.2), tombol "Minta penawaran ke {pelabuhan}" (ke `/minta-penawaran?tujuan=<id>&dari=pencari`), tombol "Lihat jadwal {pelabuhan}" (ke `/jadwal?tujuan=<id>`), catatan "Perkiraan, dapat berubah. Konfirmasi ke tim kami."
- **Status:**

| Status | Tampil |
| --- | --- |
| R0 awal | Makassar sudah terpilih, hasil langsung tampil. Tidak ada keadaan kosong |
| R1 | Pilih tujuan lain: kartu hasil berganti dengan crossfade |
| R2 | Tautan "Tujuan lain? Tanya tim kami" ke WhatsApp dengan pesan "Halo Haluan, tujuan saya belum ada di daftar. Bisa dibantu?" |
| R3 | Tanpa JavaScript: pencari diganti tabel statis seluruh pelabuhan |

### 8.6 Form Tanya status kiriman

Di `/kontak#status`, juga ditautkan dari bar utilitas dan footer. Isian: jenis nomor (segmented: No. BL atau No. booking), nomor (minimal 5 karakter huruf dan angka, wajib), nama perusahaan (opsional), nomor WhatsApp (opsional). Tinjau singkat, lalu "Kirim lewat WhatsApp" ke admin. Teks di bawah form: "Situs ini tidak menampilkan posisi kapal. Tim kami membalas status kiriman lewat WhatsApp."

Pesan: `Halo Haluan, saya ingin menanyakan status kiriman. No. BL: <nomor>. Perusahaan: <nama>.` (untuk jenis booking: "No. booking"). Bila nama kosong, bagian "Perusahaan" dihilangkan.

## 9. Komponen global

| Komponen | Spesifikasi |
| --- | --- |
| `Header` | Bar utilitas 36 px tinta (nomor WhatsApp, jam, tautan "Tanya status kiriman" biru muda), bar utama 76 px putih dengan garis bawah (mark dan wordmark, nav 7 item: Beranda, Layanan, Jaringan, Jadwal, Alat bantu, Tentang, Kontak, tombol "Minta penawaran"). Link aktif bergaris bawah 3 px biru laut. Selalu menempel di atas (tidak disembunyikan saat scroll) |
| `Header` HP | 64 px: mark dan wordmark, tombol "Minta penawaran" (44 px), tombol menu 44 px. Bar utilitas tidak tampil |
| `MobileMenu` | Panel dari kanan berisi 7 link, tombol "Minta penawaran" dan kontak. Detail di storyboard motion bagian 3 |
| `Footer` | Tinta. Kolom: brand dan tagline, Layanan (6 link), Perusahaan (Jaringan, Jadwal, Alat bantu, Tentang dan karier, Tanya status kiriman), Kontak (WhatsApp, email, alamat All Fill Dev, hub operasional, jam, Instagram). Baris bawah: "© 2026 Haluan. Nama klien, angka, jadwal, dan legalitas di situs ini adalah contoh." dan "Tema showcase oleh" dengan logo All Fill Dev |
| `CtaBand` | Band tinta: H2 "Ceritakan muatan Anda, kami hitung rutenya.", kalimat "Harga dirinci di penawaran. Tim kami membalas lewat WhatsApp.", tombol "Minta penawaran" dan "Chat WhatsApp" |
| `ShowcaseCTA` | Salin dari `E-Commerce/bingkis-hampers/src/components/ShowcaseCTA.tsx`, render setelah `<Footer />`, tambahkan keyframes `wa-ring`. Pesan prefill sama dengan allfilldev.com. Satu-satunya tombol WhatsApp melayang. Naik saat `StickyBar` tampil |
| `StickyBar` | Bar HP di Detail layanan (7.3) |
| `Reveal`, `HeroImage`, `CountUp` | Spesifikasi di storyboard motion bagian 1 dan 12. Konten tampil penuh bila `html` tidak memiliki kelas `js` |

Tombol "Chat WhatsApp" dan tautan WhatsApp di halaman (bukan ShowcaseCTA) membuka `https://wa.me/62895326422692?text=...` dengan pesan terisi, dan bersifat tautan biasa di dalam konten.

## 10. Gambar

- Salin 15 file dari `haluan-assets.zip` ke `public/images/` sesuai Lampiran A. Dua file arsip (`hero-dermaga`, `hero-kapal`) tidak dipakai build.
- Semua gambar lewat `next/image` dengan `sizes` yang benar. `hero-yard` memakai `priority`, sisanya lazy.
- `hero-yard` memakai `object-position: 72% 50%` agar sisi kanan (crane dan kontainer) tetap terlihat di layar sempit. `cta-senja` sudah berupa pita lebar 2400 x 767 (diambil dari 16:9), memakai `object-fit: cover` dengan posisi tengah.
- Latar placeholder sebelum gambar muncul: `ink` di section gelap, `surface` di section terang. Tanpa blur placeholder.
- Alt teks deskriptif dalam bahasa Indonesia, boleh dipakai dari atribut `alt` di canvas. Avatar testimoni memakai nama orangnya.
- Foto layanan 4:3 dipakai ulang di ubin Beranda, kartu `/layanan`, dan hero halaman detail yang bersangkutan.
- Gambar Open Graph: `hero-yard` untuk semua halaman (demo noindex, OG tetap diisi untuk pratinjau tautan).

## 11. SEO, aksesibilitas, performa

**SEO**
- Demo `noindex`: `metadata.robots = { index: false, follow: false }` di setiap halaman dan `robots.ts` yang menolak semua. Tanpa `sitemap.ts` dan tanpa JSON-LD.
- `lang="id"`.
- Judul "<Halaman> · Haluan" dan deskripsi satu kalimat per halaman.

**Aksesibilitas**
- Kontras teks minimal 4.5:1. Biru muda `#4FB0E3` hanya di latar gelap.
- Semua interaksi memakai `<button>` atau `<a>` asli dan dapat dipakai dengan keyboard. Garis fokus mengikuti 5.3.
- Chip dan kartu pilihan form memakai `aria-pressed`, grup memakai `fieldset` dan `legend` atau `role="group"` dengan label. Segmented memakai `role="radiogroup"`.
- Tabel jadwal dan tabel dengan data memakai markup tabel asli atau `role="table"` lengkap. Pada HP menjadi kartu baris dengan label kolom terbaca pembaca layar.
- Peta memiliki `aria-label`. Daftar pelabuhan di bawah peta adalah jalur akses utama dengan keyboard.
- Bottom sheet, panel pelabuhan, dan menu HP mengunci fokus, bisa ditutup dengan Escape, dan mengembalikan fokus.
- Pesan galat form tidak mengandalkan warna saja, fokus pindah ke field pertama yang salah.
- Reduced motion mengikuti storyboard motion bagian 1.

**Performa (target Lighthouse mobile)**
- Performance 90 atau lebih, Accessibility 95 atau lebih.
- LCP di bawah 2,5 detik pada hero.
- Font di-preload hanya untuk Schibsted Grotesk 700 dan IBM Plex Sans 400.
- Data peta (sekitar 8,6 KB) di-bundle sebagai modul, tidak diambil dari jaringan.

## 12. Kriteria selesai

Build dianggap selesai bila semua poin ini terpenuhi:

1. `pnpm build` lolos tanpa error dan tanpa peringatan TypeScript.
2. 14 halaman statis ter-generate (8 route utama dan 6 detail layanan), plus 404.
3. Setiap halaman desktop (1440) cocok dengan artboard canvas: urutan section, copy, warna, rasio foto. Perbedaan hanya boleh berasal dari aturan di PRD ini.
4. Beranda, Detail, Jaringan, Jadwal, Alat bantu, dan Minta penawaran di lebar 390 px cocok dengan artboard `M-*`.
5. Pencari rute: Makassar terpilih saat dibuka dan menampilkan keberangkatan terdekat yang benar menurut tanggal perangkat. Mengganti tujuan menggantikan kartu. Tombol membawa `tujuan` ke form dan jadwal.
6. Jadwal: menampilkan 4 pekan ke depan, pelabuhan dua mingguan hanya pada pekan yang benar, tanggal di `noSailing` tidak muncul, filter tersimpan di URL, empty state berfungsi.
7. Kalkulator: contoh 60 x 50 x 40, 50 koli, 25 kg memberi 6,0 CBM, 1.250 kg, ditagih 6,0 CBM, batang sekitar 18%. Maksimal 5 baris. Saran muncul pada 12 dan 33 CBM.
8. Form Minta penawaran: ketiga alur storyboard (A: Dimas, 2 kontainer 40 ft HC ke Makassar; B: Ratna, 6 CBM LCL ekspor; C: Anton, project cargo ke Sorong) dapat diselesaikan. Berat di atas batas menahan lanjut. Pesan di pratinjau sama persis dengan teks di URL WhatsApp.
9. Peta: rute tergambar, chip wilayah meredupkan rute lain, klik pin membuka panel, tanpa JavaScript tabel pelabuhan tetap terbaca.
10. Tanpa JavaScript: konten layanan, tabel pelabuhan, spesifikasi kontainer, dan FAQ tetap terbaca (bagian 9 storyboard).
11. Motion sesuai storyboard motion, dan saat `prefers-reduced-motion` aktif tidak ada gerak selain fade singkat.
12. Tidak ada tanda seru, "murah", "promo", "diskon", atau em dash di seluruh teks, dan tidak ada nama asosiasi asli (cek dengan grep di `src/`).
13. Tidak ada angka rupiah di situs.
14. ShowcaseCTA tampil dan menjadi satu-satunya tombol WhatsApp melayang.
15. Screenshot desktop (1440) dan HP (390) untuk semua route dilampirkan saat serah. Blank karena lazy-load dicek ulang dengan screenshot viewport.
16. README berisi: Stack, Jalankan, Halaman, Ubah konten, Gambar (tabel folder, file, ukuran), Deploy.

## 13. Deploy

Mengikuti pola tema lain (aaPanel dan pm2):

1. Tentukan nomor tema N dan port 30NN, cek port kosong dengan `ss -ltnp | grep ':30NN'`.
2. Isi `site.url` dengan `https://temaN.allfilldev.com`.
3. Di `/www/wwwroot/temaN.allfilldev.com`: `pnpm install --frozen-lockfile && pnpm build`.
4. `pm2 start node_modules/next/dist/bin/next --name temaN-allfilldev -- start -p 30NN -H 127.0.0.1`, lalu `pm2 save`, lalu cek `curl -I http://127.0.0.1:30NN`.
5. Backup conf nginx situs, tambah blok `location /` (proxy ke port, salin dari conf tema7), komentari blok cache statis aaPanel (`gif|jpg|jpeg|png|bmp|swf` dan `js|css`), `nginx -t && nginx -s reload`.
6. SSL Let's Encrypt di aaPanel.

Tidak menyentuh, me-restart, atau menjalankan `pm2 update` pada app lain.

## 14. Urutan pengerjaan

| No | Pekerjaan | Hasil yang bisa dicek |
| --- | --- | --- |
| 1 | Scaffold Next.js, Tailwind token, font, Logo, `AfdLogo`, layout, Header, Footer, `CtaBand`, ShowcaseCTA | Halaman kosong dengan header dan footer sesuai canvas |
| 2 | File konten dan tipe, disalin dari canvas dan storyboard | `pnpm build` lolos |
| 3 | `lib/schedule.ts`, `lib/cbm.ts`, `lib/whatsapp.ts`, `lib/map.ts` dengan uji unit kecil | Contoh dari kriteria 6, 7, 8 lolos |
| 4 | Komponen motion: `Reveal`, `HeroImage`, `CountUp` | Reveal jalan di halaman kosong |
| 5 | Beranda lengkap, desktop dan HP | Bandingkan dengan `Main`, `Beranda2`, `M-Main1` sampai `M-Main3` |
| 6 | Layanan dan Detail layanan (6 slug dengan konten bagian 6.5) | Bandingkan dengan `Layanan` dan `Detail`, tulis 5 detail lain |
| 7 | Jaringan dengan peta dan panel, Jadwal | Bandingkan dengan artboard dan kriteria 6 dan 9 |
| 8 | Alat bantu dan Tentang | Kriteria 7 |
| 9 | Minta penawaran dan Kontak (form status) | Uji alur A, B, C |
| 10 | Tanpa JavaScript, 404, `robots.ts`, README, audit aksesibilitas dan reduced motion | Kriteria 1 sampai 16 |
| 11 | Deploy | Situs hidup di temaN.allfilldev.com |

## 15. Pertanyaan terbuka

1. Nomor tema dan port belum ditentukan (keputusan 8).
2. Logo di header: PRD ini mengikuti canvas (mark dan wordmark Haluan) dan menaruh logo All Fill Dev di baris bawah footer. Atau, sesuai aturan umum tema All Fill Dev, logo All Fill Dev satu warna dipakai sebagai logo header? Pilih salah satu sebelum langkah 1.
3. Isi lima detail layanan lain: ditulis saat build mengikuti 6.5 (usulan PRD ini), atau dibuat dulu sebagai artboard di canvas supaya bisa dicek?
4. `noSailing` dan `epoch` adalah data contoh yang akan basi setelah Januari 2027. Cukup dicatat di README, atau diberi tanggal kedaluwarsa dengan peringatan saat build?
5. Hero A dan B: apakah dua foto arsip (`hero-dermaga`, `hero-kapal`) disimpan di `_assets` saja dan tidak ikut repo (usulan)?
6. Tinggi artboard di canvas adalah perkiraan. Bila ada section yang di canvas terasa terlalu pendek atau panjang, build mengikuti padding dan ukuran font di PRD ini, bukan tinggi artboard.

## Lampiran A. Peta gambar

Kolom terakhir adalah id aset di canvas (`/_blob/<id>`), untuk mencocokkan `<img>` di file `.dc.html` dengan file di repo.

| File di repo | Ukuran | Id aset canvas | Dipakai di |
| --- | --- | --- | --- |
| `public/images/hero/hero-yard.webp` | 2400 × 1350 | `d2048a85e3a3e33b956ceaed3c70131b` | Hero Beranda (hero C). `object-position: 72% 50%` |
| `public/images/cta/cta-senja.webp` | 2400 × 767 | `f6dd5ae481015e3e7093c5f28042c682` | CTA penutup Beranda |
| `public/images/layanan/svc-kontainer.webp` | 1200 × 900 | `5eaf9fb6de78dc671ec9b47c05a934c4` | Ubin Kontainer antar pulau, hero detailnya |
| `public/images/layanan/svc-forwarding.webp` | 1200 × 900 | `920f825a6388fe6c7fea0acd2abe537a` | Ubin Freight forwarding, hero detailnya |
| `public/images/layanan/svc-customs.webp` | 1200 × 900 | `a51e3064a04ac5c2f3ce096fdc72ae5a` | Ubin Customs clearance, hero detailnya |
| `public/images/layanan/svc-trucking.webp` | 1200 × 900 | `8f976f0f3642a64c8192da560f7f5470` | Ubin Trucking, hero detailnya |
| `public/images/layanan/svc-project.webp` | 1200 × 900 | `3417d362d6767a61834f1e5dd84c3afb` | Ubin Project cargo, hero detailnya |
| `public/images/layanan/svc-gudang.webp` | 1200 × 900 | `ad7faeedea6eef8eab13ca48319ca5ae` | Ubin Gudang transit, hero detailnya |
| `public/images/tentang/kantor-semarang.webp` | 1200 × 900 | `c8109e3f5b5baaf3799784b0d986ddd3` | Tentang, Cerita kami |
| `public/images/tentang/tim-pimpinan-1.webp` | 900 × 1125 | `fc96d0ee32faf34dbbac4156a87da2e3` | Tentang, Direktur Utama |
| `public/images/tentang/tim-pimpinan-2.webp` | 900 × 1125 | `22c664521701c5fd2add0f2213dacd86` | Tentang, Direktur Operasional |
| `public/images/tentang/tim-pimpinan-3.webp` | 900 × 1125 | `155ae0d43c21a5a1d5fcfd634a5452fd` | Tentang, Kepala Kepabeanan |
| `public/images/testimoni/avatar-1.webp` | 256 × 256 | `d8a0aea27ba088fc59b1b6b712b466b9` | Testimoni, Dimas Prakoso |
| `public/images/testimoni/avatar-2.webp` | 256 × 256 | `4c7ae4464844879cf56762f42cbe4e9d` | Testimoni, Ratna Wulandari |
| `public/images/testimoni/avatar-3.webp` | 256 × 256 | `9b71585fb5327fd16f87b703cbac4621` | Testimoni, Anton Susilo |
| (arsip, tidak dipakai) `hero-dermaga.webp` | 2400 × 1350 | `35f8a87ca5b78a46fb6c5333563213ce` | Hero A, tidak dibangun |
| (arsip, tidak dipakai) `hero-kapal.webp` | 1200 × 960 | `ae001288e012b3923917d6efc1c639c6` | Hero B, tidak dibangun |

Ketentuan pemakaian:
- Foto layanan di `public/images/layanan/` dipakai dua kali: sebagai ubin dan sebagai hero halaman detail masing-masing.
- Zip `haluan-assets.zip` menyimpan semua 17 file di satu folder datar `images/`. Pindahkan ke subfolder sesuai tabel di atas.
- Foto asli di canvas memakai `object-fit: cover` pada kotak dengan rasio slot, jadi jangan mengubah rasio file.
- Foto tim dan avatar adalah orang fiktif hasil generate. Gambar dari Flow mungkin perlu dibuat ulang bila Alan mengganti selera (cukup mengganti file dengan nama yang sama).
