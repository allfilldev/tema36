import Link from 'next/link';
import { AfdLogo } from '@/components/AfdLogo';
import { Logo } from '@/components/Logo';
import { serviceNav } from '@/content/services';
import { site } from '@/content/site';

const heading = 'font-display text-[17px] font-bold text-white';
const link = 'text-text-on-ink transition-colors hover:text-white';

/** Footer tinta, empat kolom (Footer.dc.html). Baris bawah: label contoh dan logo All Fill Dev. */
export function Footer() {
  const c = site.contact;
  return (
    <footer className="on-ink bg-ink text-text-on-ink">
      <div className="wrap flex flex-col gap-12 pt-[72px] pb-8">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-10">
          <div className="flex max-w-[340px] flex-col gap-4">
            <Logo tone="dark" />
            <p>{site.tagline} Pelayaran dan freight forwarding dari Tanjung Emas, Semarang.</p>
          </div>
          <nav aria-label="Layanan" className="flex flex-col gap-2.5">
            <h2 className={heading}>Layanan</h2>
            {serviceNav.map((s) => (
              <Link key={s.slug} href={`/layanan/${s.slug}`} className={link}>
                {s.shortName}
              </Link>
            ))}
          </nav>
          <nav aria-label="Perusahaan" className="flex flex-col gap-2.5">
            <h2 className={heading}>Perusahaan</h2>
            <Link href="/jaringan" className={link}>Jaringan</Link>
            <Link href="/jadwal" className={link}>Jadwal</Link>
            <Link href="/alat-bantu" className={link}>Alat bantu</Link>
            <Link href="/tentang" className={link}>Tentang dan karier</Link>
            <Link href="/kontak#status" className={link}>Tanya status kiriman</Link>
          </nav>
          <div className="flex flex-col gap-2.5">
            <h2 className={heading}>Kontak</h2>
            <span>WhatsApp {c.whatsappDisplay}</span>
            <a href={`mailto:${c.email}`} className={link}>{c.email}</a>
            <span>{c.address}</span>
            <span>Hub operasional: {site.hub}</span>
            <span>{c.hours}</span>
            <a href={c.instagram.url} target="_blank" rel="noopener noreferrer" className="font-medium text-sea-light hover:underline">
              Instagram {c.instagram.handle}
            </a>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink-line pt-6 text-sm">
          <span>© 2026 Haluan. Nama klien, angka, jadwal, dan legalitas di situs ini adalah contoh.</span>
          <a href="https://allfilldev.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-white">
            Tema showcase oleh
            <AfdLogo />
          </a>
        </div>
      </div>
    </footer>
  );
}
