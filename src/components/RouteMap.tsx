import type { CSSProperties } from 'react';
import { MAP_H, MAP_INA, MAP_OTH, MAP_POINTS, MAP_W } from '@/content/map';
import { ports, regions } from '@/content/ports';
import { routePath } from '@/lib/map';
import type { RegionId } from '@/lib/types';

const HUB = MAP_POINTS.semarang;
const LABEL = { fontFamily: 'var(--font-plex), sans-serif', fontWeight: 600, fontSize: 19, paintOrder: 'stroke' } as const;

type Props = {
  /** band: latar tinta, statis (Beranda). live: latar terang, chip dan pin (Jaringan). */
  mode: 'band' | 'live';
  /** Opacity kelompok rute per wilayah (mode live): 1 terpilih, 0.2 lainnya. */
  regionOpacity?: Partial<Record<RegionId, number>>;
  selected?: string | null;
  /** Klik pin (mode live). Tanpa handler, pin tidak dapat diklik (ilustrasi HP). */
  onPick?: (id: string) => void;
  className?: string;
};

/**
 * Peta SVG buatan sendiri (PRD 8.1): satu svg viewBox 960 x 360, rute kurva kuadrat dari Semarang.
 * Setiap rute memakai pathLength=1 dan dasharray 1, digambar lewat CSS saat terlihat ([data-draw]).
 */
export function RouteMap({ mode, regionOpacity, selected, onPick, className }: Props) {
  const band = mode === 'band';
  let i = 0;
  return (
    <svg
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      role="img"
      aria-label="Peta sederhana rute dari Semarang ke 16 pelabuhan tujuan"
      data-draw=""
      className={className}
      style={{ width: '100%', height: 'auto', display: 'block' }}
    >
      <path d={MAP_OTH} fill={band ? '#132D3D' : '#E7EDF1'} />
      <path d={MAP_INA} fill={band ? '#1B3A4D' : '#D5DFE6'} />
      {regions.map((r) => (
        <g key={r.id} className="map-group" style={{ opacity: regionOpacity?.[r.id] ?? 1 }}>
          {ports
            .filter((p) => p.region === r.id)
            .map((p) => {
              const pt = MAP_POINTS[p.id];
              const style = { '--i': i++ } as CSSProperties;
              return (
                <g key={p.id} style={style}>
                  <path
                    className="route"
                    d={routePath(HUB, pt)}
                    fill="none"
                    stroke={band ? '#4FB0E3' : '#0E6FA6'}
                    strokeWidth={band ? 1.4 : 1.8}
                    strokeLinecap="round"
                    opacity={band ? 0.75 : 1}
                    pathLength={1}
                    strokeDasharray={1}
                  />
                  {band ? (
                    <circle className="pin" cx={pt[0]} cy={pt[1]} r={4.5} fill="#fff" />
                  ) : (
                    <circle className="pin" cx={pt[0]} cy={pt[1]} r={5.5} fill="#fff" stroke="#0E6FA6" strokeWidth={2.5} />
                  )}
                </g>
              );
            })}
        </g>
      ))}
      {!band &&
        ports.map((p) => {
          const [x, y] = MAP_POINTS[p.id];
          const on = selected === p.id;
          return (
            <g key={p.id}>
              <circle cx={x} cy={y} r={12} fill="none" stroke="#B8402B" strokeWidth={3} style={{ opacity: on ? 1 : 0, transition: 'opacity .2s' }} />
              {onPick && (
                <circle cx={x} cy={y} r={16} fill="transparent" style={{ cursor: 'pointer' }} onClick={() => onPick(p.id)}>
                  <title>{p.name}</title>
                </circle>
              )}
              {on && (
                <text x={x} y={y - 18} textAnchor="middle" fill="#0C1B26" stroke="#fff" strokeWidth={5} style={LABEL}>
                  {p.name}
                </text>
              )}
            </g>
          );
        })}
      {band ? (
        <>
          <circle cx={HUB[0]} cy={HUB[1]} r={13} fill="#E0674F" opacity={0.35} />
          <circle cx={HUB[0]} cy={HUB[1]} r={7} fill="#E0674F" />
        </>
      ) : (
        <>
          <circle cx={HUB[0]} cy={HUB[1]} r={9} fill="#B8402B" stroke="#fff" strokeWidth={3} />
          <text x={HUB[0]} y={HUB[1] + 30} textAnchor="middle" fill="#0C1B26" stroke="#fff" strokeWidth={5} style={LABEL}>
            Semarang
          </text>
        </>
      )}
    </svg>
  );
}
