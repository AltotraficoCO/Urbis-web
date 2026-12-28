'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { NOMBRE_ESTADO, PISOS, RANGOS, POSICIONES_E1, contar, estadoDe, numeroDe } from '@/lib/disponibilidad';
import { ETAPA_2, PLANTA, etapaDe, tipoDe } from '@/lib/proyecto';
import { TORRE, TRAMOS, trazoApto, trazoPiso } from './torrePisos';
import s from './Disponibilidad.module.css';

const PISO_MAX = PISOS[0];
const PISO_MIN = PISOS[PISOS.length - 1];
const FLECHA = <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" /></svg>;

const libresEn = (piso: number) => contar('disponible', [piso]);
const textoLibres = (n: number) => (n === 0 ? 'Sin disponibles' : n === 1 ? 'Queda uno solo' : n <= 3 ? `Solo quedan ${n}` : `Quedan ${n}`);
/** Al cambiar de piso se conserva la posición si sigue libre; si no, se abre el primer disponible. */
const posicionInicial = (piso: number, actual: number) =>
  estadoDe(piso, actual) === 'disponible' ? actual : POSICIONES_E1.find(p => estadoDe(piso, p) === 'disponible') ?? POSICIONES_E1[0];

// Se abre en el piso más alto que todavía tiene disponibles.
const PISO_INICIAL = PISOS.find(p => libresEn(p) > 0) ?? PISO_MAX;

export default function Disponibilidad() {
  const [piso, setPiso] = useState(PISO_INICIAL);
  const [posicion, setPosicion] = useState(() => posicionInicial(PISO_INICIAL, 0));
  const [encima, setEncima] = useState<number | null>(null);
  const panel = useRef<HTMLElement>(null);

  const elegir = (p: number, pos?: number) => {
    setPiso(p);
    setPosicion(pos ?? posicionInicial(p, posicion));
  };
  // En móvil el detalle queda debajo del edificio: se lleva a la persona hasta allí.
  const elegirYVer = (p: number, pos?: number) => {
    elegir(p, pos);
    if (window.matchMedia('(max-width: 959px)').matches) panel.current?.scrollIntoView({ block: 'start' });
  };
  const alTocarFila = (p: number, e: MouseEvent<HTMLButtonElement>) => {
    const pos = (e.target as HTMLElement).dataset.pos;
    elegirYVer(p, pos ? Number(pos) : undefined);
  };

  const estado = estadoDe(piso, posicion)!;
  const tipo = tipoDe(posicion);
  const numero = numeroDe(piso, posicion);
  const visto = encima ?? piso;

  return (
    <>
    <div className={s.rangos} role="group" aria-label="Disponibles por altura">
      {RANGOS.map(r => (
        <button key={r.desde} type="button" aria-pressed={piso >= r.desde && piso <= r.hasta} onClick={() => elegir(PISOS.find(p => p <= r.hasta && p >= r.desde && libresEn(p) > 0) ?? r.hasta)}>
          <span>Pisos {r.desde} a {r.hasta}</span>
          <strong>Quedan {r.quedan} <small>de {r.total}</small></strong>
        </button>
      ))}
    </div>
    <div className={s.tablero}>
      {/* La torre repite la lista de pisos para quien usa el puntero; con teclado o lector se usa la lista. */}
      <div className={s.torre} aria-hidden="true" onMouseLeave={() => setEncima(null)}>
        <Image src="/assets/web/torre/dibujo.webp" alt="" fill preload sizes="(max-width: 959px) 80vw, 340px" />
        <svg viewBox={`0 0 ${TORRE.ancho} ${TORRE.alto}`} preserveAspectRatio="xMidYMid slice">
          {/* Cada apartamento se pinta con su estado, de abajo hacia arriba al cargar. */}
          {PISOS.map(p => (
            <g key={p} className={s.pisoPintado} style={{ '--i': p } as CSSProperties}>
              {TRAMOS.map((t, i) => <path key={t.posicion} d={trazoApto(i, p)} className={s[`pinta_${estadoDe(p, t.posicion)}`]} onMouseEnter={() => setEncima(p)} onClick={() => elegirYVer(p, t.posicion === 6 ? undefined : t.posicion)} />)}
            </g>
          ))}
          {visto !== piso && <path d={trazoPiso(visto)} className={s.contorno} />}
          <path d={trazoPiso(piso)} className={s.contornoOn} />
        </svg>
        <p className={s.torreChip}><strong>Piso {visto}</strong>{textoLibres(libresEn(visto))}</p>
      </div>

      <div className={s.lista}>
        <div className={s.listaCabeza} aria-hidden="true">
          <span>Piso</span>
          {POSICIONES_E1.map(p => <span key={p}>{p}</span>)}
          <span className={s.colE2}>Etapa 2</span>
        </div>
        <div role="group" aria-label="Pisos del edificio">
          {PISOS.map(p => (
            <button
              key={p}
              type="button"
              className={s.fila}
              aria-pressed={p === piso}
              aria-label={`Piso ${p}: ${textoLibres(libresEn(p)).toLowerCase()}`}
              onMouseEnter={() => setEncima(p)}
              onMouseLeave={() => setEncima(null)}
              onClick={e => alTocarFila(p, e)}
            >
              <span className={s.filaN}>{p}</span>
              {POSICIONES_E1.map(x => {
                const est = estadoDe(p, x);
                return est ? <i key={x} data-pos={x} className={s[est]} /> : <i key={x} />;
              })}
              <i className={`${s.colE2} ${p > 1 ? s.etapa2 : ''}`} />
            </button>
          ))}
        </div>
      </div>

      <section ref={panel} className={s.panel} aria-labelledby="piso-titulo">
        <div className={s.panelCabeza}>
          <div>
            <h2 id="piso-titulo" aria-live="polite">Piso {piso}</h2>
            <p>{textoLibres(libresEn(piso))}</p>
          </div>
          <div className={s.pasos}>
            <button type="button" aria-label="Bajar un piso" disabled={piso === PISO_MIN} onClick={() => elegir(piso - 1)}>↓</button>
            <button type="button" aria-label="Subir un piso" disabled={piso === PISO_MAX} onClick={() => elegir(piso + 1)}>↑</button>
          </div>
        </div>

        <div className={s.detalle}>
          <div className={s.plantaMarco}>
            <span className={s.calleArriba}>Cra 16</span>
            <span className={s.calleIzq}>Calle 43 · Calle Bogotá</span>
            <div className={s.planta} role="group" aria-label={`Apartamentos del piso ${piso}`}>
              {Object.keys(PLANTA).map(Number).map(n => {
                const est = estadoDe(piso, n);
                if (!est) return null;
                // La planta ocupa del 14 % al 86 % del ancho de la lámina original.
                const [x, y, w, h] = PLANTA[n];
                const nombre = est === 'etapa2' ? 'Etapa 2, aún no disponible' : NOMBRE_ESTADO[est].toLowerCase();
                return (
                  <button
                    key={n}
                    type="button"
                    disabled={ETAPA_2.includes(n)}
                    aria-pressed={n === posicion}
                    aria-label={`Apartamento ${numeroDe(piso, n)}, ${nombre}`}
                    onClick={() => setPosicion(n)}
                    className={`${s.apto} ${s[est]}`}
                    style={{ left: `${(x - 14) / 0.72}%`, top: `${y}%`, width: `${w / 0.72}%`, height: `${h}%` }}
                  >
                    <strong>{numeroDe(piso, n)}</strong>
                    <span>{NOMBRE_ESTADO[est]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={s.ficha}>
            <div className={s.fichaCabeza} aria-live="polite">
              <h3>Apartamento {numero}</h3>
              <span className={`${s.sello} ${s[estado]}`}>{NOMBRE_ESTADO[estado]}</span>
            </div>
            <div className={s.plano}>
              <Image src={`/assets/web/planos/apto-${posicion}.webp`} alt={`Plano amoblado del apartamento ${numero}, tipo ${tipo.k}`} fill sizes="(max-width: 959px) 90vw, 360px" />
            </div>
            <dl className={s.datos}>
              <div><dt>Tipo</dt><dd>{tipo.k}</dd></div>
              <div><dt>Área construida</dt><dd>{tipo.construida}</dd></div>
              <div><dt>Área privada</dt><dd>{tipo.privada}</dd></div>
              <div><dt>Etapa</dt><dd>{etapaDe(posicion).nombre}</dd></div>
            </dl>
            {estado === 'vendido' ? (
              <Link href="/#formulario" data-track="cta_primary_click" className={s.boton}><span>Preguntar por otro apartamento</span>{FLECHA}</Link>
            ) : (
              <Link href={`/?apto=${numero}#formulario`} data-track="cta_primary_click" className={s.boton}>
                <span>{estado === 'disponible' ? `Me interesa el ${numero}` : `Preguntar por el ${numero}`}</span>{FLECHA}
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
    </>
  );
}
