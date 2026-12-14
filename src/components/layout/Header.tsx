import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { buttonClass } from '@/components/ui/Button';
import { nav, site, type NavId } from '@/content/site';
import { cn } from '@/lib/utils';
import { HeaderShell } from './HeaderShell';
import { MobileMenu } from './MobileMenu';

/**
 * Header menempel (PRD 9). Desktop (xl ke atas): bar utilitas 36 px tinta + bar utama 76 px.
 * Header menempel dengan top -36 px, jadi bar utilitas ikut tergulir dan bar utama tetap di atas.
 * Di bawah xl: header HP 64 px (mark, "Minta penawaran", tombol menu), tanpa bar utilitas.
 */
export function Header({ active = 'none' }: { active?: NavId }) {
  return (
    <HeaderShell>
      <div className="on-ink hidden h-9 bg-ink text-sm text-text-on-ink xl:block">
        <div className="wrap flex h-full items-center justify-between gap-4">
          <span>
            WhatsApp {site.contact.whatsappDisplay} &nbsp;·&nbsp; {site.contact.hours}
          </span>
          <Link href="/kontak#status" className="font-medium text-sea-light hover:underline">
            Tanya status kiriman
          </Link>
        </div>
      </div>
      <div className="border-b border-line bg-white">
        <div className="wrap hidden h-[76px] items-center justify-between gap-6 xl:flex">
          <Logo />
          <nav aria-label="Navigasi utama" className="flex items-center gap-7 text-base font-medium">
            {nav.map((item) => {
              const isActive = item.id === active;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn('border-b-[3px] py-2 text-ink transition-opacity hover:opacity-70', isActive ? 'border-sea' : 'border-transparent')}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <Link href="/minta-penawaran" className={buttonClass('sea', 'sm', 'min-h-11 px-5 text-base')}>
            Minta penawaran
          </Link>
        </div>
        <MobileMenu active={active} />
      </div>
    </HeaderShell>
  );
}
