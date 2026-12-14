import Image from 'next/image';
import { ButtonLink } from '@/components/ui/Button';
import { waMessages } from '@/content/site';
import { waUrl } from '@/lib/whatsapp';

/** CTA penutup Beranda: foto cta-senja dengan lapisan tinta 72%. */
export function ClosingCta() {
  return (
    <section className="on-ink relative flex min-h-[420px] items-center overflow-hidden bg-ink">
      <Image src="/images/cta/cta-senja.webp" alt="" fill sizes="100vw" className="object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/72" />
      <div className="wrap section relative flex flex-wrap items-center justify-between gap-8">
        <div className="min-w-0 flex-[1_1_420px]">
          <h2 className="font-display text-[clamp(30px,3.8vw,52px)] leading-[1.1] font-bold tracking-[-0.02em] text-white">Ceritakan muatan Anda, kami siapkan penawarannya.</h2>
          <p className="mt-3.5 text-lg text-text-on-ink">Harga dirinci di penawaran. Tim kami membalas lewat WhatsApp.</p>
        </div>
        <div className="flex flex-wrap gap-3 max-sm:w-full max-sm:flex-col">
          <ButtonLink href="/minta-penawaran" variant="white">
            Minta penawaran
          </ButtonLink>
          <ButtonLink href={waUrl(waMessages.general)} variant="outline-white">
            Chat WhatsApp
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
