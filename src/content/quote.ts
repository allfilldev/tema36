// Opsi form Minta penawaran (MintaPenawaran.dc.html, PRD 8.4).

export type CargoType = 'fcl20' | 'fcl40' | 'lcl' | 'project';
export type YesNo = 'ya' | 'tidak' | 'belum';

export const cargoTypes: { id: CargoType; name: string }[] = [
  { id: 'fcl20', name: 'FCL 20 ft' },
  { id: 'fcl40', name: 'FCL 40 ft atau 40 ft HC' },
  { id: 'lcl', name: 'LCL (dalam CBM)' },
  { id: 'project', name: 'Project cargo' },
];

export const yesNo: { id: YesNo; name: string }[] = [
  { id: 'belum', name: 'Belum tahu' },
  { id: 'ya', name: 'Ya' },
  { id: 'tidak', name: 'Tidak' },
];

export const yesNoLabel: Record<YesNo, string> = { ya: 'Ya', tidak: 'Tidak', belum: 'Belum tahu' };

export const stepNames = ['Rute dan layanan', 'Muatan', 'Perusahaan dan kontak', 'Tinjau'];

/** Batas berat per kontainer (kg). Di atas batas, lanjut ditahan; angka tidak pernah diubah diam-diam. */
export const weightLimits = {
  fcl20: { kg: 28200, message: '20 ft maksimal sekitar 28,2 ton (bervariasi per pelayaran). Tambah kontainer atau tanya tim kami.' },
  fcl40: { kg: 26500, message: '40 ft HC maksimal sekitar 26,5 ton. Tambah kontainer atau tanya tim kami.' },
} as const;

export const LCL_MAX_CBM = 33;
export const LCL_OVER_MESSAGE = 'Volume LCL di atas sekitar 33 CBM. Bandingkan dengan FCL, atau tanya tim kami.';
export const PROJECT_MESSAGE = 'Tim kami akan memeriksa dimensi dan berat.';
export const INTERNATIONAL_NOTE = 'Pelayaran internasional kami jalankan lewat mitra.';
export const CUSTOMS_HINT = 'Anda belum perlu menyiapkan semua dokumen, kami bantu setelah pesan terkirim.';
export const REVIEW_NOTE = 'Belum ada harga di sini. Tim kami membalas dengan penawaran lewat WhatsApp.';
export const PROJECT_DONE_NOTE = 'Untuk project cargo, biasanya kami jadwalkan survei dan kirim rencana muat sebelum penawaran akhir.';

export const prepareList = ['Rute dan jenis layanan', 'Jenis muatan, komoditas, dan perkiraan berat', 'Nama perusahaan dan nomor WhatsApp PIC'];
export const PRIVACY_NOTE = 'Isian form ini tidak dikirim ke server mana pun. Pesannya dibuka di WhatsApp Anda, dan Anda sendiri yang menekan kirim. Harga dirinci di penawaran.';
