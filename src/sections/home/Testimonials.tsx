import Image from 'next/image';
import { Reveal } from '@/components/motion/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { clientNames, TESTIMONIALS_NOTE, testimonials } from '@/content/testimonials';

export function Testimonials() {
  return (
    <section className="section bg-white">
      <div className="wrap">
        <SectionHeading kicker="Klien" title="Kata mereka yang sudah mengirim lewat kami." className="mb-7" />
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal as="figure" key={t.name} index={i} className="m-0 flex flex-col justify-between gap-6 rounded-xl border border-line bg-white p-7">
              <blockquote className="font-display text-[21px] leading-[1.4] font-semibold tracking-[-0.01em] text-ink">{t.quote}</blockquote>
              <figcaption className="flex items-center gap-3.5">
                <Image src={t.avatar} alt={t.name} width={56} height={56} className="size-14 flex-none rounded-full bg-surface object-cover" />
                <span className="flex flex-col">
                  <strong className="text-ink">{t.name}</strong>
                  <span className="text-sm text-text-muted">{t.role}</span>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>
        <ul aria-label="Klien (contoh)" className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          {clientNames.map((c) => (
            <li key={c} className="font-display text-[17px] font-semibold text-text-muted">
              {c}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[13px] text-text-muted">{TESTIMONIALS_NOTE}</p>
      </div>
    </section>
  );
}
