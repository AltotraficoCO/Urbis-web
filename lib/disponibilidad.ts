import { ETAPA_2, etapaDe, tipoDe } from './proyecto';

export const RUTA_DISPONIBILIDAD = '/disponibilidad';

/** Fecha del informe de ventas del que salen los estados. Se cambia junto con CORTE. */
export const FECHA_CORTE = '2026-12-23';
/** Vendidos en el informe anterior: de aquí sale el ritmo de ventas que muestra la página. */
export const CORTE_ANTERIOR = { fecha: '2026-12-14', vendidos: 27 };

// Estado de cada apartamento de la Etapa 1, por piso. Orden de las letras: POSICIONES_E1.
//   V = vendido · P = en proceso (reservado u opcionado) · D = disponible · - = no existe
// Este archivo llega al navegador: aquí NO van precios, clientes, asesores ni observaciones,
// y tampoco se separa «reservado» de «opcionado».
export const POSICIONES_E1 = [1, 2, 3, 4, 5, 10];
const CORTE: Record<number, string> = {
  30: 'PPPPPP',
  29: 'PPPPPP',
  28: 'VVPPVV',
  27: 'VVVPVV',
  26: 'PVPDPD',
  25: 'VPPVVP',
  24: 'VPVVPV',
  23: 'PPPDPD',
  22: 'VPVVPD',
  21: 'PPPVPP',
  20: 'VDPDPP',
  19: 'PVPDDD',
  18: 'VPPDDD',
  17: 'PDPDDD',
  16: 'VPPDPD',
  15: 'VVVDVV',
  14: 'DPPDDD',
  13: 'DDDDDD',
  12: 'VDDDVD',
  11: 'DDPDDD',
  10: 'PPPDDD',
  9: 'VDDPDD',
  8: 'PDDDDD',
  7: 'PDDDDD',
  6: 'DDDDDD',
  5: 'DDDDDV',
  4: 'PDDDDD',
  3: 'DVDPDD',
  2: 'VVDDDD',
  1: 'DDDDD-',
};

export type Estado = 'vendido' | 'proceso' | 'disponible' | 'etapa2';
const LETRA: Record<string, Estado> = { V: 'vendido', P: 'proceso', D: 'disponible' };
export const NOMBRE_ESTADO: Record<Estado, string> = { vendido: 'Vendido', proceso: 'En proceso', disponible: 'Disponible', etapa2: 'Etapa 2' };

export const PISOS = Object.keys(CORTE).map(Number).sort((a, b) => b - a);

/** Estado de un apartamento, o null si en ese piso no existe (el piso 1 solo tiene cinco). */
export function estadoDe(piso: number, posicion: number): Estado | null {
  if (!CORTE[piso]) return null;
  if (ETAPA_2.includes(posicion)) return piso > 1 ? 'etapa2' : null;
  return LETRA[CORTE[piso][POSICIONES_E1.indexOf(posicion)]] ?? null;
}

/** 19 y 4 → 1904. */
export const numeroDe = (piso: number, posicion: number) => piso * 100 + posicion;

export const contar = (estado: Estado, pisos = PISOS) =>
  pisos.reduce((n, p) => n + POSICIONES_E1.filter(x => estadoDe(p, x) === estado).length, 0);

/** Tramos de altura, de arriba hacia abajo. */
export const RANGOS = [[21, 30], [11, 20], [1, 10]].map(([desde, hasta]) => {
  const pisos = PISOS.filter(p => p >= desde && p <= hasta);
  const quedan = contar('disponible', pisos);
  return { desde, hasta, quedan, total: quedan + contar('vendido', pisos) + contar('proceso', pisos) };
});

/** Datos de un número de apartamento (1904), o null si no es uno de la Etapa 1. */
export function unidadDe(numero: unknown) {
  const n = Number(numero);
  if (!Number.isInteger(n)) return null;
  const piso = Math.floor(n / 100);
  const posicion = n % 100;
  const estado = estadoDe(piso, posicion);
  if (!estado || estado === 'etapa2') return null;
  return { numero: n, piso, posicion, estado, tipo: tipoDe(posicion).k, etapa: etapaDe(posicion).nombre };
}
