import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Kicker (kotak oksida 10 px) + H2 section. `tone` dark untuk latar tinta. */
export function SectionHeading({
  kicker,
  title,
  tone = 'light',
  size = 'lg',
  id,
  className,
  children,
}: {
  kicker?: string;
  title: ReactNode;
  tone?: 'light' | 'dark';
  size?: 'lg' | 'sm';
  id?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={className}>
      {kicker && <p className={cn('kicker mb-3.5', tone === 'dark' ? 'text-sea-light' : 'text-sea')}>{kicker}</p>}
      <h2 id={id} className={cn(size === 'lg' ? 'h2' : 'h2-sm', tone === 'dark' ? 'text-white' : 'text-ink')}>
        {title}
      </h2>
      {children}
    </div>
  );
}
