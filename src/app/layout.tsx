import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Footer } from '@/components/layout/Footer';
import { ShowcaseCTA } from '@/components/ShowcaseCTA';
import { site } from '@/content/site';
import './globals.css';

// next/font tidak bisa preload per bobot dalam satu keluarga. Judul (Schibsted, 2 file) di-preload;
// IBM Plex Sans tidak, supaya foto hero tidak berebut bandwidth di jaringan lambat (teks isi tampil dengan fallback lalu swap).
const schibsted = localFont({
  src: [
    { path: '../fonts/schibsted-grotesk-latin-700-normal.woff2', weight: '700', style: 'normal' },
    { path: '../fonts/schibsted-grotesk-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-schibsted',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

const plex = localFont({
  src: [
    { path: '../fonts/ibm-plex-sans-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/ibm-plex-sans-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/ibm-plex-sans-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-plex',
  display: 'swap',
  preload: false,
  fallback: ['system-ui', 'sans-serif'],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Pelayaran dan freight forwarding dari Semarang · Haluan', template: '%s · Haluan' },
  description: site.description,
  // Demo tema showcase: tidak diindeks.
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: 'Haluan',
    images: [{ url: '/images/hero/hero-yard.webp', width: 2400, height: 1350, alt: 'Yard kontainer dengan crane gantri saat senja' }],
  },
};

export const viewport: Viewport = { themeColor: '#0C1B26', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${schibsted.variable} ${plex.variable}`} suppressHydrationWarning>
      <head>
        {/* Kelas .js mengaktifkan motion dan bagian interaktif. Tanpa JS semua konten langsung tampil. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        {children}
        <Footer />
        <ShowcaseCTA />
      </body>
    </html>
  );
}
