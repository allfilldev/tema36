import { Header } from '@/components/layout/Header';
import { Advantages } from '@/sections/home/Advantages';
import { ClosingCta } from '@/sections/home/ClosingCta';
import { Faq } from '@/sections/home/Faq';
import { Hero } from '@/sections/home/Hero';
import { Industries } from '@/sections/home/Industries';
import { NetworkBand } from '@/sections/home/NetworkBand';
import { NextDeparturesSection } from '@/sections/home/NextDeparturesSection';
import { Process } from '@/sections/home/Process';
import { RouteFinderSection } from '@/sections/home/RouteFinderSection';
import { ServicesGrid } from '@/sections/home/ServicesGrid';
import { Stats } from '@/sections/home/Stats';
import { Testimonials } from '@/sections/home/Testimonials';
import { Tools } from '@/sections/home/Tools';

export default function HomePage() {
  return (
    <>
      <Header active="beranda" />
      <main>
        <Hero />
        <RouteFinderSection />
        <div aria-hidden="true" className="h-[clamp(48px,6vw,80px)]" />
        <ServicesGrid />
        <NetworkBand />
        <NextDeparturesSection />
        <Tools />
        <Industries />
        <Process />
        <Advantages />
        <Stats />
        <Testimonials />
        <Faq />
        <ClosingCta />
      </main>
    </>
  );
}
