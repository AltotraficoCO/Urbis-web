import s from './SelloVigilado.module.css';

/**
 * Sello «Vigilado Superintendencia Financiera de Colombia» que exige el manual de publicidad de
 * Alianza Fiduciaria: margen izquierdo, sentido vertical ascendente, en Arial, con «VIGILADO» más
 * grande que el resto y a un tamaño no menor que el texto más pequeño de la página (11 px). En ese
 * margen no puede ir ninguna otra marca, nombre ni eslogan.
 */
export default function SelloVigilado() {
  return (
    <aside className={s.sello} aria-label="Alianza Fiduciaria S.A. es una entidad vigilada por la Superintendencia Financiera de Colombia">
      <span className={s.vigilado} aria-hidden="true">VIGILADO</span>
      <span className={s.sfc} aria-hidden="true">
        <span>SUPERINTENDENCIA FINANCIERA</span> <span>DE COLOMBIA</span>
      </span>
    </aside>
  );
}
