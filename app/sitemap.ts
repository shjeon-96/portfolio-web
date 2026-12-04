import type { MetadataRoute } from 'next';
import { getSitemapRouteEntries } from '@/lib/routes';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return getSitemapRouteEntries();
}
