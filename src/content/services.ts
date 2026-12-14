import type { CostStatus, Service, ServiceSlug } from '@/lib/types';

/*
 * Enam layanan (PRD 6.5). Kontainer antar pulau disalin dari Detail.dc.html dan Layanan.dc.html.
 * Lima layanan lain ditulis mengikuti struktur dan nada yang sama: satu kalimat per butir, tanpa harga,
 * tanpa klaim di luar storyboard (tidak menyebut jumlah armada atau nama pelayaran).
 * `faq` adalah indeks ke content/faq.ts.
 */

type Row = { component: string; statuses: CostStatus[]; emphasis?: boolean };
const row = (component: string, ...statuses: CostStatus[]): Row => ({ component, statuses });

export const services: Service[] = [
  {
    slug: 'kontainer-antar-pulau',
    name: 'Kontainer antar pulau',
    shortName: 'Kontainer antar pulau',
    teaser: 'FCL atau LCL, dari Tanjung Emas ke 16 pelabuhan. Ada kapal berangkat setiap pekan.',
    bullets: ['Booking ruang kapal FCL dan LCL', 'Stuffing dan lashing', 'Dokumen pengapalan (BL, packing list)'],
    image: '/images/layanan/svc-kontainer.webp',
    imageAlt: 'Kontainer warna-warni tertumpuk di yard pelabuhan',
    fit: [
      { title: 'Distributor dan toko', text: 'Stok dagangan yang perlu dikirim rutin ke toko atau cabang di pulau lain.' },
      { title: 'Pabrik dan manufaktur', text: 'Bahan baku masuk, barang jadi keluar, dalam hitungan kontainer.' },
      { title: 'Trader dan UKM', text: 'Barang yang belum cukup satu kontainer bisa dikirim LCL, mulai beberapa CBM.' },
    ],
    handles: [
      'Booking ruang di kapal',
      'Stuffing dan lashing muatan',
      'Dokumen pengapalan (BL, packing list)',
      'Koordinasi jadwal dan tutup booking',
      'Urusan di Tanjung Emas sampai kontainer naik kapal',
      'Bongkar di pelabuhan tujuan kami koordinasikan',
    ],
    process: [
      { title: 'Minta penawaran', text: 'Isi form dengan rute dan muatan Anda. Kami balas lewat WhatsApp.' },
      { title: 'Booking ruang', text: 'Setelah Anda setuju, kami pesan ruang di kapal dan kabari tanggal tutup booking.' },
      { title: 'Stuffing dan pelayaran', text: 'Barang dimuat ke kontainer, lalu kontainer naik kapal di Tanjung Emas.' },
      { title: 'Bongkar dan antar', text: 'Kontainer dibongkar di pelabuhan tujuan. Kalau perlu, kami antar sampai gudang Anda.' },
    ],
    inclusions: {
      columns: ['FCL antar pulau', 'LCL antar pulau'],
      rows: [
        row('Freight laut', 'Termasuk', 'Termasuk'),
        row('Biaya pelabuhan asal dan tujuan', 'Dirinci di penawaran', 'Dirinci di penawaran'),
        row('Dokumen pengapalan (BL, packing list)', 'Termasuk', 'Termasuk'),
        row('Stuffing dan lashing', 'Opsional', 'Termasuk'),
        row('Trucking first dan last mile', 'Opsional', 'Opsional'),
        row('Customs clearance (PPJK)', 'Tidak berlaku', 'Tidak berlaku'),
        row('Asuransi kargo', 'Opsional', 'Opsional'),
        row('Penumpukan di gudang transit', 'Opsional', 'Opsional'),
        row('Demurrage dan detention', 'Sesuai aturan pelayaran', 'Tidak berlaku'),
      ],
    },
    faq: [3, 4, 1],
  },
  {
    slug: 'freight-forwarding',
    name: 'Freight forwarding ekspor-impor',
    shortName: 'Freight forwarding',
    teaser: 'Ekspor atau impor lewat mitra pelayaran internasional. Booking dan dokumennya kami yang urus.',
    bullets: ['Booking lewat mitra pelayaran', 'Dokumen ekspor dan impor', 'Pantau jadwal kapal dan transshipment'],
    image: '/images/layanan/svc-forwarding.webp',
    imageAlt: 'Staf berompi memeriksa dokumen di dermaga, kontainer di belakangnya',
    fit: [
      { title: 'Eksportir pemula', text: 'Ekspor pertama dan belum hafal dokumennya. Kami dampingi dari awal.' },
      { title: 'Pabrik dan manufaktur', text: 'Ekspor barang jadi atau impor bahan baku yang berjalan rutin.' },
      { title: 'Trader dan UKM', text: 'Ekspor LCL mulai beberapa CBM, tanpa harus mengisi satu kontainer.' },
    ],
    handles: [
      'Booking ruang lewat mitra pelayaran internasional',
      'Penyusunan dokumen ekspor dan impor',
      'Koordinasi stuffing di Semarang',
      'Pemantauan jadwal kapal dan transshipment',
      'PEB atau PIB diurus tim PPJK kami',
      'Kabar status lewat WhatsApp sampai muatan tiba',
    ],
    process: [
      { title: 'Minta penawaran', text: 'Isi form dengan negara tujuan, pelabuhan, dan muatan Anda.' },
      { title: 'Booking lewat mitra', text: 'Kami pesan ruang di mitra pelayaran, lalu kabari jadwal kapal dan tutup booking.' },
      { title: 'Dokumen dan stuffing', text: 'Dokumen kami siapkan bersama Anda. Setelah barang dimuat, kontainer berangkat.' },
      { title: 'Tiba di tujuan', text: 'Bongkar dan dokumen di negara tujuan kami koordinasikan dengan mitra di sana.' },
    ],
    documents: [
      'Invoice komersial',
      'Packing list',
      'Bill of Lading (BL)',
      'Certificate of origin, bila diminta pembeli',
      'PEB atau PIB, tim PPJK kami yang bantu urus',
    ],
    inclusions: {
      columns: ['Ekspor-impor'],
      rows: [
        row('Freight laut', 'Termasuk'),
        row('Biaya pelabuhan asal dan tujuan', 'Dirinci di penawaran'),
        row('Dokumen pengapalan (BL, packing list)', 'Termasuk'),
        row('Stuffing dan lashing', 'Opsional'),
        row('Trucking first dan last mile', 'Opsional'),
        row('Customs clearance (PPJK)', 'Opsional'),
        row('Asuransi kargo', 'Opsional'),
        row('Demurrage dan detention', 'Sesuai aturan pelayaran'),
      ],
    },
    faq: [0, 3, 1],
  },
  {
    slug: 'customs-clearance',
    name: 'Customs clearance (PPJK)',
    shortName: 'Customs clearance',
    teaser: 'PEB untuk ekspor, PIB untuk impor. Tim PPJK kami yang mengurusnya ke bea cukai.',
    bullets: ['Pengajuan PEB dan PIB', 'Cek kode HS dan kelengkapan dokumen', 'Pendampingan saat pemeriksaan bea cukai'],
    image: '/images/layanan/svc-customs.webp',
    imageAlt: 'Staf kantor memeriksa berkas kepabeanan di meja',
    fit: [
      { title: 'Eksportir', text: 'PEB untuk barang yang Anda kirim keluar negeri dari Semarang.' },
      { title: 'Importir', text: 'PIB, lalu barang Anda dikeluarkan dari pelabuhan.' },
      { title: 'Pengirim pertama kali', text: 'Kode HS belum jelas atau dokumen belum lengkap. Kami cek dulu sebelum diajukan.' },
    ],
    handles: [
      'Cek kode HS barang',
      'Cek kelengkapan dokumen sebelum diajukan',
      'Pengajuan PEB untuk ekspor',
      'Pengajuan PIB untuk impor',
      'Pendampingan bila barang kena pemeriksaan fisik',
      'Kabar status dokumen lewat WhatsApp',
    ],
    process: [
      { title: 'Kirim dokumen', text: 'Kirim invoice, packing list, dan data muatan.' },
      { title: 'Pengecekan', text: 'Tim PPJK mengecek kode HS dan mencari dokumen yang masih kurang.' },
      { title: 'Pengajuan', text: 'PEB atau PIB kami ajukan. Kalau bea cukai minta pemeriksaan, kami dampingi.' },
      { title: 'Barang keluar', text: 'Setelah dokumen disetujui, barang boleh dimuat ke kapal atau keluar dari pelabuhan.' },
    ],
    documents: [
      'Invoice komersial',
      'Packing list',
      'Bill of Lading (BL) atau air waybill',
      'NIB dan NPWP perusahaan',
      'Izin khusus, kalau barang Anda termasuk lartas (larangan dan pembatasan)',
    ],
    inclusions: {
      columns: ['Ekspor-impor'],
      rows: [
        { component: 'Customs clearance (PPJK)', statuses: ['Termasuk'], emphasis: true },
        row('Biaya pelabuhan asal dan tujuan', 'Dirinci di penawaran'),
        row('Freight laut', 'Opsional'),
        row('Dokumen pengapalan (BL, packing list)', 'Opsional'),
        row('Trucking first dan last mile', 'Opsional'),
        row('Asuransi kargo', 'Opsional'),
        row('Demurrage dan detention', 'Sesuai aturan pelayaran'),
      ],
    },
    faq: [0, 2],
  },
  {
    slug: 'trucking',
    name: 'Trucking first dan last mile',
    shortName: 'Trucking',
    teaser: 'Truk menjemput di gudang Anda dan mengantar sampai alamat penerima di pulau tujuan.',
    bullets: ['Jemput dari gudang pengirim', 'Antar ke alamat tujuan akhir', 'Truk untuk kontainer 20 ft dan 40 ft'],
    image: '/images/layanan/svc-trucking.webp',
    imageAlt: 'Truk kontainer biru laut di jalan menuju pelabuhan',
    fit: [
      { title: 'Pabrik dan gudang', text: 'Kontainer dijemput di gudang Anda dan dibawa ke Tanjung Emas.' },
      { title: 'Distributor di pulau tujuan', text: 'Dari pelabuhan tujuan, kontainer diantar sampai gudang Anda.' },
      { title: 'Pengiriman FCL', text: 'Truknya disesuaikan dengan kontainer 20 ft atau 40 ft.' },
    ],
    handles: [
      'Jemput dari gudang pengirim',
      'Antar kontainer ke Pelabuhan Tanjung Emas',
      'Antar dari pelabuhan tujuan ke alamat akhir',
      'Truk sesuai ukuran kontainer',
      'Hari jemput diatur supaya tidak lewat tutup booking',
      'Stuffing langsung di gudang Anda, kalau perlu',
    ],
    process: [
      { title: 'Minta penawaran', text: 'Kirim alamat jemput, alamat tujuan, dan muatan.' },
      { title: 'Jadwal jemput', text: 'Kami hitung mundur dari tutup booking kapal, lalu tentukan hari jemput.' },
      { title: 'Jemput dan muat', text: 'Truk datang ke gudang Anda. Setelah dimuat, kontainer dibawa ke pelabuhan.' },
      { title: 'Antar akhir', text: 'Di pulau tujuan, kontainer diantar sampai alamat penerima.' },
    ],
    inclusions: {
      columns: ['Trucking'],
      rows: [
        row('Trucking first dan last mile', 'Termasuk'),
        row('Stuffing dan lashing', 'Opsional'),
        row('Penumpukan di gudang transit', 'Opsional'),
        row('Asuransi kargo', 'Opsional'),
        row('Biaya pelabuhan asal dan tujuan', 'Dirinci di penawaran'),
      ],
    },
    faq: [3, 1],
  },
  {
    slug: 'project-cargo',
    name: 'Project cargo',
    shortName: 'Project cargo',
    teaser: 'Alat berat dan muatan di luar ukuran kontainer. Kami survei dulu, lalu susun rencana muat.',
    bullets: ['Survei lokasi dan rencana muat', 'Lashing dan pengamanan muatan', 'Izin angkut dan pengawalan darat'],
    image: '/images/layanan/svc-project.webp',
    imageAlt: 'Alat berat diangkat crane ke atas kapal di dermaga',
    fit: [
      { title: 'Kontraktor dan proyek', text: 'Alat berat yang harus sampai di lokasi proyek di luar Jawa.' },
      { title: 'Pertambangan dan energi', text: 'Mesin dan komponen besar untuk tambang atau pembangkit.' },
      { title: 'Pabrik', text: 'Memindahkan mesin produksi ke pabrik di pulau lain.' },
    ],
    handles: [
      'Survei muatan dan lokasi bongkar',
      'Rencana muat dan pengikatan',
      'Lashing dan pengamanan muatan',
      'Memilih kapal dan crane sesuai berat muatan',
      'Izin angkut darat',
      'Pengawalan darat sampai lokasi',
    ],
    process: [
      { title: 'Ceritakan muatan', text: 'Kirim jenis kargo, dimensi, dan berat per unit. Foto muatan juga sangat membantu.' },
      { title: 'Survei', text: 'Tim kami melihat langsung muatan dan lokasinya, lalu menyusun rencana muat.' },
      { title: 'Muat dan berlayar', text: 'Muatan diangkat ke kapal dan diikat sesuai rencana, lalu berangkat dari Tanjung Emas.' },
      { title: 'Bongkar dan antar', text: 'Di tujuan, muatan dibongkar lalu dikawal lewat darat sampai lokasi proyek.' },
    ],
    documents: [
      'Daftar muatan dengan dimensi dan berat per unit',
      'Gambar teknis atau foto muatan',
      'Titik bongkar dan kondisi jalan menuju lokasi',
      'Izin angkut darat, kami bantu urus',
    ],
    inclusions: {
      columns: ['Project cargo'],
      rows: [
        row('Freight laut', 'Dirinci di penawaran'),
        row('Biaya pelabuhan asal dan tujuan', 'Dirinci di penawaran'),
        row('Dokumen pengapalan (BL, packing list)', 'Termasuk'),
        row('Stuffing dan lashing', 'Termasuk'),
        row('Trucking first dan last mile', 'Opsional'),
        row('Customs clearance (PPJK)', 'Opsional'),
        row('Asuransi kargo', 'Opsional'),
      ],
    },
    faq: [2, 1, 3],
  },
  {
    slug: 'gudang-transit',
    name: 'Gudang transit',
    shortName: 'Gudang transit',
    teaser: 'Barang menunggu di dekat pelabuhan, lalu dimuat ke kontainer menjelang kapal berangkat.',
    bullets: ['Penumpukan sementara', 'Stuffing ke kontainer', 'Konsolidasi LCL'],
    image: '/images/layanan/svc-gudang.webp',
    imageAlt: 'Gudang transit luas berisi palet dan forklift',
    fit: [
      { title: 'Muatan LCL', text: 'Beberapa kiriman kecil digabung dalam satu kontainer.' },
      { title: 'Pengirim dari luar Semarang', text: 'Barang dari luar kota bisa datang lebih awal dan menunggu di dekat pelabuhan.' },
      { title: 'Stok bertahap', text: 'Barang dikumpulkan dulu, baru dikirim setelah jumlahnya cukup.' },
    ],
    handles: [
      'Penumpukan sementara dekat pelabuhan',
      'Stuffing ke kontainer',
      'Konsolidasi LCL',
      'Jumlah koli dihitung saat barang masuk',
      'Koordinasi dengan jadwal tutup booking',
      'Trucking ke dermaga',
    ],
    process: [
      { title: 'Minta penawaran', text: 'Kirim jenis muatan, jumlah, dan perkiraan lama simpan.' },
      { title: 'Barang masuk', text: 'Barang diterima di gudang dan jumlah kolinya dihitung.' },
      { title: 'Stuffing', text: 'Menjelang tutup booking, barang dimuat ke kontainer.' },
      { title: 'Ke dermaga', text: 'Kontainer dibawa ke dermaga Tanjung Emas, siap naik kapal.' },
    ],
    inclusions: {
      columns: ['Gudang transit'],
      rows: [
        row('Penumpukan di gudang transit', 'Termasuk'),
        row('Stuffing dan lashing', 'Opsional'),
        row('Konsolidasi LCL', 'Opsional'),
        row('Trucking first dan last mile', 'Opsional'),
        row('Asuransi kargo', 'Opsional'),
      ],
    },
    faq: [4, 1],
  },
];

export const serviceNav = services.map(({ slug, name, shortName }) => ({ slug, name, shortName }));

export const findService = (slug: string): Service | undefined => services.find((s) => s.slug === slug);

export const serviceSlugs: ServiceSlug[] = services.map((s) => s.slug);

export const INCLUSIONS_NOTE = 'Situs ini tidak mencantumkan harga. Setiap komponen di atas kami rinci di penawaran.';
