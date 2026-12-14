import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Header } from '@/components/layout/Header';
import { Icon } from '@/components/Icon';
import type { IconName } from '@/components/icon-paths';
import { PageHeader } from '@/components/ui/Breadcrumb';
import { FaqList } from '@/components/ui/Faq';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { faq } from '@/content/faq';
import { site, waMessages } from '@/content/site';
import { waUrl } from '@/lib/whatsapp';
import { StatusForm } from '@/sections/contact/StatusForm';

export const metadata: Metadata = {
  title: 'Kontak',
  description: 'Hubungi tim Haluan lewat WhatsApp atau email, dan tanyakan status kiriman dengan nomor BL atau booking.',
};

function Card({ icon, label, children }: { icon: IconName; label: string; children: ReactNode }) {
  return (
    <li className="flex items-start gap-4 rounded-[10px] border border-line bg-white p-5">
      <span aria-hidden="true" className="inline-flex size-11 flex-none items-center justify-center rounded-[10px] bg-surface text-sea">
        <Icon name={icon} size={22} strokeWidth={1.9} />
      </span>
      <div className="flex min-w-0 flex-col gap-1">
        <span className="text-[13px] font-semibold tracking-[0.03em] text-text-muted">{label}</span>
        <div className="text-[17px] leading-normal break-words text-ink">{children}</div>
      </div>
    </li>
  );
}

export default function ContactPage() {
  const c = site.contact;
  return (
    <>
      <Header active="kontak" />
      <main>
        <PageHeader
          crumbs={[{ label: 'Beranda', href: '/' }, { label: 'Kontak' }]}
          title="Hubungi tim Haluan."
          lead="Perlu penawaran, pakai form Minta penawaran. Mau tanya status kiriman, isi form di bawah."
        />
        <section className="section bg-white">
          <div className="wrap flex flex-wrap items-start gap-[clamp(24px,4vw,56px)]">
            <ul aria-label="Kontak" className="flex min-w-0 flex-[1_1_380px] flex-col gap-3.5">
              <Card icon="chat" label="WHATSAPP">
                <a href={waUrl(waMessages.general)} target="_blank" rel="noopener noreferrer" className="link-u font-semibold">
                  {c.whatsappDisplay}
                </a>
              </Card>
              <Card icon="mail" label="EMAIL">
                <a href={`mailto:${c.email}`} className="link-u font-semibold">
                  {c.email}
                </a>
              </Card>
              <Card icon="pin" label="ALAMAT">
                <address className="not-italic">{c.address}</address>
                <span className="block text-[15px] text-text-muted">Hub operasional: {site.hub}</span>
                <a href={c.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-u mt-1.5 inline-flex min-h-11 items-center text-[15px] font-semibold text-sea">
                  Buka di Google Maps
                </a>
              </Card>
              <Card icon="clock" label="JAM LAYANAN">
                {c.hours}
              </Card>
              <Card icon="camera" label="INSTAGRAM">
                <a href={c.instagram.url} target="_blank" rel="noopener noreferrer" className="link-u font-semibold">
                  {c.instagram.handle}
                </a>
              </Card>
            </ul>
            <div id="status" className="flex min-w-0 flex-[1_1_440px] flex-col gap-5 rounded-[14px] border border-line bg-surface p-[clamp(20px,3vw,36px)]">
              <div>
                <h2 className="h2-sm text-ink">Tanya status kiriman</h2>
                <p className="mt-2.5 leading-[1.55] text-text">Cukup nomor BL atau nomor booking. Tim kami cek dulu, lalu membalas lewat WhatsApp.</p>
              </div>
              <StatusForm />
              <p className="text-sm leading-normal text-text-muted">Situs ini tidak menampilkan posisi kapal. Tim kami membalas status kiriman lewat WhatsApp.</p>
            </div>
          </div>
        </section>
        <section className="section bg-surface">
          <div className="wrap flex flex-wrap gap-[clamp(24px,4vw,64px)]">
            <SectionHeading kicker="FAQ" title="Yang sering ditanyakan." className="min-w-0 flex-[1_1_300px]" />
            <div className="min-w-0 flex-[2_1_520px]">
              <FaqList items={faq} />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
