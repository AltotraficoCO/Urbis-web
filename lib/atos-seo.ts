import seo from '@/atos/seo.json';

// SEO que escribe AT OS en atos/seo.json (ver atos/README.md). El código solo
// lo lee: título, descripción y preguntas frecuentes por ruta.

export interface PreguntaFrecuente {
  pregunta: string;
  respuesta: string;
}

export interface SeoPagina {
  titulo?: string;
  descripcion?: string;
  faq?: PreguntaFrecuente[];
}

const paginas = (seo as { paginas?: Record<string, SeoPagina> }).paginas ?? {};

export function seoDe(ruta: string): SeoPagina {
  return paginas[ruta] ?? {};
}

/** Las preguntas de la ruta. La página las muestra y el schema las repite: Google pide que coincidan. */
export function faqDe(ruta: string): PreguntaFrecuente[] {
  return (seoDe(ruta).faq ?? []).filter((f) => f.pregunta?.trim() && f.respuesta?.trim());
}

/** Datos listos para un <script type="application/ld+json">. Sin `<` crudo: evita cerrar el <script> (guía JSON-LD de Next). */
export function jsonLd(schema: object): string {
  return JSON.stringify(schema).replace(/</g, '\\u003c');
}

/** Schema FAQPage, o null si no hay preguntas. */
export function faqJsonLd(ruta: string): string | null {
  const faq = faqDe(ruta);
  if (faq.length === 0) return null;
  return jsonLd({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.pregunta,
      acceptedAnswer: { '@type': 'Answer', text: f.respuesta },
    })),
  });
}
