import { ButtonLink } from '@/components/ui/Button';
import { waMessages } from '@/content/site';
import { waUrl } from '@/lib/whatsapp';

/** Band tinta penutup halaman dalam (CtaBand.dc.html). */
export function CtaBand() {
  return (
    <section id="cta-band" className="on-ink bg-ink">
      <div className="wrap section flex flex-wrap items-center justify-between gap-8">
        <div className="min-w-0 flex-[1_1_420px]">
          <h2 className="font-display text-[clamp(28px,3.4vw,46px)] leading-[1.12] font-bold tracking-[-0.02em] text-white">Ceritakan muatan Anda, kami siapkan penawarannya.</h2>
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
