import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import FichaProyecto from '@/components/FichaProyecto';
import Pie from '@/components/Pie';
import Preguntas from '@/components/Preguntas';
import SelloVigilado from '@/components/SelloVigilado';
import r from '@/components/Recorrido.module.css';
import { faqDe, faqJsonLd, seoDe } from '@/lib/atos-seo';
import { AMENIDADES, COMPRA, DIRECCION, HABITACIONES, INDICACIONES, MAPS_URL, RUTA_TORICES, TIPOLOGIAS, TOPE_VIS } from '@/lib/proyecto';
import s from './torices.module.css';

const { titulo, descripcion } = seoDe(RUTA_TORICES);

export const metadata: Metadata = {
  title: titulo,
  description: descripcion,
  alternates: { canonical: RUTA_TORICES },
  openGraph: { title: titulo, description: descripcion, siteName: 'Urbis EU', locale: 'es_CO', type: 'website', url: RUTA_TORICES },
  twitter: { card: 'summary_large_image', title: titulo, description: descripcion },
};

const lista = new Intl.ListFormat('es', { type: 'conjunction' });
const deEtapa = (dos: boolean) => lista.format(AMENIDADES.filter(a => 'etapa2' in a === dos).map(a => a.nombre[0].toLowerCase() + a.nombre.slice(1)));

export default function ApartamentosTorices() {
  const schema = faqJsonLd(RUTA_TORICES);
  const [, cuotaInicial, saldo] = COMPRA;
  return (
    <>
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />}
      <main className={s.main}>
        <Link href="/" className={s.volver}>← Urbis EU</Link>
        <h1>Apartamentos VIS sobre planos en Torices, Cartagena</h1>
        <p className={s.entrada}>
          Urbis EU es un proyecto de apartamentos de vivienda de interés social (VIS) sobre planos en la {DIRECCION}.
          Los apartamentos tienen {HABITACIONES} habitaciones y balcón, valen hasta {TOPE_VIS} y se entregan en obra blanca, con baño y cocina terminados.
        </p>
        <Link href="/#formulario" data-track="cta_primary_click" className={r.boton}>Quiero recibir información</Link>
        <div className={s.foto}>
          <Image src="/assets/web/urbis-hero-mar.jpg" alt="Render de la torre Urbis EU en Torices, con el mar de Cartagena al fondo" fill preload sizes="(max-width: 960px) 100vw, 912px" />
        </div>

        <h2>El proyecto en datos</h2>
        <FichaProyecto />

        <h2>¿Qué áreas tienen los apartamentos?</h2>
        <p>Hay diez apartamentos por piso, de tres tipos.</p>
        <div className={s.tabla}>
          <table>
            <thead><tr><th scope="col">Tipo</th><th scope="col">Área construida</th><th scope="col">Área privada</th><th scope="col">En cada piso</th></tr></thead>
            <tbody>
              {TIPOLOGIAS.map(t => <tr key={t.k}><th scope="row">{t.k}</th><td>{t.construida}</td><td>{t.privada}</td><td>{t.posiciones.length}</td></tr>)}
            </tbody>
          </table>
        </div>

        <h2>¿Cómo se paga la cuota inicial?</h2>
        <p>{cuotaInicial.texto}</p>

        <h2>¿Cómo funcionan la separación y la financiación?</h2>
        <p>El monto para separar y las condiciones los confirma el equipo comercial. {saldo.texto}</p>

        <h2>¿Qué significa que se entregue en obra blanca?</h2>
        <p>Recibes el apartamento en obra blanca, con baño y cocina terminados. Los muebles y acabados de las imágenes son de referencia y no están incluidos.</p>

        <h2>¿Qué amenidades tiene el edificio?</h2>
        <p>El proyecto incluye {deEtapa(false)}. En la Etapa 2 se suman {deEtapa(true)}.</p>

        <h2>¿Dónde queda?</h2>
        <p>En la {DIRECCION}, a 8 minutos del centro y a 8 minutos del mar.</p>
        <ul>{INDICACIONES.map(i => <li key={i}>{i}</li>)}</ul>
        <p><a href={MAPS_URL} target="_blank" rel="noopener noreferrer" data-track="maps_click">Cómo llegar en Google Maps</a></p>

        <h2>Preguntas frecuentes</h2>
        <Preguntas faq={faqDe(RUTA_TORICES)} />

        <Link href="/#formulario" data-track="cta_primary_click" className={`${r.boton} ${s.cierre}`}>Quiero recibir información</Link>
      </main>
      <Pie />
      <SelloVigilado />
    </>
  );
}
