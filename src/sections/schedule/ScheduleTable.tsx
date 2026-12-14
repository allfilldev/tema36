import Link from 'next/link';
import type { ScheduleRow } from '@/lib/types';
import { cn } from '@/lib/utils';

type Props = {
  rows: ScheduleRow[];
  label: string;
  /** Kolom aksi "Minta penawaran" yang membawa tujuan (halaman Jadwal). */
  withAction?: boolean;
  /** Tampilkan wilayah di samping kode (halaman Jadwal). */
  withRegion?: boolean;
  /** Jumlah baris kerangka saat tanggal belum dihitung di browser. */
  skeleton?: number;
};

const th = 'px-4 text-left text-sm font-semibold tracking-[0.03em]';
const td = 'px-4 py-3 tnum';
const Bone = ({ w }: { w: string }) => <span aria-hidden="true" className={cn('inline-block h-4 animate-pulse rounded bg-line', w)} />;

/**
 * Tabel jadwal (PRD 7.5, 8.2). Desktop: tabel asli dengan kepala tinta. Di bawah 768 px: kartu baris
 * dengan label kolom yang terbaca pembaca layar.
 */
export function ScheduleTable({ rows, label, withAction, withRegion, skeleton = 0 }: Props) {
  const loading = skeleton > 0;
  const quote = (pid: string) => `/minta-penawaran?tujuan=${pid}&dari=jadwal`;
  return (
    <div aria-busy={loading || undefined}>
      <div className="hidden overflow-hidden rounded-[10px] border border-line bg-white md:block">
        <table className="w-full border-collapse text-base text-ink">
          <caption className="sr-only">{label}</caption>
          <thead>
            <tr className="h-12 bg-ink text-white">
              <th scope="col" className={cn(th, 'w-[30%]')}>RUTE</th>
              <th scope="col" className={th}>BERANGKAT</th>
              <th scope="col" className={th}>TUTUP BOOKING</th>
              <th scope="col" className={th}>PERKIRAAN TIBA</th>
              {withAction && <th scope="col" className={th}>AKSI</th>}
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: skeleton }, (_, i) => (
                  <tr key={i} className="h-16 border-t border-line">
                    <td className={td}><Bone w="w-28" /></td>
                    <td className={td}><Bone w="w-20" /></td>
                    <td className={td}><Bone w="w-20" /></td>
                    <td className={td}><Bone w="w-28" /></td>
                    {withAction && <td className={td} />}
                  </tr>
                ))
              : rows.map((r) => (
                  <tr key={r.key} className="h-16 border-t border-line">
                    <th scope="row" className={cn(td, 'text-left font-normal')}>
                      <span className="block font-semibold">{r.port}</span>
                      <span className="block text-[13px] text-text-muted">
                        {r.code}
                        {withRegion && ` · ${r.region}`}
                      </span>
                    </th>
                    <td className={td}>{r.dep}</td>
                    <td className={td}>{r.close}</td>
                    <td className={td}>{r.arr}</td>
                    {withAction && (
                      <td className={td}>
                        <Link href={quote(r.pid)} className="link-u inline-flex min-h-11 items-center text-[15px] font-semibold whitespace-nowrap text-sea">
                          Minta penawaran<span className="sr-only"> ke {r.port}, berangkat {r.dep}</span>
                        </Link>
                      </td>
                    )}
                  </tr>
                ))}
          </tbody>
        </table>
      </div>

      <ul aria-label={label} className="flex flex-col gap-3 md:hidden">
        {loading
          ? Array.from({ length: skeleton }, (_, i) => (
              <li key={i} className="h-[132px] animate-pulse rounded-[10px] border border-line bg-white" aria-hidden="true" />
            ))
          : rows.map((r) => (
              <li key={r.key} className="rounded-[10px] border border-line bg-white p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-display text-lg font-bold text-ink">{r.port}</span>
                  <span className="text-[13px] text-text-muted">
                    {r.code}
                    {withRegion && ` · ${r.region}`}
                  </span>
                </div>
                <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[15px] tnum">
                  <dt className="text-text-muted">Berangkat</dt>
                  <dd className="font-semibold text-ink">{r.dep}</dd>
                  <dt className="text-text-muted">Tutup booking</dt>
                  <dd className="text-ink">{r.close}</dd>
                  <dt className="text-text-muted">Perkiraan tiba</dt>
                  <dd className="text-ink">{r.arr}</dd>
                </dl>
                {withAction && (
                  <Link href={quote(r.pid)} className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-lg border-2 border-sea text-[15px] font-semibold text-sea">
                    Minta penawaran<span className="sr-only"> ke {r.port}, berangkat {r.dep}</span>
                  </Link>
                )}
              </li>
            ))}
      </ul>
    </div>
  );
}
