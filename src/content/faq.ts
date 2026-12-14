import type { FaqItem } from '@/lib/types';

// Enam pertanyaan (Main.dc.html dan storyboard 2.7). Urutan dipakai sebagai indeks di services.ts.
export const faq: FaqItem[] = [
  {
    q: 'Dokumen apa yang saya perlukan?',
    a: 'Untuk antar pulau, biasanya cukup invoice dan packing list. Ekspor-impor butuh tambahan dokumen kepabeanan, dan tim PPJK kami yang membantu menyiapkannya.',
  },
  { q: 'Apakah kargo saya otomatis diasuransikan?', a: 'Tidak. Asuransi kargo opsional. Untuk muatan bernilai tinggi, kami sarankan Anda mengambilnya.' },
  {
    q: 'Barang apa yang tidak bisa dikirim?',
    a: 'Barang yang dilarang hukum tidak kami terima. Bahan berbahaya dan barang yang dibatasi perlu deklarasi dan izin. Tanyakan dulu ke tim kami sebelum booking.',
  },
  {
    q: 'Bagaimana biaya dihitung?',
    a: 'FCL dihitung per kontainer. LCL dihitung per CBM atau per ton, diambil yang lebih besar. Rincian tiap komponen biaya ada di penawaran.',
  },
  {
    q: 'Apa beda FCL dan LCL?',
    a: 'FCL artinya satu kontainer dipakai satu pengirim. LCL artinya Anda berbagi kontainer dengan pengirim lain dan ditagih sesuai volume atau berat barang Anda.',
  },
  {
    q: 'Bisakah saya melacak kiriman?',
    a: 'Situs ini tidak menampilkan posisi kapal. Kirim nomor BL atau nomor booking lewat form Tanya status kiriman, nanti tim kami membalas lewat WhatsApp.',
  },
];
