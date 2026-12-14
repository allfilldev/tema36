import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Reveal } from '@/components/motion/Reveal';
import { ServiceCard } from '@/components/ServiceCard';
import { ButtonLink } from '@/components/ui/Button';
import { PageHeader } from '@/components/ui/Breadcrumb';
import { services } from '@/content/services';
import { waMessages } from '@/content/site';
import { waUrl } from '@/lib/whatsapp';
import { CtaBand } from '@/sections/shared/CtaBand';

export const metadata: Metadata = {
  title: 'Layanan',
  description: 'Enam layanan Haluan untuk muatan antar pulau dan ekspor-impor: kontainer, forwarding, customs, trucking, project cargo, dan gudang transit.',
};

export default function ServicesPage() {
  return (
    <>
      <Header active="layanan" />
      <main>
        <PageHeader
          crumbs={[{ label: 'Beranda', href: '/' }, { label: 'Layanan' }]}
          title="Dari gudang Anda sampai dermaga tujuan."
          lead="Enam layanan untuk antar pulau dan ekspor-impor. Pakai satu saja, atau gabungkan sesuai muatan Anda."
        />
        <section className="section bg-white">
          <div className="wrap grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
            {services.map((s, i) => (
              <Reveal key={s.slug} index={i % 3} className="flex">
                <ServiceCard s={s} withBullets headingLevel="h2" />
              </Reveal>
            ))}
          </div>
        </section>
        <section className="bg-white pb-[clamp(48px,6vw,80px)]">
          <div className="wrap">
            <div className="flex flex-wrap items-center justify-between gap-6 rounded-[14px] bg-surface p-[clamp(24px,3vw,40px)]">
              <div className="min-w-0 flex-[1_1_360px]">
                <h2 className="h2-sm text-ink">Belum yakin layanan mana yang Anda butuhkan?</h2>
                <p className="mt-2.5 text-[17px] leading-[1.55] text-text">Ceritakan barangnya apa dan mau dikirim ke mana. Kami bantu pilihkan layanannya.</p>
              </div>
              <ButtonLink href={waUrl(waMessages.unsureService)} className="max-sm:w-full">
                Tanya tim kami
              </ButtonLink>
            </div>
          </div>
        </section>
        <CtaBand />
      </main>
    </>
  );
}
