import { departPattern, ports } from '@/content/ports';
import type { Port } from '@/lib/types';

/**
 * Pola keberangkatan statis (hari berangkat, frekuensi, tutup booking). Dirender server untuk keadaan
 * tanpa JavaScript, karena tanggal nyata dihitung di browser (PRD 8.2).
 */
export function PortPatternTable({ list = ports, caption }: { list?: Port[]; caption: string }) {
  return (
    <div className="overflow-x-auto rounded-[10px] border border-line bg-white">
      <table className="w-full min-w-[560px] border-collapse text-[15px] text-ink">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-ink text-left text-sm text-white">
            <th scope="col" className="px-4 py-3 font-semibold">Pelabuhan</th>
            <th scope="col" className="px-4 py-3 font-semibold">Hari berangkat</th>
            <th scope="col" className="px-4 py-3 font-semibold">Frekuensi</th>
            <th scope="col" className="px-4 py-3 font-semibold">Tutup booking</th>
            <th scope="col" className="px-4 py-3 font-semibold">Transit (hari)</th>
          </tr>
        </thead>
        <tbody>
          {list.map((p) => (
            <tr key={p.id} className="border-t border-line">
              <th scope="row" className="px-4 py-2.5 text-left font-semibold">
                {p.name} <span className="font-normal text-text-muted">{p.code}</span>
              </th>
              <td className="px-4 py-2.5">{departPattern(p)}</td>
              <td className="px-4 py-2.5">{p.frequency}</td>
              <td className="px-4 py-2.5">{p.closeDaysBefore} hari sebelum berangkat</td>
              <td className="px-4 py-2.5 tnum">{p.transit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
