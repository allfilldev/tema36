/** Tautan ke form Minta penawaran dengan nilai awal. Spasi ditulis %20 seperti contoh PRD. */
export function quoteHref(params: Record<string, string | undefined> = {}): string {
  const q = Object.entries(params)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}=${encodeURIComponent(v as string)}`)
    .join('&');
  return q ? `/minta-penawaran?${q}` : '/minta-penawaran';
}
