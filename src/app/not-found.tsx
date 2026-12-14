import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { buttonClass } from '@/components/ui/Button';

export const metadata: Metadata = { title: 'Halaman tidak ditemukan' };

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="bg-surface">
        <section className="wrap flex min-h-[60vh] flex-col items-start justify-center gap-5 py-20">
          <p className="kicker text-sea">404</p>
          <h1 className="h1-page max-w-[760px] text-ink">Halaman ini tidak ada di rute kami.</h1>
          <p className="lead max-w-[620px] text-text">Tautannya mungkin sudah berubah. Mulai lagi dari beranda, atau lihat daftar pelabuhan kami.</p>
          <div className="flex flex-wrap gap-3 max-sm:w-full max-sm:flex-col">
            <Link href="/" className={buttonClass('sea')}>
              Ke beranda
            </Link>
            <Link href="/jaringan" className={buttonClass('line')}>
              Lihat jaringan
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
