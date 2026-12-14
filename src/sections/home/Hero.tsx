import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { buttonClass } from '@/components/ui/Button';
import { site } from '@/content/site';

const d = (i: number) => ({ '--i': i }) as CSSProperties;

/** Hero C "Dermaga Gelap" (Main.dc.html). Tanpa garis rute dekoratif. */
export function Hero() {
  return (
    <section className="on-ink relative flex min-h-[clamp(560px,46vw,640px)] items-center overflow-hidden bg-ink">
      <Image
        src="/images/hero/hero-yard.webp"
        alt="Yard kontainer dengan crane gantri saat senja, kontainer warna-warni"
        fill
        priority
        sizes="100vw"
        className="hero-img object-cover object-[72%_50%]"
      />
      <div aria-hidden="true" className="hero-overlay absolute inset-0" />
      <div className="wrap relative pt-14 pb-32">
        <div className="flex max-w-[640px] flex-col">
          <p className="kicker rise-in mb-3.5 text-white" style={d(0)}>
            Pelayaran dan freight forwarding, Semarang
          </p>
          <h1 className="h1-hero rise-in text-white" style={d(1)}>
            {site.tagline}
          </h1>
          <div className="lead rise-in mt-6 flex flex-col gap-1 leading-normal text-text-on-ink" style={d(2)}>
            <span>Kontainer antar pulau dari Tanjung Emas ke 16 pelabuhan.</span>
            <span>Ekspor-impor lewat mitra pelayaran, kepabeanan diurus tim PPJK kami sendiri.</span>
          </div>
          <div className="rise-in mt-8 flex flex-wrap gap-3 max-sm:flex-col" style={d(3)}>
            <Link href="/minta-penawaran" className={buttonClass('white')}>
              Minta penawaran
            </Link>
            <a href="#rute" className={buttonClass('outline-white')}>
              Lihat rute
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
