import type { Metadata } from 'next';
import Disponibilidad from '@/components/Disponibilidad';
import Menu from '@/components/Menu';
import Pie from '@/components/Pie';
import SelloVigilado from '@/components/SelloVigilado';
import s from '@/components/Disponibilidad.module.css';
import { seoDe } from '@/lib/atos-seo';
import { CORTE_ANTERIOR, FECHA_CORTE, RUTA_DISPONIBILIDAD, contar } from '@/lib/disponibilidad';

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

const dia = (f: string) => new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(f));

// «14 al 23 de diciembre» si es el mismo mes; si no, «28 de diciembre al 6 de enero».
const desde = CORTE_ANTERIOR.fecha.slice(0, 7) === FECHA_CORTE.slice(0, 7) ? String(Number(CORTE_ANTERIOR.fecha.slice(8))) : dia(CORTE_ANTERIOR.fecha);

export default function PaginaDisponibilidad() {
  const vendidos = contar('vendido');
  const proceso = contar('proceso');
  const disponibles = contar('disponible');
  const total = vendidos + proceso + disponibles;
  return (
    <>
      <Menu activo={RUTA_DISPONIBILIDAD} />
      <main className={s.main}>
        <header className={s.cabeza}>
          <div>
            <h1>Quedan {disponibles} apartamentos en la Etapa 1</h1>
            <p>
              {vendidos + proceso} de {total} ya están vendidos o en proceso.
              {vendidos > CORTE_ANTERIOR.vendidos && ` Del ${desde} al ${dia(FECHA_CORTE)}, los vendidos pasaron de ${CORTE_ANTERIOR.vendidos} a ${vendidos}.`}
            </p>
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
              <li><i className={s.disponible} /><strong>{disponibles}</strong> disponibles</li>
            </ul>
          </div>
        </header>
        <Disponibilidad />
        <p className={s.nota}>
          «En proceso» quiere decir que alguien ya reservó o está evaluando ese apartamento; puede volver a quedar disponible.
          Datos con corte al {dia(FECHA_CORTE)}. La disponibilidad cambia entre un corte y otro: confírmala con el equipo comercial antes de tomar tu decisión.
        </p>
      </main>
      <Pie />
      <SelloVigilado />
    </>
  );
}
