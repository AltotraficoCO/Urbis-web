// Franjas de los 30 pisos sobre assets/web/torre/pisos.webp (recorte del render «ED URBIS EU T2»).
// Cada cara es una lista de aristas verticales: [x arriba, y del techo del piso 30, x abajo, y del suelo del piso 1].
export const TORRE = { ancho: 2300, alto: 4800, pisos: 30 };
const CARAS = [
  [[220, 454, 213, 4430], [790, 340, 782, 4526]],
  [[790, 314, 782, 4542], [1195, 233, 1190, 4611], [1330, 307, 1326, 4544]],
  [[1365, 339, 1360, 4514], [1410, 330, 1402, 4521], [1722, 485, 1716, 4366]],
  [[1785, 577, 1780, 4320], [2065, 703, 2058, 4175]],
];

/** Trazo SVG de un piso: una franja por cada cara visible de la torre. */
export function franja(piso: number) {
  const punto = (a: number[], t: number) => `${(a[0] + (a[2] - a[0]) * t).toFixed(1)} ${(a[1] + (a[3] - a[1]) * t).toFixed(1)}`;
  const arriba = (TORRE.pisos - piso) / TORRE.pisos;
  const abajo = (TORRE.pisos + 1 - piso) / TORRE.pisos;
  return CARAS.map(c => `M${[...c.map(a => punto(a, arriba)), ...[...c].reverse().map(a => punto(a, abajo))].join('L')}Z`).join('');
}
