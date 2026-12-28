// Geometría de los 30 pisos sobre assets/web/torre/dibujo.webp (dibujo sacado del render «ED URBIS EU T2»).
// Cada tramo es un apartamento visto desde la esquina de la Cra 16 con la calle 43: a la izquierda el 1, el 2 y el 3;
// a la derecha el 4 y el 5, y al fondo la Etapa 2. El 10 da al interior y no se ve desde aquí.
// Aristas verticales: [x arriba, y del techo del piso 30, x abajo, y del suelo del piso 1].
export const TORRE = { ancho: 2300, alto: 4800, pisos: 30 };
export const TRAMOS: { posicion: number; aristas: number[][] }[] = [
  { posicion: 1, aristas: [[220, 454, 213, 4430], [460, 406, 453, 4470]] },
  { posicion: 2, aristas: [[460, 406, 453, 4470], [790, 340, 782, 4526]] },
  { posicion: 3, aristas: [[790, 314, 782, 4542], [1195, 233, 1190, 4611], [1330, 307, 1326, 4544]] },
  { posicion: 4, aristas: [[1365, 339, 1360, 4514], [1410, 330, 1402, 4521], [1635, 442, 1629, 4409]] },
  { posicion: 5, aristas: [[1635, 442, 1629, 4409], [1722, 485, 1716, 4366]] },
  { posicion: 6, aristas: [[1785, 577, 1780, 4320], [2065, 703, 2058, 4175]] },
];
// Contorno del piso elegido: una franja por cara, sin las divisiones entre apartamentos.
const CARAS = [[0, 1], [2], [3, 4], [5]].map(g => g.flatMap((i, k) => TRAMOS[i].aristas.slice(k ? 1 : 0)));

function trazo(aristas: number[][], piso: number) {
  const punto = (a: number[], t: number) => `${(a[0] + (a[2] - a[0]) * t).toFixed(1)} ${(a[1] + (a[3] - a[1]) * t).toFixed(1)}`;
  const arriba = (TORRE.pisos - piso) / TORRE.pisos;
  const abajo = (TORRE.pisos + 1 - piso) / TORRE.pisos;
  return `M${[...aristas.map(a => punto(a, arriba)), ...[...aristas].reverse().map(a => punto(a, abajo))].join('L')}Z`;
}
export const trazoApto = (tramo: number, piso: number) => trazo(TRAMOS[tramo].aristas, piso);
export const trazoPiso = (piso: number) => CARAS.map(c => trazo(c, piso)).join('');
