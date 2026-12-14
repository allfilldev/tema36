import { CountUp } from '@/components/motion/CountUp';
import { STATS_NOTE, stats } from '@/content/stats';

/** Band tinta 4 angka perusahaan (contoh), angka naik saat terlihat. */
export function Stats({ className = 'py-[clamp(40px,5vw,64px)]' }: { className?: string }) {
  return (
    <section aria-label="Angka perusahaan" className={`on-ink bg-ink ${className}`}>
      <div className="wrap">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-1.5">
              <dt className="leading-[1.45] text-text-on-ink">{s.detail}</dt>
              <dd className="stat-num tracking-[-0.02em] text-sea-light">
                <CountUp value={s.value} suffix={s.suffix} /> <span className="max-sm:block max-sm:text-[26px]">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-7 text-[13px] text-text-on-ink">{STATS_NOTE}</p>
      </div>
    </section>
  );
}
