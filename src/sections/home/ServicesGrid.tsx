import { ServiceCard } from '@/components/ServiceCard';
import { Reveal } from '@/components/motion/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { services } from '@/content/services';

export function ServicesGrid() {
  return (
    <section className="section bg-white">
      <div className="wrap">
        <SectionHeading kicker="Layanan" title="Yang bisa kami urus untuk muatan Anda." className="mb-7" />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
          {services.map((s, i) => (
            <Reveal key={s.slug} index={i % 3} className="flex">
              <ServiceCard s={s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
