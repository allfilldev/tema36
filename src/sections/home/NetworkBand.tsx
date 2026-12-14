import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { RouteMap } from '@/components/RouteMap';
import { SectionHeading } from '@/components/ui/SectionHeading';

/** Band tinta dengan peta mode band (statis). Di HP peta tetap ilustrasi tanpa interaksi. */
export function NetworkBand() {
  return (
    <section className="on-ink section bg-ink">
      <div className="wrap flex flex-wrap items-center gap-[clamp(24px,4vw,56px)]">
        <div className="flex max-w-[520px] min-w-0 flex-[1_1_340px] flex-col gap-5">
          <SectionHeading kicker="Jaringan" title="Dari Tanjung Emas ke enam belas pelabuhan." tone="dark" />
          <p className="text-lg leading-relaxed text-text-on-ink">
            Sumatra, Kalimantan, Sulawesi, Bali dan Nusa Tenggara, sampai Maluku dan Papua. Berapa hari di laut dan seberapa sering kapal berangkat, semuanya ada di halaman jaringan.
          </p>
          <div>
            <Link href="/jaringan" className="inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-white px-6 font-semibold text-ink hover:bg-surface">
              Lihat jaringan lengkap <Icon name="arrow" size={18} strokeWidth={2} />
            </Link>
          </div>
        </div>
        <div className="min-w-0 flex-[2_1_520px]">
          <RouteMap mode="band" />
        </div>
      </div>
    </section>
  );
}
