import { ports, regionName } from '@/content/ports';
import { RouteFinder } from './RouteFinder';

/**
 * Kartu pencari rute menimpa dasar hero sebesar -72 px. Tanpa JavaScript (R3): diganti tabel statis
 * seluruh pelabuhan.
 */
export function RouteFinderSection() {
  return (
    <div id="rute" className="wrap relative z-[2] -mt-[72px]">
      <div className="js-only">
        <RouteFinder />
      </div>
      <div className="no-js-only rounded-[14px] border border-line bg-white p-[clamp(20px,3vw,40px)] shadow-[0_14px_36px_rgba(12,27,38,0.14)]">
        <h2 className="h2-sm text-ink">Perkiraan transit dari Semarang (Tanjung Emas).</h2>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-[15px] text-ink">
            <caption className="sr-only">Perkiraan transit dan frekuensi ke 16 pelabuhan</caption>
            <thead>
              <tr className="bg-surface text-left">
                <th scope="col" className="px-3 py-2.5 font-semibold">Pelabuhan</th>
                <th scope="col" className="px-3 py-2.5 font-semibold">Wilayah</th>
                <th scope="col" className="px-3 py-2.5 font-semibold">Transit (hari)</th>
                <th scope="col" className="px-3 py-2.5 font-semibold">Frekuensi</th>
                <th scope="col" className="px-3 py-2.5 font-semibold">Rute</th>
              </tr>
            </thead>
            <tbody>
              {ports.map((p) => (
                <tr key={p.id} className="border-t border-line">
                  <th scope="row" className="px-3 py-2 text-left font-semibold">{p.name}</th>
                  <td className="px-3 py-2">{regionName(p.region)}</td>
                  <td className="px-3 py-2 tnum">{p.transit}</td>
                  <td className="px-3 py-2">{p.frequency}</td>
                  <td className="px-3 py-2">{p.route}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[13px] text-text-muted">Perkiraan, dapat berubah. Konfirmasi ke tim kami.</p>
      </div>
    </div>
  );
}
