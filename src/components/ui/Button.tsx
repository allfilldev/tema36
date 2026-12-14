import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Varian tombol canvas: biru laut (utama di latar terang), putih (utama di latar gelap),
 * garis putih (sekunder di latar gelap), garis biru (sekunder di latar terang), tinta (sekunder gelap).
 * Merah oksida tidak pernah menjadi tombol.
 */
export type ButtonVariant = 'sea' | 'white' | 'outline-white' | 'outline-sea' | 'line' | 'ink';
type Size = 'md' | 'sm';

const base =
  'inline-flex items-center justify-center gap-2 rounded-lg border-2 text-center font-semibold transition-[background-color,border-color,color,opacity] duration-200 disabled:cursor-not-allowed disabled:opacity-50';

const variants: Record<ButtonVariant, string> = {
  sea: 'border-sea bg-sea text-white hover:border-sea-hover hover:bg-sea-hover',
  white: 'border-white bg-white text-ink hover:bg-surface hover:border-surface',
  'outline-white': 'border-white bg-transparent text-white hover:bg-white/10',
  'outline-sea': 'border-sea bg-white text-sea hover:bg-sea-tint',
  line: 'border-line bg-white text-ink hover:border-ink',
  ink: 'border-ink bg-ink text-white hover:opacity-90',
};

const sizes: Record<Size, string> = {
  md: 'min-h-12 px-6 text-base',
  sm: 'min-h-11 px-4 text-[15px]',
};

export function buttonClass(variant: ButtonVariant = 'sea', size: Size = 'md', className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type CommonProps = { variant?: ButtonVariant; size?: Size; className?: string; children: ReactNode };

/** Tautan bergaya tombol. Tautan eksternal (wa.me) membuka tab baru. */
export function ButtonLink({ href, variant, size, className, children, ...rest }: CommonProps & Omit<ComponentProps<'a'>, 'className' | 'children'> & { href: string }) {
  const cls = buttonClass(variant, size, className);
  if (href.startsWith('http')) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...(rest as object)}>
      {children}
    </Link>
  );
}

export function Button({ variant, size, className, children, type = 'button', ...rest }: CommonProps & Omit<ComponentProps<'button'>, 'className' | 'children'>) {
  return (
    <button type={type} className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}
