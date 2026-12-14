import { Reveal } from '@/components/motion/Reveal';
import { ArrowLink } from '@/components/ui/TextLink';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CONTAINER_NOTE, containers } from '@/content/containers';

const card = 'flex min-w-0 flex-[1_1_420px] flex-col gap-[18px] rounded-xl border border-line bg-white p-[clamp(20px,2.4vw,32px)]';
const cell = 'border-t border-line px-3.5 py-3 text-left text-[15px] tnum';

export function Tools() {
  return (
    <section className="section bg-white">
      <div className="wrap">
        <SectionHeading kicker="Alat bantu" title="Hitung dulu, minta penawaran kemudian." className="mb-7" />
        <div className="flex flex-wrap gap-6">
          <Reveal className={card}>
            <h3 className="font-display text-2xl font-bold text-ink">Kalkulator volume (CBM)</h3>
            <p className="leading-[1.55] text-text">Isi ukuran dan jumlah koli. Anda langsung tahu total CBM-nya dan berapa persen kontainer 20 ft yang terpakai.</p>
            <div className="flex flex-col gap-3 rounded-lg bg-surface p-4 text-[15px] text-ink tnum">
              <div className="flex flex-wrap justify-between gap-3">
                <span>60 x 50 x 40 cm, 50 koli</span>
                <strong>6,0 CBM</strong>
              </div>
              <div className="h-2.5 overflow-hidden rounded-[5px] bg-line" role="img" aria-label="Sekitar 18 persen dari kontainer 20 ft">
                <div className="h-full w-[18%] bg-sea" />
              </div>
              <span className="text-[13px] text-text-muted">Sekitar 18% dari kontainer 20 ft. Contoh perhitungan.</span>
            </div>
            <div>
              <ArrowLink href="/alat-bantu">Hitung muatan Anda</ArrowLink>
            </div>
          </Reveal>
          <Reveal index={1} className={card}>
            <h3 className="font-display text-2xl font-bold text-ink">Spesifikasi kontainer</h3>
            <p className="leading-[1.55] text-text">Ukuran dalam, volume, dan batas muatan. Berguna sebelum memilih 20 ft atau 40 ft.</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[340px] border-collapse text-ink">
                <thead>
                  <tr className="bg-surface">
                    <th scope="col" className={cell.replace('border-t ', '') + ' font-semibold'}>Tipe</th>
                    <th scope="col" className={cell.replace('border-t ', '') + ' font-semibold'}>Volume</th>
                    <th scope="col" className={cell.replace('border-t ', '') + ' font-semibold'}>Muatan maks.</th>
                  </tr>
                </thead>
                <tbody>
                  {containers.map((c) => (
                    <tr key={c.type}>
                      <th scope="row" className={cell + ' font-semibold'}>{c.type}</th>
                      <td className={cell}>{c.volume}</td>
                      <td className={cell}>{c.maxLoad}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <span className="text-[13px] text-text-muted">{CONTAINER_NOTE}</span>
            <div>
              <ArrowLink href="/alat-bantu#spesifikasi">Lihat semua spesifikasi</ArrowLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
