import { Reveal } from '@/components/motion/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { processSteps } from '@/content/process';

export function Process() {
  return (
    <section className="section bg-white">
      <div className="wrap">
        <SectionHeading kicker="Cara kerja" title="Dari penawaran sampai barang diterima." className="mb-8" />
        <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {processSteps.map((s, i) => (
            <Reveal as="li" key={s.no} index={i} className="flex flex-col gap-2 border-t-4 border-sea pt-[18px]">
              <span className="font-display text-[15px] font-bold text-sea">{s.no}</span>
              <h3 className="font-display text-xl font-bold text-ink">{s.title}</h3>
              <p className="text-[15px] leading-[1.55] text-text">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
