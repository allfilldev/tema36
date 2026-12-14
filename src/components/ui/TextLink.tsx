import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon } from '@/components/Icon';
import { cn } from '@/lib/utils';

/** Tautan teks biru laut dengan panah (canvas: "Lihat semua jadwal", "Hitung muatan Anda"). */
export function ArrowLink({ href, children, className, tone = 'light' }: { href: string; children: ReactNode; className?: string; tone?: 'light' | 'dark' }) {
  return (
    <Link href={href} className={cn('group inline-flex min-h-11 items-center gap-2 text-base font-semibold', tone === 'dark' ? 'text-sea-light' : 'text-sea', className)}>
      <span className="group-hover:underline">{children}</span>
      <Icon name="arrow" size={18} strokeWidth={2} className="transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
