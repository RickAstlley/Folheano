const T = %%TEMPOS%%, MAPA = %%MAPA%%;
const F = T.frases, DUR = T.dur;
/* paleta do Brasil + tons claros e escuros dela */
const AZ = '#002776', VD = '#009C3B', AM = '#FFDF00', BR = '#FFFFFF', TN = '#0b1f4d';
const AZc = '#dbe5f4', AZm = '#9db6e0', AZ2 = '#1d4596', VDc = '#d3eedc', VDm = '#7cc796', VD2 = '#007a2e', AMc = '#fff6c4', AMm = '#ffeb7a', AM2 = '#e6c400';
const PELES = ['#8d5a3b', '#c48a5f', '#e3b088', '#6b4128', '#d79d70', '#a86e48'];
const CAB = ['#1f140c', '#3a2416', '#120d0a', '#5a3a22', '#2b2b2b'];
const $ = (id) => document.getElementById(id);
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const p = (t, a, b) => cl((t - a) / (b - a));
const eio = (x) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const ss = (x) => x * x * (3 - 2 * x);
const eo = (x) => 1 - Math.pow(1 - x, 3);
const back = (x) => { const c = 1.7; return x <= 0 ? 0 : 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const lerp = (a, b, x) => a + (b - a) * x;
const fi = (i) => F[i].ini, ff = (i) => F[i].fim;
const wt = (i, w) => { const x = F[i].pal.find(([a]) => a.toLowerCase().startsWith(w.toLowerCase())); return x ? x[1] : F[i].ini; };
const tr = (id, v) => { const e = $(id); if (e) e.setAttribute('transform', v); };
const op = (id, v) => { const e = $(id); if (e) e.setAttribute('opacity', cl(v)); };
const rnd = (k) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const S4 = 'stroke="' + TN + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';

