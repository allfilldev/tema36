import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Header } from '@/components/layout/Header';
import { ButtonLink } from '@/components/ui/Button';
import { PageHeader } from '@/components/ui/Breadcrumb';
import { PRIVACY_NOTE, prepareList } from '@/content/quote';
import { waMessages } from '@/content/site';
import { waUrl } from '@/lib/whatsapp';
import { QuoteForm } from '@/sections/quote/QuoteForm';

export const metadata: Metadata = {
  title: 'Minta penawaran',
  description: 'Ceritakan rute dan muatan Anda dalam tiga langkah. Hasilnya pesan WhatsApp yang sudah terisi untuk tim Haluan.',
};

/** Ditampilkan server sebelum form siap, dan tetap tampil bila JavaScript mati. */
function FormFallback() {
  return (
    <div className="flex min-w-0 flex-col items-start gap-4 rounded-[14px] border border-line p-[clamp(20px,3vw,40px)]">
      <p className="font-display text-2xl font-bold text-ink">Form ini butuh JavaScript untuk berjalan.</p>
      <p className="text-text">Tidak apa-apa, minta penawaran lewat WhatsApp saja. Sebutkan rute, jenis muatan, komoditas, perkiraan berat, dan nama perusahaan Anda.</p>
      <ButtonLink href={waUrl('Halo Haluan, saya ingin minta penawaran.')}>Minta penawaran lewat WhatsApp</ButtonLink>
      <ButtonLink href={waUrl(waMessages.general)} variant="line">
        Tanya tim kami
      </ButtonLink>
    </div>
  );
}

export default function QuotePage() {
  return (
    <>
      <Header active="none" />
      <main>
        <PageHeader
          crumbs={[{ label: 'Beranda', href: '/' }, { label: 'Minta penawaran' }]}
          title="Ceritakan rute dan muatan Anda."
          lead="Isi tiga langkah singkat. Di akhir, pesan WhatsApp sudah terisi dan tinggal Anda kirim."
        />
        <section className="section bg-white">
          <div className="wrap flex flex-wrap items-start gap-[clamp(24px,4vw,56px)]">
            <div className="min-w-0 flex-[2_1_560px]">
              <Suspense fallback={<FormFallback />}>
                <QuoteForm />
              </Suspense>
            </div>
            <aside aria-label="Persiapan" className="flex max-w-[360px] min-w-0 flex-[1_1_280px] flex-col gap-3.5 self-start rounded-xl bg-surface p-6 max-lg:max-w-none">
              <h2 className="font-display text-xl font-bold text-ink">Yang perlu Anda siapkan</h2>
              <ul className="flex flex-col gap-2.5 text-[15px] leading-normal text-text">
                {prepareList.map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-2 size-2 flex-none bg-sea" />
                    {x}
                  </li>
                ))}
              </ul>
              <p className="text-sm leading-normal text-text-muted">{PRIVACY_NOTE}</p>
            </aside>
          </div>
        </section>
      </main>
    </>
  );
}
