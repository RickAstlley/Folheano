/* objetos pequenos que vão na mão */
const CEL = (tela = AZ) => `<g transform="rotate(180)"><rect x="-16" y="-10" width="32" height="56" rx="6" fill="${TN}" ${S4}/><rect x="-11" y="-4" width="22" height="42" rx="3" fill="${tela}"/></g>`;
const CEL_PIX = `<g transform="rotate(180)"><rect x="-16" y="-10" width="32" height="56" rx="6" fill="${TN}" ${S4}/><rect x="-11" y="-4" width="22" height="42" rx="3" fill="#fff"/><path d="M0 6 L9 17 L0 28 L-9 17 Z" fill="${VD}"/></g>`;
const PRANCHETA = `<g transform="rotate(180) translate(-34 -20)"><rect x="0" y="0" width="68" height="88" rx="6" fill="${AMc}" ${S4}/><rect x="20" y="-8" width="28" height="14" rx="4" fill="${AZ}"/><path d="M12 26 H56 M12 42 H56 M12 58 H44" stroke="${AZm}" stroke-width="5" stroke-linecap="round"/></g>`;
const NOTA = `<g transform="rotate(180) translate(-40 -18)"><rect x="0" y="0" width="80" height="44" rx="5" fill="${VDc}" ${S4}/><circle cx="40" cy="22" r="11" fill="none" stroke="${VD}" stroke-width="4"/><text x="40" y="29" text-anchor="middle" font-family="Mont" font-weight="900" font-size="18" fill="${VD2}">kr</text></g>`;
const CORK = [AM, VD, AZm, AMm, VDm, BR];
const CHAVEIRO = `<g id="chaveiro"><circle cx="0" cy="10" r="16" fill="none" stroke="${AM2}" stroke-width="6"/>${[...Array(6)].map((_, k) => `<g id="ck${k}" transform="translate(0 22)"><g transform="rotate(${-50 + k * 20})">
  <path d="M0 0 V54" stroke="${TN}" stroke-width="3"/><g transform="translate(0 70)"><circle r="14" fill="${CORK[k]}" ${S4}/><path d="M-5 12 V48 H5 V40 H12 V32 H5 V12" fill="${CORK[k]}" ${S4}/>
</g></g></g>`).join('')}</g>`;

/* desenhos de cenário reaproveitáveis */
const predio = (x, y, w, h, cor, jan = AMc, k = 0, apagadas = .35) => { let s = `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${cor}" ${S4}/>`;
  const nx = Math.max(1, Math.floor((w - 30) / 46)), ny = Math.max(1, Math.floor((h - 40) / 64));
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const acesa = rnd(k * 97 + i * 13 + j * 7) > apagadas;
    s += `<rect x="${x + 22 + i * ((w - 44) / nx)}" y="${y - h + 26 + j * 64}" width="${(w - 44) / nx - 14}" height="36" rx="3" fill="${acesa ? jan : 'rgba(11,31,77,.25)'}"/>`; }
  return s; };
const nuvem = (id, x, y, s) => `<g id="${id}" transform="translate(${x} ${y}) scale(${s})"><path d="M-90 20 Q-100 -20 -60 -26 Q-50 -66 -6 -58 Q24 -86 60 -54 Q104 -56 100 -14 Q124 4 96 22 Z" fill="#fff" opacity=".92"/></g>`;
const palmeira = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 0 Q-4 -150 10 -300 L24 -300 Q12 -150 10 0 Z" fill="#7a5a3a" ${S4}/>
  ${[-150, -110, -60, -20, 25].map((a) => `<path d="M17 -300 Q${17 + Math.cos(a * Math.PI / 180) * 70} ${-300 + Math.sin(a * Math.PI / 180) * 60 - 30} ${17 + Math.cos(a * Math.PI / 180) * 140} ${-300 + Math.sin(a * Math.PI / 180) * 110 + 20}" fill="none" stroke="${VD2}" stroke-width="20" stroke-linecap="round"/>`).join('')}</g>`;
const bandeiraBR = (id) => `<g id="${id}"><rect x="0" y="0" width="150" height="104" fill="${VD}" ${S4}/><path d="M75 10 L140 52 L75 94 L10 52 Z" fill="${AM}"/><circle cx="75" cy="52" r="25" fill="${AZ}"/><path d="M52 46 Q75 40 98 54" stroke="#fff" stroke-width="5" fill="none"/></g>`;
const bandeiraSE = (id) => `<g id="${id}"><rect x="0" y="0" width="150" height="96" fill="#1f5fb8" ${S4}/><rect x="44" y="0" width="22" height="96" fill="${AM}"/><rect x="0" y="37" width="150" height="22" fill="${AM}"/></g>`;
const check = (id, x, y, s = 1) => `<g id="${id}" transform="translate(${x} ${y}) scale(${s})" opacity="0"><g id="${id}_s"><circle r="36" fill="${VD}" stroke="#fff" stroke-width="7"/><path d="M-15 0 L-4 12 L17 -12" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
const balaoPix = (id) => `<g id="${id}" opacity="0"><rect x="-150" y="-44" width="300" height="88" rx="22" fill="#fff" ${S4}/><circle cx="-100" cy="0" r="26" fill="${VD}"/><path d="M-112 0 L-103 9 L-88 -8" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><text x="20" y="13" text-anchor="middle" font-family="Mont" font-weight="900" font-size="36" fill="${AZ}">PIX feito</text></g>`;

/* =========================================================
   CENAS: cada uma é um SVG de tela cheia com camadas em
   profundidade (d = 0 longe, 1 no plano da ação)
   ========================================================= */
const CENA = {};
function cena(nome, a, b, camadas, cam) {
  const div = document.createElement('div'); div.className = 'cena'; div.id = 'cena_' + nome;
  div.innerHTML = `<svg width="1920" height="1080" viewBox="0 0 1920 1080">${camadas.map(([d, svg], k) => `<g id="${nome}_L${k}">${svg}</g>`).join('')}</svg>`;
  $('cenas').appendChild(div); CENA[nome] = { a, b, d: camadas.map((c) => c[0]), cam };
}
/* câmera: chaves [t, x, y, zoom]; Hermite com tangentes Catmull-Rom (nunca para) */
function camEm(K, t) {
  if (t <= K[0][0]) return K[0].slice(1); if (t >= K[K.length - 1][0]) return K[K.length - 1].slice(1);
  let i = 0; while (K[i + 1][0] < t) i++;
  const P = (j) => K[Math.max(0, Math.min(K.length - 1, j))];
  const [t0, t1] = [P(i)[0], P(i + 1)[0]], u = (t - t0) / (t1 - t0);
  return [1, 2, 3].map((c) => { const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const m1 = (p2[c] - p0[c]) / Math.max(.001, p2[0] - p0[0]) * (t1 - t0), m2 = (p3[c] - p1[c]) / Math.max(.001, p3[0] - p1[0]) * (t1 - t0);
    const u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * p1[c] + (u3 - 2 * u2 + u) * m1 * .5 + (-2 * u3 + 3 * u2) * p2[c] + (u3 - u2) * m2 * .5; });
}
function aplicaCena(nome, t) {
  const c = CENA[nome], vis = t >= c.a - .01 && t <= c.b + .5; const div = $('cena_' + nome);
  div.style.visibility = vis ? 'visible' : 'hidden'; if (!vis) return false;
  div.style.opacity = c.a <= 0 ? 1 : ss(p(t, c.a, c.a + .4));
  let [x, y, z] = camEm(c.cam, t); x += Math.sin(t * .8) * 5; y += Math.cos(t * .63) * 4;
  c.d.forEach((d, k) => { if (d < 0) return; const zz = 1 + (z - 1) * (.35 + .65 * d), cx = 960 + (x - 960) * (.25 + .75 * d), cy = 540 + (y - 540) * (.25 + .75 * d);
    tr(`${nome}_L${k}`, `translate(960 540) scale(${zz}) translate(${-cx} ${-cy})`); });
  return true;
}

/* ---------- títulos: no máximo um por vez, letra a letra ---------- */
const TIT = [];
let titAtual = null;
function titulo(t) {
  const el = $('titulo'); const it = TIT.find(([a, b]) => t >= a && t < b + .35);
  if (!it) { if (titAtual) { el.innerHTML = ''; titAtual = null; } return; }
  const [a, b, g, pq] = it;
  if (titAtual !== it) { titAtual = it; el.innerHTML = `<span class="g">${[...g].map((ch) => `<span class="l">${ch}</span>`).join('')}</span>` + (pq ? `<span class="p">${pq}</span>` : ''); }
  const ls = el.querySelectorAll('.g .l'); const sai = p(t, b, b + .3);
  ls.forEach((l, k) => { const x = p(t, a + k * .035, a + k * .035 + .38); l.style.opacity = cl(x * 2) * (1 - sai);
    l.style.transform = `translateY(${(1 - eo(x)) * 70 - eio(sai) * 30}px) scale(${.6 + .4 * back(x)})`; });
  const pp = el.querySelector('.p'); if (pp) { const x = p(t, a + .25, a + .6); pp.style.opacity = eo(x) * (1 - sai); pp.style.transform = `translateY(${(1 - eo(x)) * 24}px)`; }
}
/* ---------- legenda: uma linha curta, palavra a palavra ---------- */
function legenda(t) {
  const el = $('legenda'); const f = F.find((x, i) => t >= x.ini - .05 && t < (F[i + 1] ? F[i + 1].ini - .05 : DUR));
  if (!f || t > f.fim + .5) { el.innerHTML = ''; return; }
  const ws = f.pal; let cur = 0; ws.forEach(([, a], i) => { if (t >= a) cur = i; });
  const blocos = []; for (let i = 0; i < ws.length; i += 5) blocos.push([i, Math.min(ws.length, i + 5)]);
  if (blocos.length > 1 && blocos[blocos.length - 1][1] - blocos[blocos.length - 1][0] < 3) { const u = blocos.pop(); blocos[blocos.length - 1][1] = u[1]; }
  const [b0, b1] = blocos.find(([a, b]) => cur >= a && cur < b) || blocos[0];
  el.innerHTML = ws.slice(b0, b1).map(([w], i) => `<i class="${b0 + i === cur ? 'agora' : b0 + i > cur ? 'vem' : ''}">${w}</i>`).join(' ');
}

/* ---------- registro das animações e dos sons ---------- */
const ANIMA = {};
const SOM = []; // [t, tipo, volume]; tipos: pop, whoosh, ding, carimbo, moedas, chaves, bip, erro, papel, clique, sino, aviao, porta
const som = (t, tipo, v = 1) => SOM.push([+t.toFixed(3), tipo, v]);
/* surge com pulo (back) e some suave */
function pop(id, t, t0, x, y, s = 1, t1 = 1e9, rot = 0) { const a = p(t, t0, t0 + .35), b = p(t, t1, t1 + .3);
  op(id, ss(cl(a * 2)) * (1 - b)); tr(id, `translate(${x} ${y + (1 - eo(a)) * 24 + eio(b) * 20}) scale(${s * (a ? back(a) : 0) * (1 - b * .2)}) rotate(${rot * (1 - eo(a))})`); }
/* número que conta de v0 a v1 */
const conta = (id, t, t0, t1, v0, v1, fmt = (v) => Math.round(v)) => { const e = $(id); if (e) e.textContent = fmt(lerp(v0, v1, eo(p(t, t0, t1)))); };
const brN = (v, c = 0) => v.toFixed(c).replace('.', ',');
/* texto svg grosso com contorno */
const txt = (x, y, s, cor, t, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Mont" font-weight="900" font-size="${s}" fill="${cor}" stroke="${TN}" ${/stroke-width/.test(extra) ? '' : `stroke-width="${Math.max(3, s / 9)}"`} paint-order="stroke" ${extra}>${t}</text>`;
