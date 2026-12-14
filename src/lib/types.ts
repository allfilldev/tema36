// Tipe konten PRD 6.1, ditambah tipe jadwal dan form yang dipakai lib/.
import type { IconName } from '@/components/icon-paths';

export type RegionId = 'sumatra' | 'kalimantan' | 'sulawesi' | 'balint' | 'malpap';

export type Region = { id: RegionId; name: string };

export type RouteKind = 'Langsung' | 'Transit Makassar' | 'Transit';

export type Port = {
  id: string;
  name: string;
  region: RegionId;
  /** Hari transit, tampil apa adanya: '4 sampai 6'. */
  transit: string;
  /** Dipakai untuk perkiraan tiba. */
  transitDays: [number, number];
  frequency: string;
  route: RouteKind;
  /** Hari berangkat, 0 = Minggu ... 6 = Sabtu. */
  departDow: number[];
  /** true: berangkat tiap dua pekan (paritas terhadap epoch). */
  biweekly: boolean;
  /** Tutup booking N hari sebelum berangkat. */
  closeDaysBefore: number;
  code: string;
};

export type Site = {
  name: 'Haluan';
  tagline: string;
  url: string;
  hub: string;
  description: string;
  contact: {
    whatsapp: string;
    whatsappDisplay: string;
    email: string;
    address: string;
    mapsUrl: string;
    hours: string;
    instagram: { url: string; handle: string };
  };
  scheduleUpdated?: string;
};

export type CostStatus = 'Termasuk' | 'Opsional' | 'Dirinci di penawaran' | 'Tidak berlaku' | 'Sesuai aturan pelayaran';

export type ServiceSlug = 'kontainer-antar-pulau' | 'freight-forwarding' | 'customs-clearance' | 'trucking' | 'project-cargo' | 'gudang-transit';

export type Service = {
  slug: ServiceSlug;
  name: string;
  /** Nama pendek untuk footer. */
  shortName: string;
  teaser: string;
  bullets: string[];
  image: string;
  imageAlt: string;
  fit: { title: string; text: string }[];
  handles: string[];
  process: { title: string; text: string }[];
  documents?: string[];
  inclusions: { columns: string[]; rows: { component: string; statuses: CostStatus[]; emphasis?: boolean }[] };
  faq: number[];
};

export type FaqItem = { q: string; a: string };
export type Step = { no: string; title: string; text: string };
export type Industry = { icon: IconName; name: string };
export type Advantage = { title: string; text: string };
export type Stat = { value: number; suffix?: string; label: string; detail: string };
export type Testimonial = { quote: string; name: string; role: string; avatar: string };
export type ContainerSpec = { type: '20 ft' | '40 ft' | '40 ft HC'; inner: string; volume: string; maxLoad: string };
export type Job = { title: string; place: string };

export type ScheduleConfig = { noSailing: string[]; epoch: Date; weeksAhead: number };

export type ScheduleRow = {
  key: string;
  t: number;
  code: string;
  port: string;
  region: string;
  dep: string;
  close: string;
  arr: string;
  pid: string;
};
