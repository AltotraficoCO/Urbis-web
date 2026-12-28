import type { MetadataRoute } from 'next';
import { RUTA_DISPONIBILIDAD } from '@/lib/disponibilidad';
import { RUTA_TORICES } from '@/lib/proyecto';
import { SITE_URL } from '@/lib/sitio';

// La portada, la disponibilidad, la página de Torices y la política de datos.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}${RUTA_DISPONIBILIDAD}`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}${RUTA_TORICES}`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/politica-de-datos`, changeFrequency: 'yearly', priority: 0.2 },
  ];
}
