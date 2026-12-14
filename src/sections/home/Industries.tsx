import { Icon } from '@/components/Icon';
import { Reveal } from '@/components/motion/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { industries } from '@/content/industries';

export function Industries() {
  return (
    <section className="section bg-surface">
      <div className="wrap">
        <SectionHeading kicker="Industri" title="Usaha yang biasa mengirim lewat kami." className="mb-7" />
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {industries.map((it, i) => (
            <Reveal as="li" key={it.name} index={i % 4} className="flex flex-col gap-3.5 rounded-[10px] border border-line bg-white p-[22px]">
              <Icon name={it.icon} size={32} className="text-sea" />
              <span className="leading-[1.35] font-semibold text-ink">{it.name}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
