import { cn } from '@/lib/utils';

/** Gaya chip wilayah (canvas: pil 44 px, terpilih tinta). */
export const chipClass = (on: boolean, className?: string) =>
  cn(
    'inline-flex min-h-11 flex-none items-center whitespace-nowrap rounded-full border-2 px-[18px] text-[15px] font-semibold transition-colors',
    on ? 'border-ink bg-ink text-white' : 'border-line-strong bg-white text-ink hover:border-ink',
    className,
  );

/** Gaya kartu pilihan form (canvas: latar #EAF3F9 dan garis biru laut saat terpilih). */
export const choiceClass = (on: boolean, className?: string) =>
  cn(
    'flex min-h-[76px] flex-col items-start justify-between gap-1.5 rounded-[10px] border-2 px-4 py-3.5 text-left text-ink transition-colors',
    on ? 'border-sea bg-sea-tint' : 'border-line-strong bg-white hover:border-sea',
    className,
  );

/** Input dan select form. */
export const fieldClass = (invalid?: boolean, className?: string) =>
  cn(
    'block min-h-12 w-full rounded-lg border-2 bg-white px-3.5 text-base text-ink placeholder:text-text-muted/80',
    invalid ? 'border-error' : 'border-line-strong focus:border-sea',
    className,
  );
