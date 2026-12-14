import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { PageHeader } from '@/components/ui/Breadcrumb';
import { PortExplorer } from '@/sections/network/PortExplorer';
import { CtaBand } from '@/sections/shared/CtaBand';

export const metadata: Metadata = {
  title: 'Jaringan',
  description: 'Rute Haluan dari Tanjung Emas, Semarang ke 16 pelabuhan di Sumatra, Kalimantan, Sulawesi, Bali dan Nusa Tenggara, serta Maluku dan Papua.',
};

export default function NetworkPage() {
  return (
    <>
      <Header active="jaringan" />
      <main>
        <PageHeader
          crumbs={[{ label: 'Beranda', href: '/' }, { label: 'Jaringan' }]}
          title="Dari Tanjung Emas ke enam belas pelabuhan."
          lead="Pilih wilayah untuk menyorot rutenya. Klik pelabuhan untuk melihat perkiraan transit dan seberapa sering kapal berangkat."
        />
        <PortExplorer />
        <CtaBand />
      </main>
    </>
  );
}
