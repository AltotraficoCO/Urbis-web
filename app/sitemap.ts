import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/sitio';

// La portada y la política de datos.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/politica-de-datos`, changeFrequency: 'yearly', priority: 0.2 },
  ];
}
