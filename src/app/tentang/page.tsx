import type { Metadata } from 'next';
import Image from 'next/image';
import { Header } from '@/components/layout/Header';
import { Icon } from '@/components/Icon';
import { Reveal } from '@/components/motion/Reveal';
import { PageHeader } from '@/components/ui/Breadcrumb';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { story, STORY_NOTE, team } from '@/content/about';
import { careers } from '@/content/careers';
import { LEGALITY_NOTE, legality } from '@/content/legality';
import { site } from '@/content/site';
import { Stats } from '@/sections/home/Stats';
import { CtaBand } from '@/sections/shared/CtaBand';

export const metadata: Metadata = {
  title: 'Tentang',
  description: 'Haluan, pelayaran dan freight forwarder skala menengah dengan hub di Pelabuhan Tanjung Emas, Semarang.',
};

export default function AboutPage() {
  const c = site.contact;
  return (
    <>
      <Header active="tentang" />
      <main>
        <PageHeader
          crumbs={[{ label: 'Beranda', href: '/' }, { label: 'Tentang' }]}
          title="Mengawal muatan antar pulau dari Tanjung Emas."
          lead="Haluan adalah perusahaan pelayaran dan freight forwarding skala menengah yang berbasis di Semarang."
        />

        <section className="section bg-white">
          <div className="wrap flex flex-wrap items-center gap-[clamp(24px,4vw,64px)]">
            <SectionHeading kicker="Cerita kami" title="Dari satu dermaga ke enam belas pelabuhan." className="flex min-w-0 flex-[1_1_420px] flex-col gap-[18px] [&>p.kicker]:mb-0">
              {story.map((p) => (
                <p key={p} className="text-lg leading-relaxed text-text">
                  {p}
                </p>
              ))}
              <p className="text-[13px] text-text-muted">{STORY_NOTE}</p>
            </SectionHeading>
            <div className="relative aspect-[4/3] min-w-0 flex-[1_1_420px] overflow-hidden rounded-[14px] bg-surface max-md:-order-1">
              <Image src="/images/tentang/kantor-semarang.webp" alt="Kantor Haluan di Semarang, tampak depan dengan tim berseragam biru laut" fill sizes="(min-width: 1024px) 620px, 100vw" className="object-cover" />
            </div>
          </div>
        </section>

        <Stats />

        <section className="section bg-surface">
          <div className="wrap">
            <SectionHeading kicker="Legalitas dan keanggotaan" title="Izin dan keanggotaan kami." className="mb-6" />
            <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
              {legality.map((l, i) => (
                <Reveal as="li" key={l} index={i} className="flex items-start gap-3 rounded-[10px] border border-line bg-white p-5">
                  <Icon name="shield" size={24} strokeWidth={2.2} className="flex-none text-sea" />
                  <span className="leading-[1.4] font-semibold text-ink">{l}</span>
                </Reveal>
              ))}
            </ul>
            <p className="mt-4 text-[13px] text-text-muted">{LEGALITY_NOTE}</p>
          </div>
        </section>

        <section className="section bg-white">
          <div className="wrap">
            <SectionHeading kicker="Tim pimpinan" title="Orang yang mengawal muatan Anda." className="mb-7" />
            <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-6">
              {team.map((t, i) => (
                <Reveal as="li" key={t.name} index={i} className="flex flex-col gap-3.5">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-surface">
                    <Image src={t.image} alt={t.alt} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div>
                    <p className="font-display text-xl font-bold text-ink">{t.name}</p>
                    <p className="mt-0.5 text-[15px] text-text-muted">{t.role}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className="section bg-surface">
          <div className="wrap flex flex-wrap gap-[clamp(24px,4vw,64px)]">
            <SectionHeading kicker="Hub dan alamat" title="Hub di Pelabuhan Tanjung Emas." className="flex min-w-0 flex-[1_1_360px] flex-col gap-3.5 [&>p.kicker]:mb-0">
              <p className="text-lg leading-relaxed text-text">Kontainer kami keluar-masuk lewat {site.hub}. Kantor kami ada di:</p>
              <address className="text-[17px] leading-relaxed text-ink not-italic">
                {c.address}
                <br />
                {c.hours}
              </address>
              <div>
                <a href={c.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-u inline-flex min-h-11 items-center gap-2 font-semibold text-sea">
                  Buka di Google Maps <Icon name="arrow" size={18} strokeWidth={2} />
                </a>
              </div>
            </SectionHeading>
            <div className="min-w-0 flex-[1_1_360px]">
              <p className="mb-2 text-[13px] font-semibold tracking-[0.04em] text-text-muted">KARIER</p>
              <h2 className="h2-sm mb-2 text-ink">Kami sedang mencari orang.</h2>
              <ul>
                {careers.map((j) => (
                  <li key={j.title} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line py-[18px]">
                    <span className="font-display text-[19px] font-bold text-ink">{j.title}</span>
                    <span className="text-[15px] text-text-muted">{j.place}</span>
                  </li>
                ))}
              </ul>
              <p className="border-t border-line pt-[18px] text-text">
                Kirim CV dan posisi yang Anda lamar ke{' '}
                <a href={`mailto:${c.email}`} className="link-u font-semibold text-sea">
                  {c.email}
                </a>
              </p>
            </div>
          </div>
        </section>
        <CtaBand />
      </main>
    </>
  );
}
