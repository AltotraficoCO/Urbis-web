import { jsonLd } from './atos-seo';
import { AMENIDADES, DIRECCION, HABITACIONES, MAPS_URL, TIPOLOGIAS } from './proyecto';
import { SITE_URL } from './sitio';

const metros = (area: string) => Number(area.replace(' m²', '').replace(',', '.'));

/** Urbis EU es un proyecto, no una empresa: por eso ApartmentComplex. Solo datos que la página muestra, y sin precio. */
export function proyectoJsonLd(): string {
  return jsonLd({
    '@context': 'https://schema.org',
    '@type': 'ApartmentComplex',
    '@id': `${SITE_URL}/#proyecto`,
    name: 'Urbis EU',
    url: `${SITE_URL}/`,
    description: 'Proyecto de apartamentos de vivienda de interés social (VIS) sobre planos en Torices, Cartagena de Indias.',
    image: `${SITE_URL}/assets/web/urbis-hero-mar.jpg`,
    address: { '@type': 'PostalAddress', streetAddress: DIRECCION.split(',')[0], addressLocality: 'Cartagena de Indias', addressRegion: 'Bolívar', addressCountry: 'CO' },
    hasMap: MAPS_URL,
    amenityFeature: AMENIDADES.map(a => ({ '@type': 'LocationFeatureSpecification', name: 'etapa2' in a ? `${a.nombre} (Etapa 2)` : a.nombre, value: true })),
    containsPlace: TIPOLOGIAS.map(t => ({
      '@type': 'Apartment',
      name: `Apartamento tipo ${t.k}`,
      numberOfBedrooms: HABITACIONES,
      floorSize: { '@type': 'QuantitativeValue', value: metros(t.construida), unitCode: 'MTK' },
    })),
  });
}
