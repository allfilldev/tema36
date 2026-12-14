import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { StickyBar } from '@/components/StickyBar';
import { findService, serviceSlugs } from '@/content/services';
import { quoteHref } from '@/lib/links';
import { ServiceAside, ServiceBody, ServiceHero } from '@/sections/services/ServiceDetail';
import { CtaBand } from '@/sections/shared/CtaBand';

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = findService((await params).slug);
  if (!s) return {};
  return {
    title: s.name,
    description: s.teaser,
    openGraph: { images: [{ url: s.image, width: 1200, height: 900, alt: s.imageAlt }] },
  };
}

const HIDE_IDS = ['layanan-faq', 'cta-band'];

export default async function ServiceDetailPage({ params }: Props) {
  const s = findService((await params).slug);
  if (!s) notFound();
  return (
    <>
      <Header active="layanan" />
      <main>
        <ServiceHero s={s} />
        <section className="section bg-white">
          <div className="wrap grid grid-cols-[minmax(0,1fr)] items-start gap-[clamp(24px,4vw,56px)] lg:grid-cols-[minmax(0,1fr)_minmax(300px,380px)]">
            <div className="lg:order-2">
              <ServiceAside s={s} />
            </div>
            <div className="lg:order-1">
              <ServiceBody s={s} />
            </div>
          </div>
        </section>
        <CtaBand />
      </main>
      <StickyBar href={quoteHref({ layanan: s.name })} heroId="detail-hero" hideIds={HIDE_IDS} />
    </>
  );
}
