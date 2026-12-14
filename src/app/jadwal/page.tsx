import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Header } from '@/components/layout/Header';
import { Icon } from '@/components/Icon';
import { PageHeader } from '@/components/ui/Breadcrumb';
import { scheduleConfig, scheduleUpdated } from '@/content/schedule';
import { shortDate } from '@/lib/format';
import { PortPatternTable } from '@/sections/schedule/PortPatternTable';
import { ScheduleExplorer } from '@/sections/schedule/ScheduleExplorer';
import { CtaBand } from '@/sections/shared/CtaBand';

export const metadata: Metadata = {
  title: 'Jadwal',
  description: 'Perkiraan jadwal keberangkatan kapal dari Tanjung Emas, Semarang untuk empat pekan ke depan.',
};

export default function SchedulePage() {
  const nosail = scheduleConfig.noSailing.map(shortDate).join(', ');
  return (
    <>
      <Header active="jadwal" />
      <main>
        <PageHeader crumbs={[{ label: 'Beranda', href: '/' }, { label: 'Jadwal' }]} title="Kapal dari Tanjung Emas, empat pekan ke depan." lead="Cek tanggal tutup booking dulu, baru siapkan muatan Anda." />
        <section className="section bg-white">
          <div className="wrap flex flex-col gap-5">
            <div className="flex items-start gap-3 rounded-[10px] bg-surface px-5 py-4">
              <Icon name="pin" size={22} strokeWidth={2} className="mt-0.5 flex-none text-sea" />
              <p className="leading-[1.55] text-ink">
                <strong>Ini jadwal perkiraan. Konfirmasi ke tim kami sebelum booking.</strong> Jadwal dapat berubah. Tanggal tanpa keberangkatan (contoh): {nosail}. Diperbarui: {scheduleUpdated} (contoh).
              </p>
            </div>
            {/* Fallback dirender server: pola mingguan, sama dengan keadaan tanpa JavaScript. */}
            <Suspense fallback={<PortPatternTable caption="Pola keberangkatan mingguan dari Tanjung Emas" />}>
              <ScheduleExplorer />
            </Suspense>
          </div>
        </section>
        <CtaBand />
      </main>
    </>
  );
}
