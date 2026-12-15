/* =========================================================
   1. MERCADO (0 – 4 s): sem carteira, PIX trava, "E agora?"
   ========================================================= */
{
  const prod = []; const cores = [VD, AM, AZ2, BR, VDm, AMm, AZm, '#fff'];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 46; i++) { const x = -360 + i * 58 + (r % 2) * 18, h = 56 + rnd(r * 50 + i) * 46, w = 40 + rnd(i * 3 + r) * 12;
    const c = cores[Math.floor(rnd(i * 7 + r * 11) * cores.length)]; const y = 250 + r * 150;
    prod.push(rnd(i + r * 9) > .5 ? `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="5" fill="${c}" ${S4}/><rect x="${x + 6}" y="${y - h * .65}" width="${w - 12}" height="${h * .28}" fill="${c === BR ? AZm : '#fff'}" opacity=".85"/>`
      : `<path d="M${x + 8} ${y} V${y - h + 16} Q${x + 8} ${y - h} ${x + w / 2} ${y - h} Q${x + w - 8} ${y - h} ${x + w - 8} ${y - h + 16} V${y} Z" fill="${c}" ${S4}/><rect x="${x + 14}" y="${y - h * .55}" width="${w - 28}" height="${h * .22}" fill="#fff" opacity=".85"/>`); }
  cena('mercado', 0, fi(3) + .1, [
    [.25, `<rect x="-600" y="-400" width="3100" height="1200" fill="${AZc}"/>
      <rect x="-600" y="-400" width="3100" height="110" fill="${AZ}"/>
      ${[0, 1, 2, 3, 4, 5].map((k) => `<g transform="translate(${-200 + k * 420} -290)"><rect x="-90" y="0" width="180" height="22" rx="8" fill="#fff" ${S4}/><path d="M-80 22 L-110 60 H110 L80 22 Z" fill="${AMc}" opacity=".7"/></g>`).join('')}
      <rect x="-420" y="96" width="2760" height="22" fill="${AZ2}" ${S4}/><rect x="-420" y="250" width="2760" height="18" fill="${AZ2}" ${S4}/>
      <rect x="-420" y="400" width="2760" height="18" fill="${AZ2}" ${S4}/><rect x="-420" y="550" width="2760" height="18" fill="${AZ2}" ${S4}/>
      ${prod.join('')}
      <g transform="translate(1500 -230)"><rect x="-150" y="0" width="300" height="70" rx="10" fill="${VD}" ${S4}/><text x="0" y="48" text-anchor="middle" font-family="Mont" font-weight="900" font-size="38" fill="#fff">CAIXA 3</text></g>`],
    [.6, `<rect x="-600" y="568" width="3100" height="600" fill="${AZm}"/>
      ${pessoa('fila1', { pele: PELES[3], roupa: VD, calca: AZ2, estilo: 'coque', cabelo: CAB[1] })}${pessoa('fila2', { pele: PELES[2], roupa: AMm, calca: TN, estilo: 'careca', cabelo: CAB[4] })}
      ${pessoa('caixa', { pele: PELES[1], roupa: VD, calca: TN, estilo: 'longo', cabelo: CAB[2], gola: AM })}
      <rect x="980" y="700" width="1300" height="40" fill="#e9eef7" ${S4}/>
      <rect x="980" y="738" width="1300" height="230" fill="${AZ}" ${S4}/>
      <g id="esteira">${[...Array(30)].map((_, k) => `<rect x="${990 + k * 44}" y="706" width="24" height="10" rx="4" fill="${AZm}"/>`).join('')}</g>
      <g id="itens"><rect x="1240" y="650" width="70" height="52" rx="6" fill="${AM}" ${S4}/><path d="M1330 702 V660 Q1350 640 1370 660 V702 Z" fill="${VDm}" ${S4}/><rect x="1390" y="620" width="40" height="82" rx="6" fill="#fff" ${S4}/></g>
      <g transform="translate(1720 600)"><rect x="-70" y="0" width="140" height="100" rx="10" fill="${TN}" ${S4}/><rect x="-56" y="12" width="112" height="44" rx="5" fill="${VDc}"/>
        <text id="maqTxt" x="0" y="44" text-anchor="middle" font-family="Mont" font-weight="900" font-size="24" fill="${VD2}">R$ 47,90</text></g>`],
    [1, `${pessoa('cli', { pele: PELES[2], roupa: AM, calca: AZ2, estilo: 'bone', cabelo: CAB[0], bone: AZ, itemD: `<g id="celCli" opacity="0">${CEL(AZ)}</g>` })}
      <g id="forro" opacity="0"><path d="M-20 0 Q0 46 22 0 Z" fill="#fff" ${S4}/></g>`],
    [1, `<g id="celZoom" opacity="0"><rect x="-210" y="-380" width="420" height="760" rx="58" fill="${TN}" ${S4}/><rect x="-182" y="-340" width="364" height="680" rx="30" fill="#fff"/>
      <rect x="-182" y="-340" width="364" height="110" rx="30" fill="${VD}"/><text x="0" y="-268" text-anchor="middle" font-family="Mont" font-weight="900" font-size="40" fill="#fff">Pagar</text>
      <text x="0" y="-140" text-anchor="middle" font-family="Mont" font-weight="900" font-size="64" fill="${AZ}">R$ 47,90</text>
      <g id="spin" transform="translate(0 60)"><circle r="64" fill="none" stroke="${AZc}" stroke-width="16"/><path d="M0 -64 A64 64 0 0 1 64 0" fill="none" stroke="${VD}" stroke-width="16" stroke-linecap="round"/></g>
      <g id="semRede" opacity="0" transform="translate(0 60)"><path d="M0 -76 L74 60 H-74 Z" fill="${AM}" ${S4}/><rect x="-7" y="-30" width="14" height="52" rx="6" fill="${TN}"/><circle cx="0" cy="40" r="9" fill="${TN}"/></g>
      <text id="semRedeT" opacity="0" x="0" y="230" text-anchor="middle" font-family="Mont" font-weight="900" font-size="42" fill="${AZ}">Sem conexão</text></g>`],
  ], [[0, 760, 700, 1.75], [fi(0) + 1.2, 800, 640, 1.55], [fi(1) + .25, 980, 600, 1.35], [fi(2) + .05, 860, 640, 1.2], [fi(3) + .5, 900, 660, 1.15]]);
}
function animaMercado(t) {
  pose('fila1', { x: 150, y: 860, s: .78, bE: [10, -100 - Math.sin(t * 3) * 6], bD: [-12, 96], sob: resp(t, 1), pisca: pisca(t, 1), h: Math.sin(t * 1.3) * 4, olhar: 4 });
  pose('fila2', { x: 380, y: 880, s: .8, bE: [6, 0], bD: [-30 - Math.sin(t * 5) * 4, 120], pD: Math.max(0, Math.sin(t * 9)) * -8, sob: resp(t, 2), pisca: pisca(t, 2), h: 6, olhar: 6 });
  const espera = p(t, fi(1) + .5, fi(1) + .9);
  pose('caixa', { x: 1480, y: 770, s: .86, bE: [lerp(30 + Math.sin(t * 6) * 18, 8, espera), lerp(-60, -20, espera)], bD: [lerp(-40, -10, espera), lerp(70, 20, espera)], sob: resp(t, 3), pisca: pisca(t, 3), h: lerp(Math.sin(t * 2) * 5, -6, espera), olhar: lerp(0, -6, espera), vira: -1 });
  tr('esteira', `translate(${-((Math.min(t, fi(1) + .7) * 60) % 44)} 0)`); tr('itens', `translate(${-Math.min(t, fi(1) + .5) * 60} 0)`);
  const bolso = p(t, .1, fi(0) + .3), bat = Math.abs(Math.sin(bolso * Math.PI * 3));
  const levanta = eio(p(t, fi(1) - .35, fi(1) + .1)), abre = back(p(t, fi(2) - .05, fi(2) + .35));
  let bE = [lerp(18 * bat, 50, abre), lerp(-24 * bat, -80, abre)], bD = [lerp(lerp(-8, -24, levanta), -60, abre), lerp(lerp(30 * bat, 140, levanta), 70, abre)];
  pose('cli', { x: 760, y: 1120, s: 1.18, bE, bD, sob: resp(t, 0) - abre * 6, pisca: pisca(t, 0), h: lerp(lerp(-8 * bat, 10, levanta), -8, abre), t: abre * -2, olhar: lerp(0, 5, levanta) });
  op('celCli', p(t, fi(0) + 1.1, fi(0) + 1.3)); op('forro', p(t, fi(0) + .7, fi(0) + .9) * (1 - p(t, fi(2) + .3, fi(2) + .6)));
  tr('forro', `translate(${760 - 70 * 1.18} ${1120 - 190 * 1.18})`);
  const tc = p(t, fi(1) - .25, fi(1) + .15), saiC = p(t, fi(2) - .2, fi(2) + .15);
  const erro = p(t, fi(1) + .5, fi(1) + .62), treme = erro > 0 ? Math.sin(t * 70) * 9 * (1 - p(t, fi(1) + .62, fi(1) + 1.1)) : 0;
  op('celZoom', ss(tc) * (1 - saiC)); tr('celZoom', `translate(${1300 + treme} ${560 + (1 - eo(tc)) * 500 + eio(saiC) * 600}) rotate(${(1 - eo(tc)) * 10 + saiC * 8}) scale(.8)`);
  tr('spin', `translate(0 60) rotate(${(erro ? fi(1) + .5 : t) * 540})`); op('spin', 1 - erro); op('semRede', erro); op('semRedeT', erro);
  tr('semRede', `translate(0 60) scale(${erro ? back(p(t, fi(1) + .5, fi(1) + .8)) : 0})`);
  $('maqTxt').textContent = erro ? 'ERRO' : 'R$ 47,90';
}
TIT.push([fi(2), fi(3) - .3, 'E agora?']);

/* =========================================================
   2. SUÉCIA (Estocolmo) e a volta atrás
   ========================================================= */
{
  const casas = []; const cc = [AMm, VDm, '#fff', AMc, AZm, VDc, AM, '#fff'];
  for (let i = 0; i < 11; i++) { const x = -420 + i * 250, h = 420 + rnd(i * 5) * 160, c = cc[i % cc.length];
    casas.push(`<g><path d="M${x} 800 V${800 - h} L${x + 40} ${800 - h} V${780 - h - 30} H${x + 80} V${770 - h - 60} H${x + 160} V${780 - h - 30} H${x + 200} V${800 - h} L${x + 240} ${800 - h} V800 Z" fill="${c}" ${S4}/>
      ${[0, 1, 2, 3].map((j) => [0, 1, 2].map((q) => `<rect x="${x + 34 + q * 64}" y="${800 - h + 40 + j * 96}" width="40" height="58" rx="18" fill="${AZ2}" opacity=".85" ${S4}/>`).join('')).join('')}</g>`); }
  const ped = [0, 1, 2, 3, 4].map((k) => pessoa('se' + k, { pele: PELES[(k + 2) % 6], roupa: [AZ2, VD2, AM2, AZ, VD][k], calca: TN, estilo: ['curto', 'longo', 'bone', 'coque', 'curto'][k], cabelo: CAB[(k + 3) % 5], bone: AM }));
  cena('suecia', fi(3) - .15, fi(5) - .2, [
    [0, `<rect x="-600" y="-500" width="3200" height="1700" fill="${AZc}"/><circle cx="1500" cy="140" r="70" fill="#fff" opacity=".9"/>
      ${nuvem('sn1', 300, 120, 1.2)}${nuvem('sn2', 1100, 70, .9)}${nuvem('sn3', 1800, 180, 1.1)}`],
    [.2, `<path d="M-600 560 ${[...Array(30)].map((_, k) => `L${-600 + k * 110} ${470 + (k % 3) * 40 - (k % 5 == 0 ? 90 : 0)}`).join(' ')} L2700 1100 H-600 Z" fill="${AZm}" opacity=".7"/>
      <g transform="translate(1530 280)"><path d="M0 0 V-260" stroke="${TN}" stroke-width="8"/><g id="flagSE" transform="translate(0 -260)">${bandeiraSE('bSE')}</g></g>`],
    [.55, casas.join('')],
    [1, `<rect x="-600" y="800" width="3200" height="400" fill="#b7c6de"/>${[...Array(60)].map((_, k) => `<rect x="${-600 + (k % 30) * 108 + (k > 29 ? 54 : 0)}" y="${812 + (k > 29 ? 34 : 0)}" width="100" height="28" rx="8" fill="#c9d5e8"/>`).join('')}
      <g transform="translate(1180 800)"><rect x="-200" y="-280" width="400" height="280" fill="#fff" ${S4}/><path d="M-240 -280 L-200 -360 H200 L240 -280 Z" fill="${AZ}" ${S4}/>
        ${[0, 1, 2, 3, 4, 5].map((k) => `<path d="M${-240 + k * 80} -280 Q${-200 + k * 80} -240 ${-160 + k * 80} -280" fill="${k % 2 ? AM : AZ}" ${S4}/>`).join('')}
        <rect x="-180" y="-150" width="360" height="40" fill="${AMc}" ${S4}/><text x="0" y="-305" text-anchor="middle" font-family="Mont" font-weight="900" font-size="40" fill="#fff">KAFÉ</text>
        <g transform="translate(110 -168)"><rect x="-40" y="-20" width="80" height="50" rx="8" fill="${TN}" ${S4}/><rect x="-30" y="-12" width="60" height="22" rx="4" fill="${VDc}"/></g></g>
      ${pessoa('atd', { pele: PELES[2], roupa: VD, calca: TN, estilo: 'longo', cabelo: '#c79a4a' })}
      ${ped.join('')}
      ${pessoa('cmp', { pele: PELES[4], roupa: AZ2, calca: TN, estilo: 'curto', cabelo: CAB[3], itemD: `<g id="cmpCel">${CEL('#fff')}</g><g id="cmpNota" opacity="0">${NOTA}</g>` })}
      <g id="neve">${[...Array(70)].map((_, k) => `<circle id="nv${k}" r="${3 + rnd(k) * 5}" fill="#fff" opacity=".9"/>`).join('')}</g>`],
    [1, `<g id="rebob" opacity="0"><circle r="120" fill="${AZ}" opacity=".88" ${S4}/><path d="M-6 -46 L-66 0 L-6 46 Z M58 -46 L-2 0 L58 46 Z" fill="${AM}"/></g>`],
  ], [[fi(3) - .15, 1530, 300, 1.35], [wt(3, 'chegou'), 1350, 420, 1.12], [fi(4) - .1, 1200, 520, 1.05], [fi(5) - .2, 1100, 560, 1.16]]);
}
function animaSuecia(t) {
  const t0 = fi(3) - .15, rev = p(t, fi(4) + .1, fi(4) + .5) * (1 - p(t, ff(4) - .1, ff(4) + .2));
  const tv = t - 4.2 * eio(p(t, fi(4) + .1, ff(4) + .2)); // o mundo anda para trás em "voltar atrás"
  tr('flagSE', `translate(0 -260) skewY(${Math.sin(t * 4) * 4}) scale(1 ${1 + Math.sin(t * 5) * .03})`);
  [0, 1, 2].forEach((k) => tr('sn' + (k + 1), `translate(${[300, 1100, 1800][k] + tv * 14 * (k + 1)} ${[120, 70, 180][k]}) scale(${[1.2, .9, 1.1][k]})`));
  for (let k = 0; k < 5; k++) { const v = [1, -1, 1, -1, 1][k], vel = 150 + k * 18; const x = -300 + ((rnd(k) * 2600 + v * tv * vel) % 2600 + 2600) % 2600; const a = andar(tv, .9 + k * .05, k * 2);
    pose('se' + k, { x, y: 1000 + (k % 2) * 60, s: .82 + (k % 2) * .08, vira: v, ...a, pisca: pisca(t, k + 5), olhar: 5 }); }
  pose('atd', { x: 1260, y: 690, s: .72, vira: -1, bE: [20, -60], bD: [-10, 40], sob: resp(t, 8), pisca: pisca(t, 8), olhar: 6 });
  const nota = p(t, fi(4) + .5, fi(4) + .7);
  pose('cmp', { x: 960, y: 1000, s: .95, bD: [-60 - Math.sin(t * 3) * 6, 80], bE: [6, 0], sob: resp(t, 9), pisca: pisca(t, 9), olhar: 6, h: 4 });
  op('cmpCel', 1 - nota); op('cmpNota', nota);
  for (let k = 0; k < 70; k++) { const vy = 60 + rnd(k + 3) * 60; const yy = ((rnd(k * 2) * 1300 + vy * (tv - t0)) % 1300 + 1300) % 1300 - 200;
    tr('nv' + k, `translate(${-300 + rnd(k * 5) * 2500 + Math.sin(t + k) * 20} ${yy})`); }
  op('rebob', rev); tr('rebob', `translate(1650 260) scale(${rev ? .7 + .3 * back(p(t, fi(4) + .1, fi(4) + .45)) : 0}) rotate(${Math.sin(t * 6) * 3})`);
}
TIT.push([wt(3, 'Suécia') - .05, ff(3) + .2, 'Suécia']);

/* =========================================================
   3. MAPA: da Suécia ao Brasil ("Começa por aqui")
   ========================================================= */
{
  const [bx, by] = MAPA.ptBR, [sx, sy] = MAPA.ptSE, mx = (bx + sx) / 2 - 300, my = (by + sy) / 2 - 200;
  cena('mapa', fi(5) - .35, fi(6) + .15, [
    [1, `<rect x="-2000" y="-2000" width="6000" height="5000" fill="${AZ}"/>
      ${MAPA.outros.map((d) => `<path d="${d}" fill="${AZ2}" stroke="${AZm}" stroke-width="1.5"/>`).join('')}
      <path d="${MAPA.suecia}" fill="${AM}" stroke="#fff" stroke-width="3"/>
      <path id="mBR" d="${MAPA.brasil}" fill="${AZ2}" stroke="#fff" stroke-width="3"/>
      <path id="rota" d="M${sx} ${sy} Q${mx} ${my} ${bx} ${by}" fill="none" stroke="${AM}" stroke-width="7" stroke-linecap="round"/>
      <g id="pinBR" opacity="0"><path d="M0 0 Q-34 -40 -34 -66 A34 34 0 1 1 34 -66 Q34 -40 0 0 Z" fill="${AM}" ${S4}/><circle cy="-66" r="13" fill="${VD}"/></g>`],
  ], [[fi(5) - .35, sx, sy + 60, 3.0], [fi(5) + .35, (sx + bx) / 2, (sy + by) / 2, 1.25], [ff(5) + .1, bx, by - 40, 2.4], [fi(6) + .3, bx, by - 30, 2.8]]);
}
function animaMapa(t) {
  const L = $('rota').getTotalLength(), v = eio(p(t, fi(5) - .2, ff(5) - .05));
  $('rota').setAttribute('stroke-dasharray', `${L * v} ${L}`);
  const enche = p(t, ff(5) - .3, ff(5) + .1); $('mBR').setAttribute('fill', enche > .5 ? VD : AZ2);
  const pin = p(t, ff(5) - .2, ff(5) + .2); op('pinBR', pin); tr('pinBR', `translate(${MAPA.ptBR[0]} ${MAPA.ptBR[1] - (1 - eo(pin)) * 120}) scale(${.7 * (pin ? back(pin) : 0)})`);
}

/* =========================================================
   4. CALÇADÃO: 154 milhões de usuários, 89% dos adultos
   ========================================================= */
{
  const ondas = []; for (let r = 0; r < 6; r++) ondas.push(`<path d="M-700 ${880 + r * 48} ${[...Array(40)].map(() => `q40 -${r % 2 ? 22 : 26} 80 0`).join(' ')}" fill="none" stroke="${AZ}" stroke-width="16"/>`);
  const gente = [...Array(10)].map((_, k) => pessoa('pv' + k, { pele: PELES[k % 6], roupa: [AZ2, VD, AMm, BR, VD2, AZ, AM, VDm, AZm, AMc][k], calca: [TN, AZ2, TN, AZ, TN][k % 5],
    estilo: ['curto', 'longo', 'bone', 'coque', 'careca', 'longo', 'curto', 'bone', 'coque', 'curto'][k], cabelo: CAB[k % 5], bone: [VD, AZ, AM][k % 3],
    itemD: `<g id="pvc${k}">${CEL(AZ)}</g><g id="pvp${k}" opacity="0">${CEL_PIX}</g>` }) + `<g id="pvb${k}" opacity="0"><circle r="30" fill="${VD}" stroke="#fff" stroke-width="6"/><path d="M0 -15 L15 0 L0 15 L-15 0 Z" fill="#fff"/></g>`);
  cena('rua', fi(6) - .1, fi(8) + .1, [
    [0, `<rect x="-800" y="-500" width="3600" height="1700" fill="#cfe0f6"/>${nuvem('rn1', 200, 160, 1.3)}${nuvem('rn2', 1300, 100, 1)}`],
    [.12, `<path d="M-800 620 L-300 620 Q-200 330 -60 300 Q40 330 90 620 L500 620 Q560 520 640 500 Q760 520 780 620 L2700 620 V1100 H-800 Z" fill="${VDm}" ${S4}/>
      <rect x="-800" y="600" width="3600" height="120" fill="${AZ2}"/><g id="mar">${[...Array(14)].map((_, k) => `<path d="M${-800 + k * 280} 640 q35 -14 70 0" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/>`).join('')}</g>`],
    [.4, `<rect x="-800" y="720" width="3600" height="60" fill="${AMc}"/>${palmeira(-200, 780, .9)}${palmeira(520, 780, 1)}${palmeira(1260, 780, .85)}${palmeira(1960, 780, 1)}`],
    [1, `<rect x="-800" y="770" width="3600" height="500" fill="#fff"/>${ondas.join('')}${gente.join('')}`],
  ], [[fi(6) - .1, 960, 520, 1.12], [fi(7) - .3, 980, 560, 1.0], [fi(7) + .4, 960, 600, .9], [fi(8) + .1, 960, 620, .88]]);
}
const PV = [...Array(10)].map((_, k) => ({ v: k % 2 ? -1 : 1, vel: 95 + rnd(k + 40) * 60, x0: rnd(k * 9 + 2) * 2600, y: 1010 + (k % 3) * 32, s: .72 + (k % 3) * .05 }));
function animaRua(t) {
  [0, 1].forEach((k) => tr('rn' + (k + 1), `translate(${[200, 1300][k] + t * 12} ${[160, 100][k]}) scale(${[1.3, 1][k]})`));
  tr('mar', `translate(${Math.sin(t * .9) * 30} 0)`);
  const para = eio(p(t, fi(7) - .2, fi(7) + .5));
  for (let k = 0; k < 10; k++) { const q = PV[k]; const tt = t - para * (t - (fi(7) - .2)) * .85;
    const x = -500 + ((q.x0 + q.v * q.vel * tt) % 2800 + 2800) % 2800; const a = andar(tt, .85, k * 1.7);
    const acende = p(t, fi(6) + .35 + (k * 7 % 10) * .2, fi(6) + .55 + (k * 7 % 10) * .2);
    const olhaCel = eio(acende);
    pose('pv' + k, { x, y: q.y, s: q.s, vira: q.v, pE: a.pE * (1 - para * .8), pD: a.pD * (1 - para * .8), bE: a.bE, bD: [lerp(a.bD[0], -24, olhaCel), lerp(a.bD[1], 140, olhaCel)], sob: a.sob * (1 - para), pisca: pisca(t, k), h: 8 * olhaCel, olhar: 5 });
    op('pvc' + k, 1 - acende); op('pvp' + k, acende);
    const bd = k === 6 ? 0 : p(t, wt(7, '89') + k * .06, wt(7, '89') + k * .06 + .35);
    op('pvb' + k, bd); tr('pvb' + k, `translate(${x} ${q.y - 560 * q.s - Math.sin(t * 3 + k) * 6}) scale(${bd ? back(bd) : 0})`); }
}
TIT.push([wt(6, '154') - .05, ff(6) + .1, '154 milhões', 'de usuários']);
TIT.push([wt(7, '89') - .05, ff(7) + .05, '89%', 'dos adultos do país']);

/* =========================================================
   5. CHAVES: 1 bilhão; 6 por pessoa; CPF, celular, e-mail…
   ========================================================= */
{
  const chaves = [...Array(64)].map((_, k) => { const c = CORK[k % 6]; return `<g id="kq${k}" opacity="0"><circle r="16" fill="${c}" ${S4}/><circle r="5" fill="${TN}"/><path d="M-5 14 V48 H5 V40 H12 V32 H5 V14" fill="${c}" ${S4}/></g>`; });
  const monte = [...Array(110)].map((_, k) => { const a = rnd(k) * Math.PI, r = Math.sqrt(rnd(k + 9)); const x = Math.cos(a) * 380 * r, y = -Math.sin(a) * 190 * r;
    const c = CORK[k % 6]; return `<g transform="translate(${x} ${y}) rotate(${rnd(k * 3) * 360}) scale(.9)"><circle r="16" fill="${c}" ${S4}/><path d="M-5 14 V44 H5 V36 H12 V28 H5 V14" fill="${c}" ${S4}/></g>`; });
  cena('chaves', fi(8) - .1, fi(11) + .1, [
    [.3, `<rect x="-800" y="-600" width="6200" height="1800" fill="${AMc}"/>${[...Array(40)].map((_, k) => `<rect x="${-800 + k * 160}" y="-600" width="80" height="1800" fill="${AMm}" opacity=".35"/>`).join('')}`],
    [1, `<rect x="-800" y="880" width="6200" height="400" fill="${AZm}"/>
      <g id="monte" transform="translate(960 900)">${monte.join('')}</g>
      <g id="chuva">${chaves.join('')}</g>
      ${pessoa('dono', { pele: PELES[1], roupa: VD, calca: AZ2, estilo: 'curto', cabelo: CAB[0], gola: AM, itemD: CHAVEIRO })}
      ${[0, 1, 2, 3].map((k) => `<g id="ct${k}" opacity="0"></g>`).join('')}
      <g id="duvida" opacity="0"><text font-family="Mont" font-weight="900" font-size="140" fill="${AZ}" stroke="#fff" stroke-width="8" paint-order="stroke">?</text></g>`],
  ], [[fi(8) - .1, 960, 420, 1.15], [ff(8), 960, 560, .95], [fi(9) - .05, 2200, 460, 1.1], [wt(9, 'conta'), 3330, 560, 1.5], [fi(10), 3370, 540, 1.52], [ff(10) + .1, 3390, 520, 1.6]]);
}
function animaChaves(t) {
  const t0 = fi(8) - .1;
  for (let k = 0; k < 64; k++) { const st = t0 + .1 + rnd(k) * 2.4, u = (t - st) / .9; const x = 960 + (rnd(k * 4) - .5) * 900;
    const y = u < 0 ? -200 : lerp(-200, 880 - rnd(k + 2) * 120, Math.min(1, u * u)); const sai = p(t, ff(8) + .2, fi(9));
    op('kq' + k, (u > 0 ? 1 : 0) * (1 - sai)); tr('kq' + k, `translate(${x} ${y}) rotate(${rnd(k) * 360 + Math.min(u, 1) * 300}) scale(1.1)`); }
  const m = eo(p(t, t0 + .5, ff(8))); tr('monte', `translate(960 900) scale(${.15 + .85 * m} ${.1 + .9 * m})`);
  const BD1 = -112, BD2 = -6;
  const coca = p(t, wt(10, 'ninguém') - .2, wt(10, 'ninguém') + .2), balanca = Math.sin(t * 5.2) * 14 * (1 - p(t, fi(10) + .4, fi(10) + 1.2) * .6);
  pose('dono', { x: 3150, y: 1060, s: 1.15, bD: [BD1 + Math.sin(t * 2.6) * 4, BD2], bE: [lerp(6, 150, eio(coca)), lerp(0, -150 + Math.sin(t * 18) * 10 * coca, eio(coca))],
    sob: resp(t, 3), pisca: pisca(t, 3), h: lerp(-12, 10, coca), olhar: lerp(6, 0, coca) });
  tr('chaveiro', `rotate(${-(BD1 + Math.sin(t * 2.6) * 4 + BD2) + balanca})`);
  for (let k = 0; k < 6; k++) tr('ck' + k, `translate(0 22) rotate(${Math.sin(t * 5.2 + k * .6) * 6})`);
  const EQ = [['CPF', wt(10, 'CPF')], ['Celular', wt(10, 'celular')], ['E-mail', wt(10, 'e-mail')], ['', wt(10, 'aleatória')]];
  EQ.forEach(([txt, a], k) => { const x = p(t, a - .1, a + .3); const g = $('ct' + k);
    if (k === 3) { const al = 'a9f3x7k2q8d1m4z6'; const n = Math.floor(t * 18); txt = [...Array(8)].map((_, i) => al[(n + i * 5) % al.length]).join(''); }
    g.innerHTML = `<g><rect x="-6" y="-26" width="${txt.length * 19 + 34}" height="48" rx="12" fill="${k === 3 ? '#fff' : AM}" ${S4}/><text x="${txt.length * 9.5 + 11}" y="10" text-anchor="middle" font-family="Mont" font-weight="900" font-size="28" fill="${AZ}">${txt}</text></g>`;
    g.setAttribute('opacity', eo(x)); g.setAttribute('transform', `translate(3560 ${380 + k * 78}) rotate(${Math.sin(t * 3 + k) * 2}) scale(${x ? back(x) * 1.15 : 0})`); });
  const dq = p(t, wt(10, 'decora') - .1, wt(10, 'decora') + .3); op('duvida', dq); tr('duvida', `translate(3060 ${330 - eo(dq) * 40}) rotate(${Math.sin(t * 6) * 8}) scale(${dq ? back(dq) : 0})`);
}
TIT.push([wt(8, '1') - .05, ff(8) + .1, '1 bilhão', 'de chaves cadastradas']);
TIT.push([wt(9, 'seis') - .05, ff(9) + .05, '≈ 6 por pessoa']);

/* =========================================================
   6. CIDADE À NOITE: 80 bilhões, R$ 35 trilhões, não cabe
   ========================================================= */
{
  const linha = [], perto = []; for (let i = 0; i < 16; i++) { const w = 150 + rnd(i) * 90, h = 260 + rnd(i + 3) * 380; linha.push(predio(-700 + i * 210, 900, w, h, [AZ2, '#13357f', AZ][i % 3], AMm, i, .45)); }
  for (let i = 0; i < 9; i++) { const w = 240 + rnd(i + 20) * 120, h = 380 + rnd(i + 30) * 360; perto.push(predio(-700 + i * 380, 1000, w, h, [TN, '#0f2a6b'][i % 2], AM, i + 40, .5)); }
  const pts = [...Array(18)].map((_, k) => [-500 + k * 170 + rnd(k) * 60, 560 - rnd(k + 7) * 300]);
  cena('cidade', fi(11) - .15, fi(14) + .1, [
    [0, `<rect x="-800" y="-2400" width="3600" height="3700" fill="${TN}"/><rect x="-800" y="300" width="3600" height="900" fill="${AZ}" opacity=".8"/>
      ${[...Array(80)].map((_, k) => `<circle id="st${k}" cx="${-700 + rnd(k) * 3400}" cy="${-2300 + rnd(k + 1) * 2700}" r="${2 + rnd(k + 2) * 3}" fill="#fff"/>`).join('')}
      <circle cx="1560" cy="160" r="70" fill="${AMc}"/>`],
    [.35, linha.join('') + `<g id="arcos">${[...Array(26)].map((_, k) => `<path id="ar${k}" fill="none" stroke="${k % 2 ? AM : '#3ddc7a'}" stroke-width="5" stroke-linecap="round"/><circle id="ad${k}" r="9" fill="#fff"/>`).join('')}</g>`],
    [.7, perto.join('')],
    [1, `<g id="pilha"></g><rect x="-800" y="1000" width="3600" height="300" fill="#081738"/>
      ${pessoa('pen', { pele: PELES[0], roupa: AM, calca: AZ2, estilo: 'curto', cabelo: CAB[2] })}
      <g id="giro">${[...Array(12)].map((_, k) => `<text id="dg${k}" font-family="Mont" font-weight="900" font-size="${40 + (k % 3) * 12}" fill="${k % 2 ? AM : '#fff'}" text-anchor="middle">${['8', '0', '3', '5', 'R$', '0', '1', '9', '%', '7', '2', '0'][k]}</text>`).join('')}</g>`],
  ], [[fi(11) - .15, 960, 520, 1.1], [ff(11), 980, 500, .95], [fi(12) - .05, 1350, 520, 1.0], [ff(12) + .2, 1350, -700, .9], [fi(13) + .5, 600, 620, 1.18], [fi(14) + .2, 600, 640, 1.25]]);
  CENA.cidade.pts = pts;
}
function animaCidade(t) {
  const P = CENA.cidade.pts, t0 = fi(11) - .15;
  for (let k = 0; k < 80; k++) op('st' + k, .4 + .6 * Math.abs(Math.sin(t * (1 + rnd(k) * 2) + k)));
  const ritmo = 1 + p(t, fi(11), ff(11)) * 2.5;
  for (let k = 0; k < 26; k++) { const per = 1.4 / ritmo, fase = (t - t0) / 1.4 * (1 + (ritmo - 1) * .5) + rnd(k) * 6, n = Math.floor(fase), u = fase - n; const a = P[Math.floor(rnd(k * 7 + n) * 18)], b = P[Math.floor(rnd(k * 11 + n + 3) * 18)];
    const mx = (a[0] + b[0]) / 2, my = Math.min(a[1], b[1]) - 160 - rnd(k + n) * 120; const ativo = k < 8 + (ritmo - 1) * 7.2;
    $('ar' + k).setAttribute('d', `M${a[0]} ${a[1]} Q${mx} ${my} ${b[0]} ${b[1]}`);
    const L = 2 * Math.hypot(mx - a[0], my - a[1]); const cab = eio(cl(u * 1.4)), cau = eio(cl(u * 1.4 - .4));
    $('ar' + k).setAttribute('stroke-dasharray', `${L * (cab - cau)} ${L * 4}`); $('ar' + k).setAttribute('stroke-dashoffset', -L * cau); op('ar' + k, ativo ? .9 : 0);
    const q = cab, x = (1 - q) * (1 - q) * a[0] + 2 * (1 - q) * q * mx + q * q * b[0], y = (1 - q) * (1 - q) * a[1] + 2 * (1 - q) * q * my + q * q * b[1];
    tr('ad' + k, `translate(${x} ${y})`); op('ad' + k, ativo && u < .72 ? 1 : 0); }
  const cresc = eio(p(t, fi(12) - .1, ff(12) + .3)), n = Math.floor(cresc * 90); let s = '';
  for (let i = 0; i < n; i++) s += `<g transform="translate(${1350 + Math.sin(i * 1.7) * 6} ${985 - i * 22})"><ellipse rx="110" ry="26" fill="${AM2}" ${S4}/><ellipse cy="-8" rx="110" ry="26" fill="${AM}" ${S4}/><text y="2" text-anchor="middle" font-family="Mont" font-weight="900" font-size="26" fill="${AM2}">R$</text></g>`;
  if (n < 90 && cresc > 0) { const u = (cresc * 90) % 1; s += `<g transform="translate(1350 ${lerp(985 - n * 22 - 400, 985 - n * 22, eo(u))})"><ellipse rx="110" ry="26" fill="${AM2}" ${S4}/><ellipse cy="-8" rx="110" ry="26" fill="${AM}" ${S4}/></g>`; }
  $('pilha').innerHTML = s;
  const ve = p(t, fi(13) - .3, fi(13) + .2), nega = Math.sin(t * 9) * 10 * p(t, wt(13, 'cabe') - .2, wt(13, 'cabe') + .2) * (1 - p(t, ff(13), ff(13) + .4));
  pose('pen', { x: 600, y: 1000, s: 1.15, bE: [lerp(6, 132, eio(ve)), lerp(0, -118, eio(ve))], bD: [lerp(-6, -132, eio(ve)), lerp(0, 118, eio(ve))], h: nega - 6 * (1 - ve), sob: resp(t, 4), pisca: pisca(t, 4) });
  for (let k = 0; k < 12; k++) { const a = t * 2.2 + k * Math.PI / 6, r = 150 + (k % 3) * 22; const aparece = p(t, fi(13) - .1 + k * .05, fi(13) + .2 + k * .05);
    tr('dg' + k, `translate(${600 + Math.cos(a) * r} ${1000 - 620 * 1.15 + 40 + Math.sin(a) * r * .35})`); op('dg' + k, aparece * (Math.sin(a) > -.2 ? 1 : .55)); }
}
TIT.push([wt(11, '80') - .05, ff(11) + .1, '80 bilhões', 'de transações em 2025']);
TIT.push([wt(12, '35') - .05, ff(12) + .15, 'R$ 35 trilhões']);

/* =========================================================
   7. UM DIA SÓ: 6/11/2026, 319,7 milhões em 24 h, recorde
   ========================================================= */
{
  cena('dia', fi(14) - .15, fi(17) + .1, [
    [.4, `<rect x="140" y="160" width="560" height="560" fill="#9fd0ff"/><circle id="sol" r="54" fill="${AM}"/><circle id="lua" r="42" fill="#fff" opacity="0"/>
      ${[...Array(5)].map((_, k) => predio(150 + k * 110, 720, 90, 140 + rnd(k + 70) * 180, [AZ2, AZm, VD2][k % 3], AMc, k + 70, .4)).join('')}
      <rect id="noite" x="140" y="160" width="560" height="560" fill="${TN}" opacity="0"/>`],
    [.75, `<path d="M-800 -600 H2800 V1300 H-800 Z M140 160 V720 H700 V160 Z" fill="#eef3fb" fill-rule="evenodd"/>
      <path d="M140 160 V720 H700 V160 Z" fill="none" stroke="${AZ}" stroke-width="22"/>
      <path d="M420 160 V720 M140 440 H700" stroke="${AZ}" stroke-width="12"/><rect x="100" y="720" width="640" height="28" fill="${AZ}"/>
      <g transform="translate(1590 330)"><circle r="150" fill="#fff" stroke="${AZ}" stroke-width="14"/>${[...Array(12)].map((_, k) => `<rect x="-4" y="-140" width="8" height="${k % 3 ? 16 : 28}" fill="${AZ}" transform="rotate(${k * 30})"/>`).join('')}
        <rect id="hora" x="-7" y="-80" width="14" height="88" rx="7" fill="${AZ}"/><rect id="minuto" x="-5" y="-122" width="10" height="130" rx="5" fill="${VD}"/><circle r="12" fill="${AM}" ${S4}/></g>`],
    [1, `<rect x="-800" y="900" width="3600" height="400" fill="${AZm}"/>
      <g transform="translate(1060 170)"><rect x="-230" y="0" width="460" height="560" rx="22" fill="#fff" ${S4}/><rect x="-230" y="0" width="460" height="130" rx="22" fill="${VD}" ${S4}/>
        <text x="0" y="88" text-anchor="middle" font-family="Mont" font-weight="900" font-size="56" fill="#fff">NOV · 2026</text>
        <rect x="-140" y="-26" width="30" height="62" rx="10" fill="${AM}" ${S4}/><rect x="110" y="-26" width="30" height="62" rx="10" fill="${AM}" ${S4}/>
        <text id="calN" x="0" y="400" text-anchor="middle" font-family="Mont" font-weight="900" font-size="250" fill="${AZ}">3</text>
        <text id="calD" x="0" y="490" text-anchor="middle" font-family="Mont" font-weight="800" font-size="52" fill="${VD}">terça</text>
        <g id="folha" opacity="0"><rect x="-230" y="130" width="460" height="430" fill="#fff" ${S4}/><text id="folN" x="0" y="400" text-anchor="middle" font-family="Mont" font-weight="900" font-size="250" fill="${AZ}">3</text><text id="folD" x="0" y="490" text-anchor="middle" font-family="Mont" font-weight="800" font-size="52" fill="${VD}">terça</text></g>
        <g id="carimbo" opacity="0"><g transform="rotate(-12)"><rect x="-290" y="-80" width="580" height="160" rx="16" fill="${AM}" stroke="${AZ}" stroke-width="12"/><text y="46" text-anchor="middle" font-family="Mont" font-weight="900" font-size="122" fill="${AZ}">RECORDE</text></g></g></g>
      <g id="poeira">${[...Array(14)].map((_, k) => `<circle id="po${k}" r="${8 + rnd(k) * 10}" fill="#fff" opacity="0"/>`).join('')}</g>`],
  ], [[fi(14) - .15, 1060, 420, 1.3], [wt(14, 'só'), 1060, 460, 1.18], [fi(15) - .2, 920, 330, .92], [ff(15), 960, 320, .94], [fi(16), 1060, 470, 1.12], [ff(16) + .4, 1060, 480, 1.08]]);
}
const DIAS = [['3', 'terça'], ['4', 'quarta'], ['5', 'quinta'], ['6', 'sexta-feira']];
function animaDia(t) {
  // folhas do calendário caem uma a uma até o dia 6 (sexta-feira)
  const fl = p(t, fi(14) + .2, wt(14, 'só') + .15), pos = fl * 3, idx = Math.min(3, Math.floor(pos)), u = pos - Math.floor(pos);
  const prox = DIAS[Math.min(3, idx + 1)], atual = DIAS[idx];
  if (fl < 1) { $('calN').textContent = prox[0]; $('calD').textContent = prox[1]; $('folN').textContent = atual[0]; $('folD').textContent = atual[1]; op('folha', 1 - ss(p(u, .6, 1)));
    tr('folha', `translate(${eio(u) * 60} ${-eio(u) * 260}) rotate(${-eio(u) * 28})`); }
  else { $('calN').textContent = '6'; $('calD').textContent = 'sexta-feira'; op('folha', 0); }
  const dia = eio(p(t, fi(15) - .1, ff(15) + .1)); const ang = dia * Math.PI * 2;
  tr('sol', `translate(${420 - Math.cos(ang) * 230} ${640 - Math.sin(ang + Math.PI / 2) * 380})`);
  tr('lua', `translate(${420 + Math.cos(ang) * 230} ${640 + Math.sin(ang + Math.PI / 2) * 380})`);
  const noite = cl(Math.sin(ang * .5) * 1.1); op('noite', noite * .78); op('lua', noite);
  tr('hora', `rotate(${dia * 720 + 90})`); tr('minuto', `rotate(${dia * 8640 + t * 6})`);
  const cb = p(t, fi(16) - .08, fi(16) + .1); op('carimbo', cb > 0 ? 1 : 0); tr('carimbo', `translate(0 320) scale(${lerp(2.6, 1, eo(cb))})`);
  const tre = p(t, fi(16) + .1, fi(16) + .45); const sh = tre > 0 && tre < 1 ? Math.sin(tre * 45) * (1 - tre) * 10 : 0;
  $('cena_dia').style.transform = `translate(${sh}px, ${sh * .6}px)`;
  for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2, r = 280 + eo(tre) * 160; op('po' + k, tre > 0 ? (1 - tre) * .9 : 0); tr('po' + k, `translate(${1060 + Math.cos(a) * r} ${490 + Math.sin(a) * r * .5})`); }
}
TIT.push([wt(15, '319') - .05, ff(15) + .05, '319,7 milhões', 'de PIX em 24 horas']);

/* =========================================================
   8. FEIRA, VAQUINHA, ALUGUEL: dois PIX por usuário no dia
   ========================================================= */
{
  const toldo = (x, w) => `<path d="M${x} 360 H${x + w} L${x + w + 30} 450 H${x - 30} Z" fill="${AM}" ${S4}/>${[...Array(Math.floor(w / 60) + 1)].map((_, k) => `<rect x="${x - 20 + k * 60}" y="360" width="30" height="90" fill="${VD}" opacity=".9"/>`).join('')}`;
  cena('feira', fi(17) - .15, fi(19) + .1, [
    [0, `<rect x="-800" y="-500" width="6400" height="1800" fill="#cfe0f6"/>${nuvem('fn1', 400, 140, 1.2)}${nuvem('fn2', 2100, 110, 1)}${nuvem('fn3', 3500, 160, 1.1)}`],
    [.5, `${[...Array(12)].map((_, k) => predio(-700 + k * 380, 900, 300, 300 + rnd(k + 300) * 260, [AZc, VDc, AMc, '#fff'][k % 4], AZm, k + 300, .3)).join('')}`],
    [1, `<rect x="-800" y="900" width="6400" height="400" fill="#c9d5e8"/>
      <g transform="translate(300 0)"><rect x="-260" y="640" width="520" height="260" fill="#fff" ${S4}/>${toldo(-260, 520)}<path d="M-250 450 V900 M250 450 V900" stroke="${TN}" stroke-width="10"/>
        ${[0, 1, 2, 3].map((k) => `<path d="M${-210 + k * 110} 640 q40 -60 80 0 Z" fill="${AMm}" ${S4}/>`).join('')}<rect x="-170" y="270" width="340" height="80" rx="12" fill="#fff" ${S4}/><text x="0" y="333" text-anchor="middle" font-family="Mont" font-weight="900" font-size="60" fill="${AZ}">PASTEL</text></g>
      ${pessoa('pst', { pele: PELES[3], roupa: '#fff', calca: TN, estilo: 'bone', cabelo: CAB[0], bone: VD })}
      ${pessoa('fcl', { pele: PELES[2], roupa: AZ2, calca: TN, estilo: 'longo', cabelo: CAB[1], itemD: CEL_PIX })}
      <g transform="translate(1500 0)"><rect x="0" y="260" width="900" height="640" fill="${AZc}" ${S4}/><rect x="0" y="230" width="900" height="40" fill="${AZ}" ${S4}/>
        <rect x="80" y="330" width="740" height="420" fill="${AMc}" ${S4}/><rect x="80" y="330" width="740" height="60" fill="${VD}" opacity=".9"/>
        <text x="450" y="373" text-anchor="middle" font-family="Mont" font-weight="900" font-size="34" fill="#fff">PARABÉNS!</text>
        ${[...Array(9)].map((_, k) => `<path d="M${100 + k * 80} 400 l40 30 l40 -30" fill="none" stroke="${[AM, AZ, VD][k % 3]}" stroke-width="6"/>`).join('')}</g>
      <g transform="translate(1950 700)"><rect x="-140" y="-10" width="280" height="20" fill="${AZ}" ${S4}/><path d="M-90 -10 V-80 H90 V-10 Z" fill="#fff" ${S4}/><path d="M-90 -80 H90 V-100 H-90 Z" fill="${AMm}" ${S4}/>
        ${[-50, -10, 30].map((x, k) => `<rect x="${x}" y="-140" width="10" height="40" fill="${AZm}"/><path id="chama${k}" d="M${x + 5} -160 q-8 10 0 16 q8 -6 0 -16" fill="${AM}"/>`).join('')}</g>
      <g transform="translate(2700 0)"><rect x="0" y="120" width="640" height="780" fill="${VDc}" ${S4}/>${[0, 1, 2, 3, 4].map((j) => [0, 1, 2, 3].map((q) => `<rect x="${50 + q * 145}" y="${170 + j * 100}" width="100" height="60" rx="4" fill="#fff" ${S4}/>`).join('')).join('')}
        <rect x="250" y="700" width="140" height="200" rx="8" fill="${AZ}" ${S4}/><circle cx="370" cy="800" r="8" fill="${AM}"/>
        <rect x="200" y="640" width="240" height="50" rx="8" fill="#fff" ${S4}/><text x="320" y="676" text-anchor="middle" font-family="Mont" font-weight="900" font-size="30" fill="${AZ}">Nº 202</text></g>
      <clipPath id="janVq"><rect x="1580" y="390" width="740" height="360"/></clipPath><g clip-path="url(#janVq)">
      ${pessoa('vq0p', { pele: PELES[4], roupa: VD, calca: TN, estilo: 'coque', cabelo: CAB[2], itemD: CEL_PIX })}
      ${pessoa('vq1p', { pele: PELES[5], roupa: AM, calca: TN, estilo: 'curto', cabelo: CAB[3], itemD: CEL_PIX })}
      ${pessoa('vq2p', { pele: PELES[0], roupa: AZ2, calca: TN, estilo: 'longo', cabelo: CAB[1], itemD: CEL_PIX })}</g>
      <rect x="1580" y="750" width="740" height="20" fill="${AZ}" ${S4}/>
      ${pessoa('inq', { pele: PELES[1], roupa: AMm, calca: AZ2, estilo: 'curto', cabelo: CAB[4], itemD: CEL_PIX })}
      ${check('okP', 520, 300, 1)}${check('okV', 2350, 300, 1)}${check('okA', 3020, 600, 1)}
      ${balaoPix('not1')}${balaoPix('not2')}`],
  ], [[fi(17) - .15, 640, 520, 1.6], [ff(17) - .2, 620, 520, 1.45], [wt(18, 'pastel') - .1, 470, 560, 1.05], [wt(18, 'vaquinha') - .15, 1950, 560, 1.05], [wt(18, 'aluguel') - .15, 3020, 560, 1.05], [fi(19) + .2, 3200, 560, 1.0]]);
}
function animaFeira(t) {
  [0, 1, 2].forEach((k) => tr('fn' + (k + 1), `translate(${[400, 2100, 3500][k] + t * 12} ${[140, 110, 160][k]}) scale(${[1.2, 1, 1.1][k]})`));
  pose('pst', { x: 300, y: 860, s: .75, bE: [30 + Math.sin(t * 4) * 10, -80], bD: [-20, 60], sob: resp(t, 1), pisca: pisca(t, 1), olhar: 5 });
  pose('fcl', { x: 640, y: 1040, s: 1.0, vira: -1, bD: [-40 + Math.sin(t * 2) * 4, 120], bE: [6, 0], sob: resp(t, 2), pisca: pisca(t, 2), h: 8, olhar: 6 });
  const n1 = p(t, wt(17, 'dois') - .1, wt(17, 'dois') + .25), n2 = p(t, wt(17, 'usuário') - .1, wt(17, 'usuário') + .25), sai = p(t, ff(17), ff(17) + .3);
  op('not1', n1 * (1 - sai)); tr('not1', `translate(760 ${440 - eo(n1) * 30}) scale(${n1 ? back(n1) * .8 : 0})`);
  op('not2', n2 * (1 - sai)); tr('not2', `translate(760 ${560 - eo(n2) * 30}) scale(${n2 ? back(n2) * .8 : 0})`);
  [0, 1, 2].forEach((k) => tr('chama' + k, `translate(0 ${Math.sin(t * 14 + k) * 2})`));
  pose('vq2p', { x: 2200, y: 1010, s: .72, vira: -1, bD: [-30 + Math.sin(t * 2.5) * 6, 130], bE: [6, 0], sob: resp(t, 7), pisca: pisca(t, 7), h: 6, olhar: 5 });
  pose('vq0p', { x: 1720, y: 1010, s: .72, bD: [-30 + Math.sin(t * 3) * 6, 130], bE: [10, -30], sob: resp(t, 5), pisca: pisca(t, 5), h: 6, olhar: 5 });
  pose('vq1p', { x: 1960, y: 1030, s: .72, vira: -1, bD: [-30, 130], bE: [40 + Math.sin(t * 6) * 20, -100], sob: resp(t, 6) - Math.abs(Math.sin(t * 6)) * 6, pisca: pisca(t, 6), olhar: 5 });
  const anda = p(t, wt(18, 'aluguel') - .9, wt(18, 'aluguel') - .1), a = andar(t, .9, 3), mov = anda > 0 && anda < 1;
  pose('inq', { x: lerp(2560, 2860, eio(anda)), y: 1040, s: .95, pE: mov ? a.pE : 0, pD: mov ? a.pD : 0, bE: [4, 0], bD: [-40, 120], sob: mov ? a.sob : resp(t, 7), pisca: pisca(t, 7), olhar: 5 });
  [['okP', 'pastel'], ['okV', 'vaquinha'], ['okA', 'aluguel']].forEach(([id, w]) => { const x = p(t, wt(18, w) + .05, wt(18, w) + .4);
    op(id, x); tr(id + '_s', `scale(${x ? back(x) : 0}) rotate(${(1 - eo(x)) * -40})`); });
}

/* =========================================================
   9. BANCO CENTRAL: a pesquisa de 2024
   ========================================================= */
{
  cena('bc', fi(19) - .15, fi(20) + .2, [
    [0, `<rect x="-800" y="-900" width="3600" height="2200" fill="#cfe0f6"/>${nuvem('bn1', 300, 120, 1.3)}${nuvem('bn2', 1500, 60, 1)}`],
    [.45, `<rect x="-800" y="800" width="3600" height="500" fill="${VDm}"/>
      <g transform="translate(760 820)"><rect x="-230" y="-1040" width="460" height="1040" fill="#24324d" ${S4}/>
        ${[...Array(19)].map((_, j) => `<rect x="-210" y="${-1020 + j * 52}" width="420" height="30" fill="#3d5580"/>`).join('')}
        <rect x="-300" y="-100" width="600" height="100" fill="#2f3f5f" ${S4}/><rect x="-90" y="-80" width="180" height="80" fill="${AZc}" opacity=".7"/></g>
      ${[0, 1, 2].map((k) => `<g transform="translate(${1180 + k * 130} 800)"><path d="M0 0 V-360" stroke="${TN}" stroke-width="7"/><g id="bfl${k}" transform="translate(0 -360) scale(.9)">${bandeiraBR('bb' + k)}</g></g>`).join('')}`],
    [1, `<rect x="-800" y="900" width="3600" height="400" fill="${VD}"/><path d="M-800 900 H2800" stroke="${TN}" stroke-width="6"/>
      ${pessoa('mr', { pele: PELES[2], roupa: AM, calca: AZ2, estilo: 'careca', cabelo: CAB[4] })}
      ${pessoa('pq', { pele: PELES[5], roupa: AZ2, calca: TN, estilo: 'coque', cabelo: CAB[1], gola: '#fff', itemE: PRANCHETA })}
      <g id="balao" opacity="0"><path d="M-230 -110 H230 Q260 -110 260 -80 V70 Q260 100 230 100 H-60 L-110 150 L-100 100 H-230 Q-260 100 -260 70 V-80 Q-260 -110 -230 -110 Z" fill="#fff" ${S4}/>
        <g id="ic0"><rect x="-56" y="-32" width="112" height="64" rx="8" fill="${VDc}" ${S4}/><circle r="16" fill="none" stroke="${VD}" stroke-width="5"/></g>
        <g id="ic1"><rect x="-56" y="-36" width="112" height="72" rx="10" fill="${AZ2}" ${S4}/><rect x="-56" y="-16" width="112" height="14" fill="${TN}"/><rect x="-40" y="10" width="34" height="14" rx="3" fill="${AM}"/></g>
        <g id="ic2"><path d="M0 -40 L40 0 L0 40 L-40 0 Z" fill="${VD}" ${S4}/><path d="M0 -16 L16 0 L0 16 L-16 0 Z" fill="#fff"/></g></g>`],
  ], [[fi(19) - .15, 860, 120, 1.1], [wt(19, 'Banco') + .3, 960, 420, 1.0], [wt(19, 'perguntar'), 1250, 560, 1.1], [fi(20) + .7, 1300, 560, 1.16]]);
}
function animaBC(t) {
  [0, 1].forEach((k) => tr('bn' + (k + 1), `translate(${[300, 1500][k] + t * 10} ${[120, 60][k]}) scale(${[1.3, 1][k]})`));
  [0, 1, 2].forEach((k) => tr('bfl' + k, `translate(0 -360) scale(.9) skewY(${Math.sin(t * 4 + k) * 5})`));
  const chega = p(t, wt(19, 'Central') - .2, wt(19, 'perguntar') + .1), a = andar(t, .9, 1), andando = chega > 0 && chega < 1;
  pose('pq', { x: lerp(2300, 1500, eio(chega)), y: 1060, s: 1.0, vira: -1, pE: andando ? a.pE : 0, pD: andando ? a.pD : 0,
    bE: [14, -96], bD: andando ? a.bD : [-30 + Math.sin(t * 4) * 8, 100], sob: andando ? a.sob : resp(t, 2), pisca: pisca(t, 2), olhar: 6 });
  const pensa = p(t, wt(19, 'paga'), wt(19, 'paga') + .4);
  pose('mr', { x: 1000, y: 1060, s: 1.0, bE: [6, 0], bD: [-6 - pensa * 40, pensa * 110], sob: resp(t, 3), pisca: pisca(t, 3), h: -6, olhar: 6 });
  const bl = p(t, wt(19, 'como') - .1, wt(19, 'como') + .3); op('balao', bl); tr('balao', `translate(1420 ${430 - eo(bl) * 20}) scale(${bl ? back(bl) * .85 : 0})`);
  [0, 1, 2].forEach((k) => { const x = p(t, wt(19, 'paga') + k * .2, wt(19, 'paga') + k * .2 + .3); tr('ic' + k, `translate(${-150 + k * 150} -5) scale(${.4 + .6 * (x ? back(x) : 0)})`); });
}

Object.assign(ANIMA, { mercado: animaMercado, suecia: animaSuecia, mapa: animaMapa, rua: animaRua, chaves: animaChaves, cidade: animaCidade, dia: animaDia, feira: animaFeira, bc: animaBC });
