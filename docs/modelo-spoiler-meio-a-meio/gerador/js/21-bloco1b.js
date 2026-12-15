/* 13. PERIFERIA: obra (diária em nota), mercadinho (fiado), cozinha da avó (envelope) */
{
  const morro = []; for (let i = 0; i < 46; i++) { const x = -200 + (i % 23) * 230 + (i > 22 ? 110 : 0), y = 820 - (i > 22 ? 190 : 0) - Math.sin((x + 200) / 5200 * Math.PI) * 300;
    morro.push(casaMorro(x, y, 150 + rnd(i) * 70, 110 + rnd(i + 5) * 80, [AMc, VDc, AZc, '#fff', AMm, VDm, '#f4e3b5'][i % 7], i)); }
  const prat = (x, y) => { let s = ''; for (let r = 0; r < 3; r++) { s += `<rect x="${x}" y="${y + r * 90}" width="420" height="10" fill="${AZ2}" ${S4}/>`;
    for (let i = 0; i < 8; i++) { const c = [VD, AM, AZ2, '#fff', VDm, AMm][(i + r * 3) % 6], h = 34 + rnd(i + r * 8) * 34; s += `<rect x="${x + 10 + i * 51}" y="${y + r * 90 - h}" width="38" height="${h}" rx="4" fill="${c}" ${S4}/>`; } } return s; };
  const tijolos = []; for (let r = 0; r < 9; r++) for (let i = 0; i < 9 - (r > 5 ? (r - 5) * 2 : 0); i++) tijolos.push(`<rect x="${620 + i * 74 + (r % 2) * 37}" y="${940 - (r + 1) * 40}" width="70" height="36" fill="${r % 3 ? AMm : AM2}" stroke="${TN}" stroke-width="3"/>`);
  cena('periferia', fi(26) - .15, fi(31) + .1, [
    [0, `${ceu('#d6e6f8')}<circle cx="3800" cy="-80" r="90" fill="${AMm}"/>${nuvem('pf1', 600, -120, 1.3)}${nuvem('pf2', 2400, -200, 1.1)}${nuvem('pf3', 4200, -60, 1)}
      <g id="pipa"><path d="M0 0 L40 -60 L80 0 L40 50 Z" fill="${AM}" ${S4}/><path d="M40 -60 V50 M0 0 H80" stroke="${VD}" stroke-width="4"/><path id="rabo" d="M40 50 q-20 40 0 80 q20 40 0 80" stroke="${VD}" stroke-width="5" fill="none"/></g>
      <path id="linhaPipa" d="" stroke="${TN}" stroke-width="2" fill="none"/>`],
    [.3, `<path d="M-1500 900 Q1000 300 2400 420 Q3800 300 6400 900 V1600 H-1500 Z" fill="${VDm}" ${S4}/>${morro.join('')}`],
    [1, `${chao(940, '#b9c4d6', -2000, 9000)}<rect x="-2000" y="940" width="9000" height="34" fill="#d7dfeb"/><path d="M-2000 1040 H7000" stroke="#fff" stroke-width="10" stroke-dasharray="80 70"/>
      <g><path d="M320 940 V560 M1400 940 V560 M320 700 H1400 M320 560 H1400" stroke="${AZ2}" stroke-width="12"/>${[0, 1, 2].map((k) => `<path d="M${320 + k * 360} 700 L${680 + k * 360} 560" stroke="${AZ2}" stroke-width="6" opacity=".7"/>`).join('')}
        <rect x="300" y="690" width="1120" height="16" fill="#9a7550" ${S4}/>${tijolos.join('')}
        <g transform="translate(240 940)"><rect x="-70" y="-90" width="120" height="90" rx="8" fill="#fff" ${S4}/><text x="-10" y="-38" text-anchor="middle" font-family="Mont" font-weight="900" font-size="22" fill="${AZ}">CIMENTO</text></g>
        <g transform="translate(1560 940)"><circle cx="-90" cy="-26" r="26" fill="${TN}"/><path d="M-120 -60 H70 L40 -140 H-150 Z" fill="${AZ2}" ${S4}/><path d="M60 -80 L130 -30" stroke="${TN}" stroke-width="8"/></g>
        <g transform="translate(1900 940)"><circle cx="-50" cy="-20" r="20" fill="${TN}"/><circle cx="50" cy="-20" r="20" fill="${TN}"/><g id="betoneira" transform="translate(0 -130)"><ellipse rx="90" ry="70" fill="${AM}" ${S4}/>${[0, 1, 2].map((k) => `<path id="bt${k}" d="M-80 ${-30 + k * 30} Q0 ${-50 + k * 30} 80 ${-30 + k * 30}" stroke="${VD}" stroke-width="10" fill="none"/>`).join('')}</g><path d="M-70 -20 L-40 -90 M70 -20 L40 -90" stroke="${TN}" stroke-width="8"/></g></g>
      ${pessoa('ob1', { pele: PELES[0], roupa: VD2, calca: AZ2, estilo: 'curto', cabelo: CAB[0], capacete: true, sapato: '#6b4a2a', itemD: `<g id="obNota" opacity="0"><g transform="scale(1.2)">${CEDULA_MAO}</g></g>` })}
      ${pessoa('ob2', { pele: PELES[1], roupa: '#fff', casaco: AZ, calca: TN, estilo: 'careca', cabelo: CAB[2], bigode: true, capacete: true, itemD: `<g id="ob2Nota"><g transform="scale(1.2)">${CEDULA_MAO}</g></g>`, itemE: PRANCHETA })}
      <g transform="translate(2150 0)"><rect x="0" y="420" width="1150" height="520" fill="#fff" ${S4}/><rect x="0" y="350" width="1150" height="90" fill="${VD}" ${S4}/>
        ${txt(575, 415, 64, AM, 'MERCADINHO')}
        ${[...Array(12)].map((_, k) => `<path d="M${k * 96} 440 h96 l-10 60 q-38 24 -76 0 Z" fill="${k % 2 ? AM : '#fff'}" ${S4}/>`).join('')}
        <rect x="40" y="540" width="1070" height="400" fill="${AMc}" ${S4}/>${prat(70, 640)}${prat(640, 640)}
        <g transform="translate(1040 600)"><rect x="-50" y="0" width="100" height="120" fill="#fff" ${S4}/><rect x="-50" y="0" width="100" height="28" fill="${VD}"/><text id="calDia" x="0" y="90" text-anchor="middle" font-family="Mont" font-weight="900" font-size="54" fill="${AZ}">14</text><circle id="calCirc" cx="0" cy="72" r="38" fill="none" stroke="${VD}" stroke-width="6" opacity="0"/></g>
        <g transform="translate(160 590)"><rect x="-40" y="-40" width="80" height="80" rx="8" fill="${AM}" ${S4}/><text x="0" y="12" text-anchor="middle" font-family="Mont" font-weight="900" font-size="26" fill="${AZ}">PÃO</text></g></g>
      ${pessoa('mc1', { pele: PELES[4], roupa: AZ2, calca: TN, estilo: 'careca', cabelo: CAB[1], bigode: true, avental: AMm, oculos: true })}
      <rect x="2530" y="770" width="560" height="170" fill="${AZ}" ${S4}/><rect x="2520" y="752" width="580" height="22" fill="${AZ2}" ${S4}/>
      ${pessoa('mc2', { pele: PELES[3], roupa: VD, calca: AZ2, saia: AMm, estilo: 'cacheado', cabelo: CAB[0], bolsa: AM })}
      <g id="caderno" opacity="0"><g transform="rotate(-4)"><rect x="-260" y="-170" width="520" height="340" rx="10" fill="#fff" ${S4}/><path d="M0 -170 V170" stroke="${AZm}" stroke-width="6"/>
        ${[...Array(7)].map((_, k) => `<path d="M-240 ${-100 + k * 38} H-20 M20 ${-100 + k * 38} H240" stroke="${AZc}" stroke-width="3"/>`).join('')}
        <text x="-130" y="-120" text-anchor="middle" font-family="Mont" font-weight="900" font-size="40" fill="${VD2}">FIADO</text>
        ${[['Rita', '32,50'], ['Zé', '18,00'], ['Dora', '41,20'], ['Tião', '9,90']].map(([n, v], k) => `<g id="fd${k}" opacity="0"><text x="-230" y="${-72 + k * 38}" font-family="Mont" font-weight="800" font-size="26" fill="${AZ}">${n}</text><text x="-40" y="${-72 + k * 38}" text-anchor="end" font-family="Mont" font-weight="800" font-size="26" fill="${AZ2}">${v}</text></g>`).join('')}
        ${[['Lúcia', '27,00'], ['Bia', '12,40']].map(([n, v], k) => `<text x="40" y="${-72 + k * 38}" font-family="Mont" font-weight="800" font-size="26" fill="${AZ}">${n}</text><text x="230" y="${-72 + k * 38}" text-anchor="end" font-family="Mont" font-weight="800" font-size="26" fill="${AZ2}">${v}</text>`).join('')}
        <g id="lapis"><path d="M0 0 L120 -90 L136 -72 L16 18 Z" fill="${AM}" ${S4}/><path d="M0 0 L16 18 L-8 22 Z" fill="${TN}"/></g></g></g>
      <g transform="translate(3700 0)"><path d="M-40 940 V380 L560 200 L1160 380 V940 Z" fill="${AZc}" ${S4}/><rect x="0" y="400" width="1120" height="540" fill="${AMc}" ${S4}/>
        ${[...Array(14)].map((_, k) => [...Array(4)].map((_, j) => `<rect x="${k * 80}" y="${780 + j * 40}" width="80" height="40" fill="${(k + j) % 2 ? '#fff' : AMc}" stroke="${AMm}" stroke-width="2"/>`).join('')).join('')}
        <g transform="translate(180 470)"><rect x="0" y="0" width="240" height="190" fill="#cfe6fb" ${S4}/><path d="M120 0 V190 M0 95 H240" stroke="${TN}" stroke-width="4"/><path id="cortina" d="M-20 -10 Q30 80 -10 200 H-30 V-10 Z M260 -10 Q210 80 250 200 H270 V-10 Z" fill="${VDm}" ${S4}/></g>
        <g transform="translate(860 940)"><rect x="-90" y="-400" width="180" height="400" rx="16" fill="#fff" ${S4}/><path d="M-90 -260 H90" stroke="${TN}" stroke-width="4"/><rect x="60" y="-370" width="10" height="70" rx="4" fill="${AZm}"/><rect x="60" y="-230" width="10" height="90" rx="4" fill="${AZm}"/>
          <circle cx="-40" cy="-330" r="14" fill="${AM}" ${S4}/><rect x="-20" y="-200" width="40" height="30" fill="${VD}" ${S4}/></g>
        <g transform="translate(1000 760)"><path d="M-40 0 Q-50 -70 -30 -110 H30 Q50 -70 40 0 Z" fill="#c98a5a" ${S4}/><ellipse cx="0" cy="-110" rx="34" ry="10" fill="#c98a5a" ${S4}/><path d="M40 -40 h18 v8" stroke="#bbb" stroke-width="6" fill="none"/></g>
        <g transform="translate(560 760)"><rect x="-260" y="0" width="520" height="24" fill="#8a6a44" ${S4}/>${[...Array(13)].map((_, k) => `<rect x="${-260 + k * 40}" y="-6" width="40" height="18" fill="${k % 2 ? VD : '#fff'}"/>`).join('')}
          <path d="M-230 24 V180 M230 24 V180" stroke="#8a6a44" stroke-width="16"/><g transform="translate(-180 -20)"><path d="M-30 0 Q0 -50 30 0 Z" fill="#fff" ${S4}/></g>
          <g id="envelope" transform="translate(110 -28)"><rect x="-80" y="-48" width="160" height="96" rx="6" fill="#f4e3b5" ${S4}/><path d="M-80 -48 L0 10 L80 -48" fill="none" ${S4}/>
            <g id="envNotas">${[0, 1, 2].map((k) => `<g transform="translate(${-10 + k * 8} ${-56 - k * 6}) rotate(${-8 + k * 7})">${cedula(['10', '20', '50'][k], [VDc, AMc, AZc][k], 130, 62)}</g>`).join('')}</g>
            <rect id="elastico" x="-14" y="-52" width="28" height="104" rx="6" fill="none" stroke="${AM2}" stroke-width="8" opacity="0"/></g></g>
        <g transform="translate(110 940)"><path d="M-40 0 V-140 H40 V0 M-40 -60 H60 V0" fill="none" stroke="#8a6a44" stroke-width="12"/><g id="gato" transform="translate(10 -78)"><ellipse rx="44" ry="24" fill="${AM2}" ${S4}/><circle cx="-38" cy="-14" r="20" fill="${AM2}" ${S4}/><path d="M-52 -28 l4 -16 l8 12 M-30 -30 l6 -14 l4 14" fill="${AM2}" ${S4}/><path d="M-44 -14 q4 3 8 0" stroke="${TN}" stroke-width="3" fill="none"/><g id="rabGato"><path d="M40 0 q40 -10 50 -40" stroke="${TN}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M40 0 q40 -10 50 -40" stroke="${AM2}" stroke-width="8" fill="none" stroke-linecap="round"/></g></g></g></g>
      ${pessoa('av', { pele: PELES[2], roupa: AMm, calca: TN, saia: VD, velho: true, estilo: 'coque', oculos: true, sapato: AZ2 })}`],
    [-1, `<g id="semana" opacity="0"><rect x="380" y="120" width="1160" height="150" rx="24" fill="#fff" ${S4}/>${['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM'].map((d, k) => `<g transform="translate(${470 + k * 163} 160)">
      <text x="0" y="0" text-anchor="middle" font-family="Mont" font-weight="900" font-size="26" fill="${AZ}">${d}</text><g id="sd${k}" opacity="0"><g transform="translate(0 52) scale(.7)">${cedula(['5', '10', '20', '2', '10', '50', '5'][k], [VDc, AMc, AZc][k % 3], 130, 66)}</g></g></g>`).join('')}</g>`],
  ], [[fi(26) - .15, 2400, 380, .5], [fi(26) + 2.6, 2400, 520, .62], [fi(27) - .25, 1000, 640, 1.08], [ff(27), 1040, 660, 1.14], [fi(28) - .05, 2700, 660, 1.04], [ff(28) - .2, 2760, 640, 1.12],
    [fi(29) - .05, 4250, 640, 1.02], [ff(29) - .3, 4320, 680, 1.2], [fi(30) + .35, 2400, 480, .5], [fi(31) + .1, 2400, 470, .48]]);
}
function animaPeriferia(t) {
  [0, 1, 2].forEach((k) => tr('pf' + (k + 1), `translate(${[600, 2400, 4200][k] + t * 10} ${[-120, -200, -60][k]}) scale(${[1.3, 1.1, 1][k]})`));
  const kx = 2900 + Math.sin(t * .9) * 120, ky = -260 + Math.cos(t * 1.3) * 50; tr('pipa', `translate(${kx} ${ky}) rotate(${Math.sin(t * 2) * 12})`);
  $('rabo').setAttribute('d', `M40 50 q${-20 + Math.sin(t * 5) * 14} 40 0 80 q${20 + Math.sin(t * 5 + 1) * 14} 40 0 80`);
  $('linhaPipa').setAttribute('d', `M${kx + 40} ${ky + 50} Q${kx - 200} ${ky + 500} 2200 820`);
  tr('betoneira', `translate(0 -130) rotate(${Math.sin(t * 1.5) * 4})`); [0, 1, 2].forEach((k) => tr('bt' + k, `translate(${((t * 60 + k * 30) % 60) - 30} 0)`));
  // obra: o pedreiro assenta tijolo; na "diária" o mestre paga em nota
  const paga = p(t, wt(27, 'diária') - .35, wt(27, 'diária') + .1), pega = p(t, wt(27, 'diária') + .1, wt(27, 'diária') + .4);
  pose('ob1', { x: 900, y: 940, s: .78, bE: [10, -20], bD: paga > 0 ? [lerp(-20, -80, eo(paga)), lerp(40, 30, eo(paga))] : [-30 + Math.sin(t * 7) * 18, 60 + Math.sin(t * 7) * 20], sob: resp(t, 1), pisca: pisca(t, 1), h: paga * 6, olhar: 6, boca: pega > .5 ? 'sorri' : 'neutra' });
  pose('ob2', { x: 1220, y: 940, s: .8, vira: -1, bE: [16, -60], bD: [lerp(-4, -80, eo(paga)), lerp(0, 30, eo(paga))], sob: resp(t, 2), pisca: pisca(t, 2), olhar: 6, boca: paga > 0 && pega < 1 ? 'fala' : 'neutra' });
  op('obNota', pega); op('ob2Nota', 1 - pega);
  // mercadinho
  const fala28 = t > fi(28) && t < ff(28);
  pose('mc1', { x: 2820, y: 940, s: .78, vira: -1, bE: [24, -70], bD: [-30 + Math.sin(t * 9) * 5 * (fala28 ? 1 : 0), 100], sob: resp(t, 3), pisca: pisca(t, 3), h: 8, olhar: -6 });
  pose('mc2', { x: 2460, y: 950, s: .78, bE: [4, 0], bD: [-60, 70], sob: resp(t, 4), pisca: pisca(t, 4), olhar: 6, boca: 'sorri' });
  const cd = p(t, wt(28, 'fiado') - .3, wt(28, 'fiado') + .1), cs = p(t, ff(28) + .2, ff(28) + .5);
  op('caderno', ss(cd) * (1 - cs)); tr('caderno', `translate(2700 ${430 + (1 - eo(cd)) * 60}) scale(${.9 * (cd ? back(cd) : 0)})`);
  const esc = p(t, wt(28, 'fiado'), ff(28) - .1);
  for (let k = 0; k < 4; k++) op('fd' + k, p(esc, k * .25, k * .25 + .15));
  tr('lapis', `translate(${-40 + Math.sin(t * 22) * 8} ${-72 + Math.min(3, Math.floor(esc * 4)) * 38 - 30})`);
  const mes = p(t, wt(28, 'acerta'), wt(28, 'acerta') + .4); $('calDia').textContent = mes > .5 ? '30' : '14'; op('calCirc', mes > .5 ? 1 : 0);
  // cozinha da avó
  const g = p(t, wt(29, 'dinheiro') - .2, wt(29, 'envelope') + .1), el = p(t, wt(29, 'elástico') - .1, wt(29, 'elástico') + .2);
  pose('av', { x: 4050, y: 940, s: .78, bE: [4, 0], bD: [lerp(-20, -64, eo(g)), lerp(30, 60, eo(g))], sob: resp(t, 5), pisca: pisca(t, 5), h: 10, olhar: 6, boca: el > .5 ? 'sorri' : 'neutra', t: 4 });
  tr('envNotas', `translate(0 ${eo(g) * 50}) scale(${1 - eo(g) * .3})`); op('envNotas', 1 - p(g, .8, 1) * .9);
  op('elastico', el); tr('elastico', `scale(${el ? lerp(1.4, 1, back(el)) : 1} 1)`);
  tr('rabGato', `rotate(${Math.sin(t * 2) * 10} 40 0)`); tr('gato', `translate(10 ${-78 + Math.sin(t * 1.6) * 2})`);
  tr('cortina', `translate(${Math.sin(t * 1.2) * 4} 0)`);
  // a semana paga em nota
  const sm = p(t, fi(30) + .2, fi(30) + .5), smS = p(t, ff(30) + .2, ff(30) + .5); op('semana', ss(sm) * (1 - smS)); tr('semana', `translate(0 ${(1 - eo(sm)) * -40})`);
  for (let k = 0; k < 7; k++) { const u = p(t, fi(30) + .5 + k * .32, fi(30) + .8 + k * .32); op('sd' + k, u); tr('sd' + k, `translate(0 ${(1 - eo(u)) * -40})`); }
}
ANIMA.periferia = animaPeriferia;
TIT.push([wt(26, '75') - .1, ff(26) + .1, '75%', 'de quem ganha até 2 salários mínimos usa nota']);
som(wt(27, 'diária') + .1, 'papel', .6); som(wt(28, 'fiado') - .2, 'papel', .5); som(wt(28, 'acerta') + .2, 'clique', .5); som(wt(29, 'envelope') - .1, 'papel', .5); som(wt(29, 'elástico'), 'clique', .7);
for (let k = 0; k < 7; k++) som(fi(30) + .5 + k * .32, 'pop', .35);

/* 14. RETRATO e PILHA: o país empilhou um em cima do outro */
{
  const icones = [...Array(26)].map((_, k) => { const x = 250 + rnd(k) * 500, y = 220 + rnd(k + 40) * 360;
    return k % 2 ? `<g transform="translate(${x} ${y}) scale(.36)">${cedula('', VDc)}</g>` : `<g transform="translate(${x} ${y}) scale(.5)"><rect x="-14" y="-24" width="28" height="48" rx="5" fill="${TN}"/><rect x="-10" y="-18" width="20" height="34" fill="#fff"/><path d="M0 -8 L7 0 L0 8 L-7 0 Z" fill="${VD}"/></g>`; }).join('');
  const camada = (k) => k % 2 === 0 ? `<g transform="translate(0 ${-k * 64})">${[0, 1, 2].map((j) => `<g transform="translate(${-8 + j * 8} ${-j * 6}) rotate(${(j - 1) * 3})">${cedula('', [VDc, AMc][(k / 2) % 2], 260, 120).replace(/height="120"/, 'height="52"')}</g>`).join('')}<rect x="-22" y="-34" width="44" height="44" fill="#fff" ${S4}/></g>`
    : `<g transform="translate(0 ${-k * 64 - 18})"><rect x="-90" y="-30" width="180" height="60" rx="12" fill="${TN}" ${S4}/><rect x="-80" y="-22" width="160" height="44" rx="6" fill="#fff"/><path d="M0 -14 L14 0 L0 14 L-14 0 Z" fill="${VD}"/></g>`;
  cena('pilha', fi(31) - .15, fi(34) + .1, [
    [0, `<rect x="-2000" y="-1000" width="7000" height="3000" fill="${VDc}"/>${[...Array(40)].map((_, k) => `<path d="M${-1000 + k * 120} -1000 V2000" stroke="#fff" stroke-width="30" opacity=".35"/>`).join('')}`],
    [.6, `<rect x="-2000" y="860" width="7000" height="600" fill="#a0784e" ${S4}/><rect x="-2000" y="860" width="7000" height="24" fill="#b88d5e"/>`],
    [1, `<g transform="translate(160 0)"><rect x="160" y="140" width="680" height="520" rx="10" fill="#c9a050" ${S4}/><rect x="190" y="170" width="620" height="460" fill="${AZc}" ${S4}/>
        <g transform="translate(500 400) scale(.5) translate(${-MAPA.ptBR[0]} ${-MAPA.ptBR[1] + 40})"><path d="${MAPA.brasil}" fill="${VD}" stroke="#fff" stroke-width="8"/></g>${icones}
        <path d="M500 140 L420 60 M500 140 L580 60" stroke="${TN}" stroke-width="4"/><circle cx="500" cy="56" r="10" fill="${AM2}" ${S4}/></g>
      <g transform="translate(1600 860)"><g id="pilhaT">${[0, 1, 2, 3, 4, 5, 6].map((k) => `<g id="pc${k}" opacity="0">${camada(k)}</g>`).join('')}</g></g>
      <g id="troca" opacity="0"><g transform="translate(-170 0)">${cedula('20', VDc, 190, 96)}</g><g transform="translate(170 0)"><rect x="-55" y="-90" width="110" height="180" rx="16" fill="${TN}" ${S4}/><rect x="-44" y="-76" width="88" height="150" rx="6" fill="#fff"/><path d="M0 -26 L26 0 L0 26 L-26 0 Z" fill="${VD}"/></g>
        <path d="M-50 -30 H50 l-16 -14 M50 30 H-50 l16 14" stroke="${AZ}" stroke-width="10" fill="none" stroke-linecap="round"/><g id="xTroca" opacity="0"><path d="M-70 -70 L70 70 M70 -70 L-70 70" stroke="${AZ}" stroke-width="26" stroke-linecap="round"/><path d="M-70 -70 L70 70 M70 -70 L-70 70" stroke="${AM}" stroke-width="14" stroke-linecap="round"/></g></g>`],
  ], [[fi(31) - .15, 660, 400, 1.35], [ff(31) - .2, 700, 420, 1.15], [fi(32) + .2, 1500, 470, 1.6], [fi(33), 1600, 560, 1.0], [fi(34) + .1, 1600, 520, 1.04]]);
}
function animaPilha(t) {
  const tc = p(t, fi(32) + .1, fi(32) + .45), x = p(t, wt(32, 'PIX') - .1, wt(32, 'PIX') + .2), tS = p(t, fi(33) - .2, fi(33) + .1);
  op('troca', ss(tc) * (1 - tS)); tr('troca', `translate(1600 ${420 + (1 - eo(tc)) * 40}) scale(${tc ? back(tc) * .9 : 0})`);
  op('xTroca', x); tr('xTroca', `scale(${x ? back(x) : 0})`);
  for (let k = 0; k < 7; k++) { const u = p(t, fi(33) + k * .3, fi(33) + k * .3 + .32); op('pc' + k, u > 0 ? 1 : 0); tr('pc' + k, `translate(0 ${-(1 - eo(u)) * 600}) rotate(${(1 - eo(u)) * (k % 2 ? 8 : -8)})`); }
  tr('pilhaT', `rotate(${Math.sin(t * 2.2) * 1.2 * p(t, fi(33) + 2, fi(33) + 2.4)})`);
}
ANIMA.pilha = animaPilha;
som(wt(32, 'PIX'), 'carimbo', .5); for (let k = 0; k < 4; k++) som(fi(33) + k * .5 + .3, 'pop', .3);
