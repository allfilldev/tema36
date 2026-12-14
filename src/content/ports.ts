import type { Port, Region, RegionId } from '@/lib/types';

// Disalin dari PORTS dan REGS di Main.dc.html (identik dengan PRD 6.4 dan storyboard 2.1). Data contoh.

export const regions: Region[] = [
  { id: 'sumatra', name: 'Sumatra' },
  { id: 'kalimantan', name: 'Kalimantan' },
  { id: 'sulawesi', name: 'Sulawesi' },
  { id: 'balint', name: 'Bali dan Nusa Tenggara' },
  { id: 'malpap', name: 'Maluku dan Papua' },
];

export const regionName = (id: RegionId): string => regions.find((r) => r.id === id)?.name ?? id;

const port = (
  id: string,
  name: string,
  region: RegionId,
  transitDays: [number, number],
  frequency: string,
  route: Port['route'],
  departDow: number[],
  biweekly: boolean,
  closeDaysBefore: number,
  code: string,
): Port => ({ id, name, region, transit: `${transitDays[0]} sampai ${transitDays[1]}`, transitDays, frequency, route, departDow, biweekly, closeDaysBefore, code });

export const ports: Port[] = [
  port('belawan', 'Belawan', 'sumatra', [8, 10], '1x per minggu', 'Langsung', [4], false, 3, 'HL-BLW'),
  port('palembang', 'Palembang', 'sumatra', [5, 7], '1x per minggu', 'Langsung', [3], false, 3, 'HL-PLM'),
  port('panjang', 'Panjang', 'sumatra', [3, 4], '1x per minggu', 'Langsung', [2], false, 3, 'HL-PJG'),
  port('banjarmasin', 'Banjarmasin', 'kalimantan', [3, 4], '2x per minggu', 'Langsung', [2, 5], false, 3, 'HL-BDJ'),
  port('pontianak', 'Pontianak', 'kalimantan', [4, 5], '1x per minggu', 'Langsung', [1], false, 3, 'HL-PNK'),
  port('balikpapan', 'Balikpapan', 'kalimantan', [4, 5], '1x per minggu', 'Langsung', [3], false, 3, 'HL-BPN'),
  port('makassar', 'Makassar', 'sulawesi', [4, 6], '2x per minggu', 'Langsung', [1, 4], false, 3, 'HL-MKS'),
  port('kendari', 'Kendari', 'sulawesi', [7, 9], '1x per minggu', 'Transit Makassar', [5], false, 3, 'HL-KDI'),
  port('palu', 'Palu', 'sulawesi', [8, 10], '1x per minggu', 'Transit Makassar', [2], false, 3, 'HL-PLU'),
  port('bitung', 'Bitung', 'sulawesi', [9, 11], '2 mingguan', 'Transit Makassar', [4], true, 4, 'HL-BIT'),
  port('benoa', 'Benoa', 'balint', [3, 4], '1x per minggu', 'Langsung', [2], false, 3, 'HL-BNO'),
  port('lembar', 'Lembar', 'balint', [4, 5], '1x per minggu', 'Langsung', [3], false, 3, 'HL-LMB'),
  port('kupang', 'Kupang', 'balint', [6, 8], '2 mingguan', 'Transit', [5], true, 4, 'HL-KOE'),
  port('ambon', 'Ambon', 'malpap', [9, 11], '2 mingguan', 'Transit Makassar', [1], true, 4, 'HL-AMQ'),
  port('sorong', 'Sorong', 'malpap', [11, 14], '2 mingguan', 'Transit Makassar', [2], true, 4, 'HL-SOQ'),
  port('jayapura', 'Jayapura', 'malpap', [13, 16], '2 mingguan', 'Transit Makassar', [3], true, 4, 'HL-DJJ'),
];

export const DEFAULT_PORT_ID = 'makassar';

export const findPort = (id: string | null | undefined): Port | undefined => (id ? ports.find((p) => p.id === id) : undefined);

/** Nama hari untuk pola keberangkatan statis (tabel tanpa JavaScript). */
export const DAY_NAMES = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

export const departPattern = (p: Port): string => p.departDow.map((d) => DAY_NAMES[d]).join(' dan ') + (p.biweekly ? ', dua pekan sekali' : '');

/** Catatan tetap di setiap tampilan transit. */
export const TRANSIT_NOTE = 'Perkiraan, dapat berubah. Konfirmasi ke tim kami.';
