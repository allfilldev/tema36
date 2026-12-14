import { Icon } from '@/components/Icon';
import { Reveal } from '@/components/motion/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { advantages } from '@/content/advantages';
import { legality } from '@/content/legality';

export function Advantages() {
  return (
    <section className="section bg-surface">
      <div className="wrap">
        <SectionHeading kicker="Keunggulan" title="Yang kami jaga di setiap kiriman." className="mb-7" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {advantages.map((a, i) => (
            <Reveal key={a.title} index={i} className="flex flex-col gap-2.5 rounded-[10px] border border-line bg-white p-6">
              <span aria-hidden="true" className="h-1 w-7 bg-oxide" />
              <h3 className="font-display text-xl font-bold text-ink">{a.title}</h3>
              <p className="text-[15px] leading-[1.55] text-text">{a.text}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-6">
          <h3 className="text-[13px] font-semibold tracking-[0.03em] text-text-muted">LEGALITAS (CONTOH)</h3>
          <ul className="contents">
            {legality.map((l) => (
              <li key={l} className="inline-flex items-center gap-2 text-[15px] font-medium text-ink">
                <Icon name="check" size={18} strokeWidth={2.4} className="text-sea" />
                {l}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
