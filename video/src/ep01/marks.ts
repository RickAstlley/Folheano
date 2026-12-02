import timeline from './timeline.json';

export const M = timeline.marks;
export const T = timeline;

/** Constantes derivadas usadas por várias cenas (em segundos, tempo global). */
export const D = {
  hookTextEnd: 3.3,
  counterStart: M.saldo - 0.1,
  counterEnd: M.quatro + 0.38,
  paiClose: M.portao + 2.3,
  narrClose: M.paiEnd - 0.25,
};
