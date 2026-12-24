import Image from 'next/image';
import { FIDUCIA, LEGAL } from '@/lib/proyecto';
import s from './Recorrido.module.css';

/** Pie legal del sitio: va en toda página que anuncie el proyecto (manual de Alianza Fiduciaria). */
export default function Pie() {
  return (
    <footer className={s.pie}>
      <div className={s.pieMarca}>
        {/* Publicidad compartida (manual de Alianza): la fiduciaria abajo a la izquierda con su
            denominación genérica, y la marca no vigilada al lado contrario con el mismo tamaño. */}
        <div className={s.pieMarcas}>
          <div className={s.pieFiducia}>
            <span className={s.pieRol}>{FIDUCIA.rol}</span>
            <Image className={s.pieLogo} src="/assets/web/logos/alianza-fiduciaria.png" alt={FIDUCIA.nombre} width={1578} height={596} sizes="(max-width: 959px) 45vw, 320px" />
            <p className={s.pieMedio}>{FIDUCIA.medio}</p>
          </div>
          <div className={s.piePromotor}>
            <span className={s.pieRol}>Proyecto</span>
            <div className={s.pieUrbis}>
              <Image src="/assets/urbis-logo-horizontal-blanco.png" alt="Urbis EU" width={694} height={153} sizes="(max-width: 959px) 33vw, 236px" />
            </div>
          </div>
        </div>
        <p className={s.pieNegocio}>{FIDUCIA.negocio}</p>
        <div className={s.pieCorredor}>
          <span>Corredor inmobiliario</span>
          <Image src="/assets/web/logos/araujo-segovia.svg" alt="Araujo y Segovia" width={208} height={45} unoptimized />
        </div>
      </div>
      <p>{LEGAL}</p>
    </footer>
  );
}
