import { cn } from '@/lib/utils';

/** Logo All Fill Dev satu warna (mask dari /brand/allfilldev-logo.png, warna currentColor). */
export function AfdLogo({ className }: { className?: string }) {
  return (
    <span role="img" aria-label="All Fill Dev" className={cn('inline-block aspect-[480/335] w-12 text-logo-light', className)}>
      <span className="afd-logo-mark" />
    </span>
  );
}
