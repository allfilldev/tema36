import type { MetadataRoute } from 'next';

/** Demo tema showcase: semua halaman tidak diindeks. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', disallow: '/' } };
}
