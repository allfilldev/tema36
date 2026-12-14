import { ArrowLink } from '@/components/ui/TextLink';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SCHEDULE_NOTE } from '@/content/schedule';
import { PortPatternTable } from '@/sections/schedule/PortPatternTable';
import { NextDepartures } from './NextDepartures';

export function NextDeparturesSection() {
  return (
    <section className="section bg-surface">
      <div className="wrap">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <SectionHeading kicker="Jadwal" title="Kapal terdekat dari Tanjung Emas." />
          <ArrowLink href="/jadwal">Lihat semua jadwal</ArrowLink>
        </div>
        <div className="js-only">
          <NextDepartures />
        </div>
        <div className="no-js-only">
          <PortPatternTable caption="Pola keberangkatan mingguan dari Tanjung Emas" />
        </div>
        <p className="mt-4 text-sm text-text-muted">{SCHEDULE_NOTE}</p>
      </div>
    </section>
  );
}
