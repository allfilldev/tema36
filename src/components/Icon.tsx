import { iconPaths, type IconName } from './icon-paths';

/** Ikon garis dekoratif (aria-hidden). Warna mengikuti currentColor. */
export function Icon({ name, size = 24, strokeWidth = 1.7, className }: { name: IconName; size?: number; strokeWidth?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      dangerouslySetInnerHTML={{ __html: iconPaths[name] }}
    />
  );
}
