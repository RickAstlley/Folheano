/* =========================================================
   BLOCO 1 (61 s – 3 min): pesquisa do BC e o bolso do Brasil
   ========================================================= */
const predios = (n, x0, y, passo, k0, cores = [AZc, VDc, AMc, '#fff']) => [...Array(n)].map((_, k) => predio(x0 + k * passo, y, passo - 40, 260 + rnd(k + k0) * 300, cores[k % cores.length], AZm, k + k0, .3)).join('');

/* 10. PONTO DE ÔNIBUS: 68,9% ainda usam nota */
{
  const gente = [...Array(10)].map((_, k) => pessoa('pt' + k, { pele: PELES[(k * 5) % 6], roupa: [VD, AM, AZ2, '#fff', VD2, AMm, AZ, VDm, AM2, AZm][k], calca: [TN, AZ2, TN, VD2, AZ, TN, AZ2, TN, AZ, TN][k],
    estilo: ['curto', 'coque', 'bone', 'longo', 'careca', 'cacheado', 'gorro', 'curto', 'longo', 'curto'][k], cabelo: CAB[k % 5], velho: k === 4, oculos: k === 4 || k === 8, bolsa: k === 1 ? VD2 : null, barba: k === 7, saia: k === 3 ? AZ : null,
    bone: AZ, gorroCor: VD, itemD: [3, 6, 8].includes(k) ? CEL(AZ) : `<g id="ptn${k}" opacity="0">${CEDULA_MAO}</g>` })).join('');
  cena('ponto', fi(20) - .15, fi(21) + .1, [
    [0, `${ceu()}${nuvem('pn1', 200, 110, 1.1)}${nuvem('pn2', 1300, 70, .9)}`],
    [.35, `${predios(9, -500, 700, 360, 40)}${arvore(140, 700, .8)}${arvore(1500, 700, .9, VD2)}`],
    [.7, `${chao(700, '#8a97ad')}<path d="M-3000 790 H9000" stroke="#fff" stroke-width="10" stroke-dasharray="70 60"/>${onibus('pbus', AM, 'CENTRO')}${carro('pcar', VD)}`],
    [1, `${chao(890, '#c9d5e8')}<path d="M-3000 905 H9000" stroke="${AZm}" stroke-width="6"/>
      <g transform="translate(960 0)"><rect x="-820" y="470" width="1640" height="36" rx="8" fill="${AZ}" ${S4}/><rect x="-800" y="506" width="1600" height="14" fill="${AMm}"/>
        ${[-780, -260, 260, 780].map((x) => `<rect x="${x - 8}" y="506" width="16" height="400" fill="${AZ2}" ${S4}/>`).join('')}
        <rect x="-760" y="520" width="440" height="300" fill="${AZc}" opacity=".55" ${S4}/><text x="-540" y="590" text-anchor="middle" font-family="Mont" font-weight="900" font-size="40" fill="${AZ}">PONTO</text>
        <path d="M-700 620 H-380 M-700 660 H-430 M-700 700 H-400" stroke="${AZm}" stroke-width="10" stroke-linecap="round"/>
        <g transform="translate(860 520)"><rect x="-14" y="0" width="28" height="380" fill="${TN}"/><rect x="-60" y="-10" width="120" height="70" rx="10" fill="${VD}" ${S4}/><path d="M-30 25 H30 M-30 25 l14 -12 M-30 25 l14 12" stroke="#fff" stroke-width="6" fill="none"/></g></g>
      ${gente}`],
  ], [[fi(20) - .15, 640, 640, 1.55], [fi(20) + 1.2, 900, 600, 1.08], [wt(20, 'ainda'), 960, 580, 1.0], [wt(20, 'dinheiro'), 760, 640, 1.3], [fi(21) + .1, 700, 650, 1.38]]);
}
function animaPonto(t) {
  tr('pn1', `translate(${200 + t * 8} 110) scale(1.1)`); tr('pn2', `translate(${1300 + t * 12} 70) scale(.9)`);
  const t0 = fi(20) - .15; tr('pbus', `translate(${lerp(-700, 2900, p(t, t0, t0 + 2.6))} 880)`); tr('pcar', `translate(${lerp(2700, -800, p(t, t0 + 1.4, t0 + 3.6))} 880) scale(-1 1)`);
  for (let k = 0; k < 10; k++) { const x = 220 + k * 165, nota = ![3, 6, 8].includes(k), u = nota ? eo(p(t, fi(20) + .25 + k * .1, fi(20) + .6 + k * .1)) : 0;
    const olhaBus = Math.sin(p(t, t0, t0 + 2.6) * Math.PI) * 6;
    pose('pt' + k, { x, y: 1000 + (k % 2) * 14, s: .62, vira: k % 3 === 0 ? -1 : 1, bE: [4, 0], bD: nota ? [lerp(-4, -158, u), lerp(0, 18, u)] : [-30, 120], sob: resp(t, k) - u * 4,
      pisca: pisca(t, k), h: olhaBus + Math.sin(t * 1.1 + k) * 2, olhar: nota ? lerp(3, 0, u) : 6, boca: u > .5 && k % 2 ? 'sorri' : 'neutra', sobr: u * .6 });
    if (nota) op('ptn' + k, u); }
}
ANIMA.ponto = animaPonto;
TIT.push([fi(20) + .15, ff(20) + .05, '68,9%', 'ainda usam dinheiro vivo']);
[0, 1, 2, 4, 5, 7, 9].forEach((k, i) => som(fi(20) + .3 + k * .1, 'papel', .5));

/* 11. CORRIDA: 22% x 46,1%, o PIX ganha */
{
  const torcida = []; for (let r = 0; r < 6; r++) for (let i = 0; i < 70; i++) { const x = -900 + i * 52 + (r % 2) * 26, y = 330 + r * 58;
    torcida.push(`<g id="tc${r}_${i}"><circle cx="${x}" cy="${y}" r="17" fill="${PELES[(i + r) % 6]}" stroke="${TN}" stroke-width="3"/><path d="M${x - 22} ${y + 44} Q${x} ${y + 10} ${x + 22} ${y + 44}" fill="${[VD, AM, AZ2, '#fff'][(i * 3 + r) % 4]}" stroke="${TN}" stroke-width="3"/></g>`); }
  const barra = (id, y, cor, icone) => `<g transform="translate(-300 ${y})">${icone}<rect x="60" y="-24" width="500" height="48" rx="12" fill="${AZ}" stroke="#fff" stroke-width="4"/><rect id="${id}" x="64" y="-20" width="0" height="40" rx="9" fill="${cor}"/></g>`;
  cena('corrida', fi(21) - .15, fi(24) + .1, [
    [0, ceu('#d6e4f7')],
    [.3, `<rect x="-1000" y="280" width="4000" height="420" fill="${AZ2}" ${S4}/>${torcida.join('')}<rect x="-1000" y="270" width="4000" height="26" fill="${VD}" ${S4}/>
      ${[...Array(12)].map((_, k) => `<path d="M${-900 + k * 340} 270 V150" stroke="${TN}" stroke-width="6"/><path id="fl${k}" d="M${-900 + k * 340} 150 l60 16 l-60 16 Z" fill="${[AM, VD, '#fff'][k % 3]}" ${S4}/>`).join('')}
`],
    [.65, `${chao(700, AZ2)}<rect x="-3000" y="700" width="12000" height="20" fill="#fff"/><g id="faixas">${[0, 1, 2, 3].map((j) => `<path d="M-3000 ${780 + j * 110} H9000" stroke="#fff" stroke-width="6"/>`).join('')}
      ${[...Array(40)].map((_, k) => `<text x="${-2400 + k * 300}" y="${860 + (k % 3) * 110}" font-family="Mont" font-weight="900" font-size="40" fill="#fff" opacity=".35">${(k % 4) + 1}</text>`).join('')}</g>`],
    [1, `<g id="chegada"><rect x="-8" y="560" width="16" height="560" fill="#fff" ${S4}/><path d="M0 1120 V700" stroke="#fff" stroke-width="40" stroke-dasharray="40 40"/><rect x="-60" y="520" width="120" height="50" rx="8" fill="${AM}" ${S4}/>
        <path id="fita1" d="M0 780 Q-40 820 -80 840" stroke="${AM}" stroke-width="12" fill="none"/></g>
      ${pessoa('rc', { pele: PELES[0], roupa: VD, calca: '#fff', estilo: 'cacheado', cabelo: CAB[0], cracha: AM, sapato: AM2, itemD: `<g transform="scale(1.6)">${CEDULA_MAO}</g>` })}
      ${pessoa('rp', { pele: PELES[2], roupa: AZ, calca: '#fff', estilo: 'curto', cabelo: CAB[3], cracha: VD, sapato: VD, itemD: `<g transform="scale(1.4)">${CEL_PIX}</g>` })}
      <g id="confete">${[...Array(48)].map((_, k) => `<rect id="cf${k}" x="-7" y="-12" width="14" height="24" rx="3" fill="${[AM, VD, '#fff', AZ2][k % 4]}" ${S4.replace('4', '2')}/>`).join('')}</g>`],
  ], [[fi(21) - .15, 960, 700, 1.5], [fi(21) + 1.4, 960, 680, 1.3], [fi(22) + .3, 1050, 700, 1.35], [fi(23), 1200, 720, 1.45], [fi(24) + .1, 1260, 720, 1.5]]);
}
function animaCorrida(t) {
  const t0 = fi(21) - .15, vel = 1700;
  tr('faixas', `translate(${-((t - t0) * vel) % 1200} 0)`);
  for (let r = 0; r < 6; r++) for (let i = 0; i < 70; i += 1) { const pulo = Math.max(0, Math.sin(t * 9 + i * .7 + r)) * (6 + 10 * p(t, fi(23), fi(23) + .3)); tr(`tc${r}_${i}`, `translate(0 ${-pulo})`); }
  for (let k = 0; k < 12; k++) tr('fl' + k, `skewY(${Math.sin(t * 5 + k) * 6})`);
  // o PIX passa na frente durante a frase 22 e cruza a chegada na 23
  const passa = eio(p(t, fi(22) + .2, ff(22))), ch = p(t, fi(23) - .6, fi(23) + .5);
  const xc = lerp(1060, 880, passa), xp = lerp(840, 1240, passa);
  const ac = andar(t, 2.3, 0), ap = andar(t, 2.5, 1.7), fim = p(t, fi(23) + .45, fi(23) + .9);
  const corre = (a, m = 1) => ({ pE: a.pE * 1.7 * m, pD: a.pD * 1.7 * m, sob: a.sob * 1.6 * m, t: 8 * m });
  pose('rc', { x: xc, y: 1060, s: .92, ...corre(ac), bE: [ac.bE[0] * 2, -70], bD: [-40 + ac.bD[0] * 1.5, 80], pisca: pisca(t, 2), boca: passa > .5 ? 'o' : 'fala', olhar: 6, sobr: passa * .8 });
  pose('rp', { x: xp + fim * 30, y: 1080, s: .95, ...corre(ap, 1 - fim * .7), bE: fim > .2 ? [lerp(ap.bE[0] * 2, 160, fim), -20] : [ap.bE[0] * 2, -70], bD: fim > .2 ? [lerp(-40, -165, fim), 10] : [-40 + ap.bD[0] * 1.5, 80],
    pisca: pisca(t, 3), boca: fim > .3 ? 'sorri' : 'fala', olhar: 6, sobr: fim });
  tr('chegada', `translate(${lerp(2600, xp + 70, eo(ch))} 0)`); op('chegada', ch > 0 ? 1 : 0);
  $('fita1').setAttribute('d', fim > 0 ? `M0 780 Q-60 ${820 + fim * 40} -140 ${860 + fim * 100}` : 'M0 780 Q-40 800 -80 790');
  const cf = p(t, fi(23) + .45, fi(23) + 2.4);
  for (let k = 0; k < 48; k++) { const ang = -Math.PI / 2 + (rnd(k) - .5) * 2.2, v = 700 + rnd(k + 9) * 600, tt = cf * 2;
    tr('cf' + k, `translate(${xp + 60 + Math.cos(ang) * v * tt} ${560 + Math.sin(ang) * v * tt + 500 * tt * tt}) rotate(${t * 400 * (rnd(k + 3) - .5)})`); op('cf' + k, cf > 0 && cf < 1 ? 1 - cf * .6 : 0); }
}
ANIMA.corrida = animaCorrida;
TIT.push([fi(21) + .35, ff(21) + .05, '22%', 'pagam principalmente com dinheiro vivo'], [fi(22) + .35, ff(22) + .05, '46,1%', 'pagam principalmente com PIX']);
som(fi(21) + .4, 'whoosh', .5); som(fi(22) + .4, 'whoosh', .5); som(fi(23) + .45, 'sino', .7);

/* 12. BOLSOS: sete em cada dez */
{
  const jeans = [AZ2, AZ, '#3b5a9a', TN, AZm, '#2a4f8f', AZ2, '#4a6aa8', AZ, '#33508a'], blusa = [VD, AM, '#fff', AZm, VD2, AMm, AM, VDm, '#fff', AM2];
  const temNota = [1, 1, 0, 1, 1, 0, 1, 1, 0, 1];
  const corpo = (k) => { const x = 105 + k * 190, c = jeans[k], cs = escurece(c, .25);
    return `<g id="bq${k}" transform="translate(${x} 0)"><path d="M-82 120 Q-86 -10 -70 -60 H70 Q86 -10 82 120 Z" fill="${blusa[k]}" ${S4}/>
      <path d="M-84 110 H84 L90 1200 H8 L0 560 L-8 1200 H-90 Z" fill="${c}" ${S4}/><path d="M-84 130 H84" stroke="${TN}" stroke-width="18"/><rect x="-14" y="120" width="28" height="22" rx="4" fill="${AM}" ${S4}/>
      <path d="M0 140 V560" stroke="${cs}" stroke-width="4"/><path d="M-64 154 V120 M64 154 V120" stroke="${TN}" stroke-width="5"/>
      ${[-1, 1].map((l) => `<g transform="translate(${l * 44} 300)">
        ${temNota[k] && l === 1 ? `<g id="bz${k}">${`<g transform="rotate(${-8 + rnd(k) * 16})"><g transform="translate(0 -20)">${cedula(['20', '50', '10', '5', '100', '2', '20'][k % 7], [VDc, AMc, AZc][k % 3], 64, 104).replace(/rx="6"/, 'rx="6"')}</g></g>`}</g>` : ''}
        ${!temNota[k] && l === 1 ? `<rect x="-20" y="-58" width="40" height="70" rx="7" fill="${TN}" ${S4}/>` : ''}
        <path d="M-34 -40 H34 L30 46 L0 64 L-30 46 Z" fill="${c}" ${S4}/><path d="M-27 -30 H27 L24 40 L0 54 L-24 40 Z" fill="none" stroke="${AM}" stroke-width="3" stroke-dasharray="7 5"/></g>`).join('')}
      <path d="M-70 560 Q-50 600 -60 640 M70 560 Q50 600 60 640" stroke="${cs}" stroke-width="4" fill="none"/></g>`; };
  cena('bolso', fi(24) - .15, fi(26) + .1, [
    [0, `<rect x="-2000" y="-1000" width="6000" height="3000" fill="${AMc}"/>${[...Array(30)].map((_, k) => `<rect x="${-600 + k * 120}" y="-1000" width="60" height="3000" fill="#fff" opacity=".35"/>`).join('')}`],
    [1, `${[...Array(10)].map((_, k) => corpo(k)).join('')}
      <g id="interroga" opacity="0">${txt(0, 0, 260, AM, '?')}</g>`],
  ], [[fi(24) - .15, 700, 420, 1.25], [fi(24) + 1.6, 1000, 470, 1.08], [fi(25) - .1, 960, 480, 1.02], [fi(25) + .8, 869, 330, 2.3], [fi(26) + .1, 869, 320, 2.5]]);
}
function animaBolso(t) {
  const temNota = [1, 1, 0, 1, 1, 0, 1, 1, 0, 1]; let n = 0;
  for (let k = 0; k < 10; k++) { tr('bq' + k, `translate(${105 + k * 190 + Math.sin(t * 1.3 + k) * 6} ${Math.abs(Math.sin(t * 1.3 + k)) * 4})`);
    if (temNota[k]) { const u = p(t, wt(24, 'bolso') + n * .22, wt(24, 'bolso') + n * .22 + .3); tr('bz' + k, `translate(0 ${-eo(u) * 70 + (u ? back(u) - 1 : 0) * 20})`); n++; } }
  const q = p(t, fi(25) + .3, fi(25) + .65); op('interroga', q); tr('interroga', `translate(${869 + 120} ${330 - eo(q) * 30}) scale(${q ? back(q) * .7 : 0}) rotate(${Math.sin(t * 3) * 6})`);
}
ANIMA.bolso = animaBolso;
TIT.push([wt(24, 'sete') - .2, ff(24) + .2, '7 em 10', 'ainda carregam nota']);
[0, 3, 6].forEach((n) => som(wt(24, 'bolso') + n * .22, 'papel', .4)); som(fi(25) + .3, 'pop', .6);
