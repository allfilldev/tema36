import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { PageHeader } from '@/components/ui/Breadcrumb';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CbmCalculator } from '@/sections/tools/CbmCalculator';
import { ContainerSpecs } from '@/sections/tools/ContainerSpecs';
import { CtaBand } from '@/sections/shared/CtaBand';

export const metadata: Metadata = {
  title: 'Alat bantu',
  description: 'Kalkulator volume (CBM) dan spesifikasi kontainer 20 ft, 40 ft, dan 40 ft HC. Tanpa harga, tanpa pendaftaran.',
};

export default function ToolsPage() {
  return (
    <>
      <Header active="alat" />
      <main>
        <PageHeader
          crumbs={[{ label: 'Beranda', href: '/' }, { label: 'Alat bantu' }]}
          title="Hitung dulu, minta penawaran kemudian."
          lead="Hitung CBM muatan Anda dan cek ukuran kontainer. Tidak perlu daftar, dan tidak ada harga di sini."
        />
        <section className="section bg-white">
          <div className="wrap">
            <SectionHeading kicker="Kalkulator volume (CBM)" title="Berapa CBM muatan Anda?" className="mb-7" />
            <CbmCalculator />
          </div>
        </section>
        <section id="spesifikasi" className="section bg-surface">
          <div className="wrap">
            <SectionHeading kicker="Spesifikasi kontainer" title="Tiga ukuran kontainer yang umum dipakai." className="mb-7" />
            <ContainerSpecs />
          </div>
        </section>
        <CtaBand />
      </main>
    </>
  );
}
