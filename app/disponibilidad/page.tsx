import type { Metadata } from 'next';
import Link from 'next/link';
import Disponibilidad from '@/components/Disponibilidad';
import Pie from '@/components/Pie';
import SelloVigilado from '@/components/SelloVigilado';
import s from '@/components/Disponibilidad.module.css';
import { seoDe } from '@/lib/atos-seo';
import { FECHA_CORTE, RUTA_DISPONIBILIDAD, contar } from '@/lib/disponibilidad';

const seo = seoDe(RUTA_DISPONIBILIDAD);
const title = seo.titulo ?? 'Apartamentos disponibles en Urbis EU, Torices, Cartagena';
const description = seo.descripcion ?? 'Mira piso por piso qué apartamentos siguen disponibles en Urbis EU, proyecto VIS en Torices, Cartagena, y pide información del que te interese.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: RUTA_DISPONIBILIDAD },
  openGraph: { title, description, siteName: 'Urbis EU', locale: 'es_CO', type: 'website', url: RUTA_DISPONIBILIDAD },
  twitter: { card: 'summary_large_image', title, description },
};

const fecha = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(FECHA_CORTE));

export default function PaginaDisponibilidad() {
  const vendidos = contar('vendido');
  const proceso = contar('proceso');
  const disponibles = contar('disponible');
  const total = vendidos + proceso + disponibles;
  return (
    <>
      <main className={s.main}>
        <Link href="/" className={s.volver}>← Urbis EU</Link>
        <header className={s.cabeza}>
          <div>
            <h1>Elige tu piso y mira qué queda disponible</h1>
            <p>Apartamentos de la Etapa 1, con corte al {fecha}.</p>
          </div>
          <div>
            <div className={s.barra} aria-hidden="true">
              <i className={s.vendido} style={{ flexGrow: vendidos }} />
              <i className={s.proceso} style={{ flexGrow: proceso }} />
              <i className={s.disponible} style={{ flexGrow: disponibles }} />
            </div>
            <ul className={s.totales}>
              <li><i className={s.vendido} /><strong>{vendidos}</strong> vendidos</li>
              <li><i className={s.proceso} /><strong>{proceso}</strong> en proceso</li>
              <li><i className={s.disponible} /><strong>{disponibles}</strong> disponibles de {total}</li>
            </ul>
          </div>
        </header>
        <Disponibilidad />
        <p className={s.nota}>
          «En proceso» quiere decir que alguien ya reservó o está evaluando ese apartamento; puede volver a quedar disponible.
          La disponibilidad cambia entre un corte y otro: confírmala con el equipo comercial antes de tomar tu decisión.
        </p>
      </main>
      <Pie />
      <SelloVigilado />
    </>
  );
}
