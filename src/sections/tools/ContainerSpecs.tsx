import { CONTAINER_ROW_NOTE, CONTAINER_SOURCE_NOTE, containers } from '@/content/containers';

const cell = 'border-t border-line px-4 py-3.5 text-left text-[15px] tnum';

/** Tabel spesifikasi kontainer. Di bawah 768 px menjadi kartu baris. */
export function ContainerSpecs() {
  return (
    <div className="flex flex-col gap-4">
      <div className="hidden overflow-hidden rounded-[10px] border border-line bg-white md:block">
        <table className="w-full border-collapse text-ink">
          <caption className="sr-only">Spesifikasi tiga tipe kontainer umum</caption>
          <thead>
            <tr className="bg-surface">
              {['Tipe', 'Ukuran dalam (P x L x T)', 'Volume', 'Muatan maksimal', 'Catatan'].map((h) => (
                <th key={h} scope="col" className={cell.replace('border-t ', '') + ' font-semibold'}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {containers.map((c) => (
              <tr key={c.type}>
                <th scope="row" className={cell + ' font-semibold'}>{c.type}</th>
                <td className={cell}>{c.inner}</td>
                <td className={cell}>{c.volume}</td>
                <td className={cell}>{c.maxLoad}</td>
                <td className={cell + ' text-text-muted'}>{CONTAINER_ROW_NOTE}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul aria-label="Spesifikasi tiga tipe kontainer umum" className="flex flex-col gap-3 md:hidden">
        {containers.map((c) => (
          <li key={c.type} className="rounded-[10px] border border-line bg-white p-4">
            <p className="font-display text-lg font-bold text-ink">{c.type}</p>
            <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[15px] tnum">
              <dt className="text-text-muted">Ukuran dalam</dt>
              <dd className="text-ink">{c.inner}</dd>
              <dt className="text-text-muted">Volume</dt>
              <dd className="text-ink">{c.volume}</dd>
              <dt className="text-text-muted">Muatan maks.</dt>
              <dd className="text-ink">{c.maxLoad}</dd>
              <dt className="text-text-muted">Catatan</dt>
              <dd className="text-text-muted">{CONTAINER_ROW_NOTE}</dd>
            </dl>
          </li>
        ))}
      </ul>
      <p className="text-sm text-text-muted">{CONTAINER_SOURCE_NOTE}</p>
    </div>
  );
}
