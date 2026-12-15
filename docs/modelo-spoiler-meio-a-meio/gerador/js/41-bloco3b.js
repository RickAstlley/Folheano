/* ===== BLOCO 3b: cartão sem internet, e-krona, a Suécia olha para trás, PIX offline, o que você tem na mão (132–162) ===== */
const torre = (id) => `<g><path d="M-60 0 L0 -420 L60 0 Z" fill="none" stroke="${AZ2}" stroke-width="10"/>${[...Array(6)].map((_, k) => `<path d="M${-52 + k * 8} ${-60 - k * 60} L${52 - k * 8} ${-60 - k * 60}" stroke="${AZ2}" stroke-width="6"/>`).join('')}<circle cy="-430" r="14" fill="${AM}" ${S4}/>
  <g id="${id}" fill="none" stroke="${AZ2}" stroke-width="8" stroke-linecap="round">${[1, 2, 3].map((k) => `<path d="M${-30 * k} ${-460 - 4 * k} A${40 * k} ${40 * k} 0 0 1 ${30 * k} ${-460 - 4 * k}"/>`).join('')}</g></g>`;
const bomba = `<g><rect x="-60" y="-260" width="120" height="260" rx="10" fill="${VD}" ${S4}/><rect x="-44" y="-230" width="88" height="60" rx="6" fill="#fff" ${S4}/><path d="M60 -180 Q100 -180 100 -120 V-40" fill="none" stroke="${TN}" stroke-width="8"/><rect x="88" y="-60" width="26" height="50" rx="6" fill="${AM}" ${S4}/></g>`;
const iconePao = `<g><path d="M-40 10 Q-44 -30 0 -32 Q44 -30 40 10 Z" fill="#d9a35a" ${S4}/><path d="M-16 -24 L-8 0 M4 -26 L12 0" stroke="${AM2}" stroke-width="4"/></g>`;
const iconeBomba = `<g transform="scale(.32)">${bomba}</g>`;
const recibo = (s = 1) => `<g transform="scale(${s})"><path d="M-26 -36 H26 V32 L18 26 L10 32 L2 26 L-6 32 L-14 26 L-26 32 Z" fill="#fff" ${S4}/><path d="M-16 -20 H16 M-16 -8 H10 M-16 4 H16" stroke="#c6ccd8" stroke-width="4"/></g>`;
const ekrona = (s = 1) => `<g transform="scale(${s})"><circle r="80" fill="${AZ2}" ${S4}/><circle r="64" fill="none" stroke="${AMc}" stroke-width="4" stroke-dasharray="10 8"/>${[0, 1, 2, 3, 4, 5].map((k) => `<path d="M${Math.cos(k) * 66} ${Math.sin(k) * 66} L${Math.cos(k) * 92} ${Math.sin(k) * 92}" stroke="${AMc}" stroke-width="4"/><circle cx="${Math.cos(k) * 96}" cy="${Math.sin(k) * 96}" r="6" fill="${AMc}"/>`).join('')}
  ${txt(0, 14, 44, '#fff', 'e-kr', 'stroke-width="0"')}</g>`;
const balcao = (x, y, w, cor = AZ2) => `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="-220" width="${w}" height="220" fill="${cor}" ${S4}/><rect x="${-w / 2 - 20}" y="-240" width="${w + 40}" height="30" rx="6" fill="#fff" ${S4}/></g>`;

/* 43. CARTÃO SEM INTERNET: a rede cai e o cartão passa; a maquininha guarda e manda depois (132–135) */
{
  cena('offline', fi(132) - .15, fi(136) + .1, [
    [0, `${ceu('#d4e3f5')}${nuvem('of1n', 300, 100, 1)}${nuvem('of2n', 2000, 70, 1.1)}`],
    [.5, `<path d="M-1500 760 Q600 560 2200 700 T5000 680 V1600 H-1500 Z" fill="#e6eef7" ${S4}/><g transform="translate(1300 700)">${torre('ofOnda')}</g><g id="ofSem" opacity="0" transform="translate(1300 160)">${semInternet(1.3)}</g>`],
    [1, `${chao(920, '#cfd5df')}<rect x="-3000" y="920" width="12000" height="40" fill="#b9bfcc"/>
      <g transform="translate(220 920)">${bomba}</g><g transform="translate(420 920)">${bomba}</g><rect x="100" y="520" width="460" height="30" fill="${AM}" ${S4}/><path d="M140 550 V920 M520 550 V920" stroke="#c6ccd8" stroke-width="14"/>
      <g transform="translate(1050 920)"><rect x="-330" y="-540" width="660" height="540" fill="#fff" ${S4}/><rect x="-350" y="-600" width="700" height="70" fill="${VD}" ${S4}/>${txt(0, -552, 40, '#fff', 'MACK', 'stroke-width="0"')}
        <g transform="translate(-280 -440)">${[0, 1].map((k) => `<g transform="translate(0 ${k * 80})"><rect width="240" height="8" fill="#8a6a44"/>${produtos(240, k * 9 + 3)}</g>`).join('')}</g><g transform="translate(200 -400)">${cruzVerde(1)}</g></g>
      ${pessoa('of0', { pele: PELES[4], roupa: AM, calca: TN, estilo: 'longo', cabelo: CAB[0], avental: VD2, cracha: AZ2 })}
      ${balcao(1050, 920, 420)}<g transform="translate(1140 610)">${maquininha('ofq')}</g>
      <g id="ofFila" opacity="0"><rect x="-90" y="-60" width="180" height="120" rx="12" fill="#fff" ${S4}/>${[0, 1, 2].map((k) => `<g id="ofR${k}" opacity="0" transform="translate(${-50 + k * 50} 0)">${recibo(.8)}</g>`).join('')}</g>
      ${pessoa('of1', { pele: PELES[2], roupa: '#fff', casaco: VD2, calca: TN, estilo: 'curto', cabelo: '#e0b860', barba: true, itemD: CARTAO_MAO })}
      <g transform="translate(2300 920)"><rect x="-260" y="-460" width="520" height="460" fill="#eef2f8" ${S4}/>${[...Array(4)].map((_, k) => `<rect x="${-220 + k * 130}" y="-420" width="50" height="420" fill="#fff" ${S4}/>`).join('')}<rect x="-280" y="-520" width="560" height="70" fill="${AZ2}" ${S4}/>${txt(0, -472, 40, '#fff', 'BANK', 'stroke-width="0"')}</g>
      ${[0, 1, 2].map((k) => `<g id="ofV${k}" opacity="0">${recibo(.8)}</g>`).join('')}`],
    [-1, `${[iconePao, cruzVerde(.7), iconeBomba].map((ic, k) => `<g id="ofI${k}" opacity="0"><circle r="64" fill="#fff" ${S4}/>${k === 2 ? `<g transform="translate(-8 40)">${ic}</g>` : ic}</g>`).join('')}`],
  ], [[fi(132) - .15, 900, 520, .85], [fi(133), 1200, 440, 1.0], [wt(134, 'rede'), 1250, 420, 1.1], [wt(134, 'cartão') - .3, 1000, 600, 1.2], [ff(134), 950, 600, 1.15], [wt(135, 'manda'), 1300, 560, .95], [ff(135), 2000, 560, .95], [fi(136) + .1, 2050, 560, .95]]);
}
function animaOffline(t) {
  tr('of1n', `translate(${300 + t * 10} 100)`); tr('of2n', `translate(${2000 + t * 12} 70) scale(1.1)`);
  const cai = wt(134, 'cair'), volta = wt(135, 'conexão');
  op('ofOnda', t < cai ? (Math.sin(t * 6) > -.4 ? 1 : .4) : t > volta ? 1 : 0); pop('ofSem', t, cai, 1300, 160, 1, volta - .2);
  const c = chega(t, fi(133) - .3, wt(134, 'continua') - .6, 300, 800, 1), tap = p(t, wt(134, 'continua') - .5, wt(134, 'continua')) * (1 - p(t, wt(134, 'passando') + .3, wt(134, 'passando') + .7));
  pose('of1', { s: .9, y: 920, ...c, vira: 1, bD: [lerp(-14, -74, tap), lerp(40, 84, tap)], bE: [-6, -20], sob: c.sob ?? resp(t, 1), pisca: pisca(t, 1), olhar: 6, boca: t > wt(134, 'passando') ? 'sorri' : t > cai ? 'o' : 'neutra' });
  pose('of0', { x: 1220, y: 900, s: .86, vira: -1, bE: [-10, -40], bD: [8, 60], sob: resp(t, 2), pisca: pisca(t, 2), olhar: 6, boca: t > wt(134, 'passando') ? 'sorri' : 'neutra' });
  const ok = t > wt(134, 'passando') - .1 && t < volta + 1; op('ofq_ok', ok ? 1 : 0); op('ofq_w', tap > .8 && tap < 1 ? 1 : 0);
  $('ofq_t').textContent = ok ? 'APROVADO' : t > cai ? 'SEM REDE' : 'APROXIME';
  [wt(134, 'comida'), wt(134, 'remédio'), wt(134, 'combustível')].forEach((w0, k) => pop('ofI' + k, t, w0 - .1, 640 + k * 320, 330, 1, ff(134) + .2));
  // a maquininha anota (recibos na fila) e manda pro banco quando a conexão volta
  pop('ofFila', t, wt(135, 'anota') - .2, 1140, 430, 1, volta + 1.2);
  [0, 1, 2].forEach((k) => { op('ofR' + k, t > wt(135, 'anota') + k * .25 && t < volta + k * .15 ? 1 : 0);
    const u = p(t, volta + k * .15, volta + .9 + k * .15); op('ofV' + k, u > 0 && u < 1 ? 1 : 0);
    tr('ofV' + k, `translate(${lerp(1090 + k * 50, 2300, eio(u))} ${lerp(430, 520, u) - Math.sin(u * Math.PI) * 220}) rotate(${u * 200})`); });
}
ANIMA.offline = animaOffline;
TIT.push([wt(133, 'cartão') - .1, ff(133) + .1, 'cartão sem internet']);
TIT.push([wt(134, 'Desde') - .1, wt(134, 'se') - .1, 'jul. 2026', 'na Suécia']);
som(wt(134, 'cair'), 'erro', .3); som(wt(134, 'passando') - .1, 'bip', .3); [wt(134, 'comida'), wt(134, 'combustível')].forEach((w0) => som(w0 - .1, 'pop', .25));
som(wt(135, 'anota'), 'papel', .2); som(wt(135, 'conexão') + .2, 'whoosh', .3);

/* 44. E-KRONA: a coroa digital do Riksbank, testada em 2023, guardada na gaveta (136–140) */
{
  cena('ekrona', fi(136) - .15, fi(141) + .1, [
    [0, `<rect x="-3000" y="-2000" width="12000" height="5000" fill="#e9eef6"/>`],
    [1, `<rect x="-3000" y="-400" width="12000" height="1300" fill="#eef2f8"/>${[...Array(40)].map((_, k) => `<path d="M${-1500 + k * 120} -400 V880" stroke="#e1e7f0" stroke-width="40"/>`).join('')}${chao(880, '#8a6a44')}
      <g transform="translate(560 0)"><rect x="-300" y="180" width="600" height="360" fill="${AZc}" stroke="#fff" stroke-width="20"/>${[...Array(7)].map((_, i) => `<rect x="${-280 + i * 82}" y="${360 - rnd(i + 1500) * 140}" width="70" height="${180 + rnd(i + 1500) * 140}" fill="${['#fff', AMc, '#dfe6f0'][i % 3]}" ${S4}/>`).join('')}<path d="M-300 520 H300" stroke="${AZ2}" stroke-width="30"/><path d="M0 180 V540" stroke="#fff" stroke-width="14"/></g>
      <rect x="1100" y="330" width="360" height="90" rx="10" fill="${AZ2}" ${S4}/>${txt(1280, 390, 44, '#fff', 'RIKSBANK', 'stroke-width="0"')}<g transform="translate(1480 230) scale(.6)">${bandeiraSE('ekSE')}</g>
      <g transform="translate(1700 460)"><rect x="-120" y="-150" width="240" height="300" fill="#fff" ${S4}/>${txt(0, -90, 34, AZ, 'PILOTO', 'stroke-width="0"')}${txt(0, 0, 60, AZ2, '2023', 'stroke-width="0"')}<path d="M-80 60 H80 M-80 96 H40" stroke="#d7dbe3" stroke-width="12" stroke-linecap="round"/></g>
      ${pessoa('ek0', { pele: PELES[2], roupa: '#fff', casaco: AZ, calca: TN, estilo: 'grisalho', oculos: true, gola: true, cracha: AM })}
      ${pessoa('ek1', { pele: PELES[4], roupa: VDc, casaco: AZ2, calca: TN, estilo: 'longo', cabelo: '#e0b860', itemD: CEL(AZ) })}
      <g transform="translate(1100 880)"><rect x="-320" y="-250" width="640" height="30" rx="6" fill="#a77a4a" ${S4}/><rect x="-300" y="-220" width="600" height="220" fill="#8a6440" ${S4}/>
        <rect id="ekFundo" x="-140" y="-200" width="280" height="24" fill="#3a2a1a" opacity="0"/><g id="ekGav"><rect x="-140" y="-200" width="280" height="90" rx="6" fill="#a77a4a" ${S4}/><circle cy="-155" r="10" fill="${AM}" ${S4}/></g>
        <rect x="-280" y="-200" width="110" height="180" rx="6" fill="none" ${S4}/><rect x="170" y="-200" width="110" height="180" rx="6" fill="none" ${S4}/><g transform="translate(220 -290)"><rect x="-60" y="-40" width="120" height="80" rx="6" fill="${TN}" ${S4}/><rect x="-50" y="-30" width="100" height="56" fill="${AZc}"/></g></g>
      <g id="ekMoeda" opacity="0">${ekrona(1)}</g>`],
  ], [[fi(136) - .15, 960, 520, 1.0], [wt(136, 'e-krona'), 1100, 480, 1.2], [fi(137) + .3, 1100, 500, 1.15], [fi(138), 1400, 480, 1.05], [ff(138), 1600, 480, 1.15], [fi(139) + .3, 1150, 560, 1.0], [fi(140), 1100, 660, 1.3], [fi(141) + .1, 1100, 680, 1.35]]);
}
function animaEkrona(t) {
  const m = p(t, wt(136, 'e-krona') - .2, wt(136, 'e-krona') + .3), gv = wt(140, 'gaveta') - .2;
  const piloto = p(t, fi(138) + .2, fi(138) + .8) * (1 - p(t, ff(138), ff(138) + .5)), desce = p(t, gv - .7, gv);
  let x = lerp(940, 1560, eio(piloto)), y = lerp(300, 500, eio(piloto)) + Math.sin(t * 2.2) * 10;
  x = lerp(x, 1100, eio(desce)); y = lerp(y, 700, eio(desce));
  op('ekMoeda', m > 0 && t < gv + .1 ? ss(cl(m * 2)) : 0); tr('ekMoeda', `translate(${x} ${y}) rotate(${t * 20}) scale(${(m ? back(m) : 0) * lerp(1, .5, eio(desce))})`);
  pose('ek0', { x: 1040, y: 880, s: .9, vira: 1, bE: [-10, -40], bD: t > fi(139) && t < ff(139) ? [-20, 60] : [lerp(8, -60, m * (1 - p(t, fi(138), fi(138) + .3))), 60], sob: resp(t, 1), pisca: pisca(t, 1), olhar: 6,
    h: t > wt(139, 'nenhuma') - .2 && t < ff(139) ? Math.sin(t * 12) * 8 : 0, boca: t > fi(139) ? 'reta' : 'sorri' });
  const c = chega(t, fi(138) - .2, fi(138) + .6, 2300, 1820, 2);
  pose('ek1', { s: .9, y: 880, ...c, vira: -1, bD: [-36, 128], bE: [-6, -20], sob: c.sob ?? resp(t, 2), pisca: pisca(t, 2), olhar: 6, h: 6, boca: 'neutra', op: t > fi(138) - .2 && t < ff(139) + .3 ? 1 : 0 });
  const ab = eio(p(t, gv - .8, gv - .4)) * (1 - eio(p(t, gv + .2, gv + .6))); tr('ekGav', `translate(0 ${ab * 34})`); op('ekFundo', ab > .05 ? 1 : 0);
}
ANIMA.ekrona = animaEkrona;
TIT.push([wt(136, 'e-krona') - .1, ff(137) + .1, 'e-krona', 'coroa digital do banco central']);
TIT.push([wt(139, 'nenhuma') - .1, ff(139) + .1, 'nenhuma decisão', 'de lançar, até agora']);
TIT.push([wt(140, 'gaveta') - .2, ff(140) + .3, 'na gaveta']);
som(wt(136, 'e-krona') - .1, 'ding', .3); som(wt(140, 'gaveta') - .6, 'clique', .3); som(wt(140, 'gaveta') + .3, 'clique', .3);

/* 45. A SUÉCIA OLHA PARA TRÁS: lei, folheto, cartão sem internet; os 5% seguem; gente e risco no caminho (141–144) */
{
  cena('olhar', fi(141) - .15, fi(145) + .1, [
    [0, `${ceu('#d4e3f5')}${nuvem('ol1n', 200, 120, 1)}${nuvem('ol2n', 1500, 80, 1.1)}${nuvem('ol3n', 3000, 140, 1.2)}`],
    [.5, `${[...Array(16)].map((_, i) => predio(-900 + i * 360, 740, 310, 200 + rnd(i + 1600) * 220, ['#fff', AZc, AMc, VDc][i % 4], AZm, i + 1600, .3)).join('')}`],
    [1, `<rect x="-3000" y="860" width="12000" height="800" fill="${VDm}"/><path d="M-3000 900 H9000" stroke="${TN}" stroke-width="5"/><rect x="-3000" y="900" width="12000" height="120" fill="${AZ2}"/>
      ${[...Array(60)].map((_, k) => `<path d="M${-1500 + k * 100} 960 h50 v-20 h30" stroke="${AZc}" stroke-width="4" fill="none" opacity=".6"/><circle cx="${-1420 + k * 100}" cy="940" r="5" fill="${AMc}" opacity=".7"/>`).join('')}
      <path d="M-200 900 Q200 870 600 905 Q700 912 760 890" fill="none" stroke="${TN}" stroke-width="10"/><g transform="translate(760 890)"><path d="M0 0 l18 -14 M0 0 l22 4 M0 0 l12 18" stroke="${AM2}" stroke-width="5"/></g>
      ${pessoa('ol0', { pele: PELES[2], roupa: AMm, calca: TN, saia: VD, velho: true, estilo: 'coque', oculos: true, itemD: COROA_MAO })}
      ${pessoa('ol1', { pele: PELES[2], roupa: AM, casaco: AZ2, calca: TN, estilo: 'longo', cabelo: '#e0b860', cachecol: VD, sapato: '#fff' })}
      <g id="olPensa" opacity="0"><g transform="translate(-40 0)">${alerta(.9)}</g></g>`],
    [-1, `<g id="olHud" opacity="0">${[`<g transform="scale(.5)"><rect x="-150" y="-200" width="300" height="400" rx="8" fill="#fff" ${S4}/><rect x="-150" y="-200" width="300" height="70" rx="8" fill="${AZ2}"/>${txt(0, -150, 44, '#fff', 'LAG', 'stroke-width="0"')}</g>`, `<g transform="scale(1.1)">${folhetoCapa()}</g>`, `<g><g transform="scale(1.4)">${cartao(AZ2)}</g><g transform="translate(60 -50)">${semInternet(.9)}</g></g>`].map((ic, k) => `<g id="olI${k}" opacity="0" transform="translate(${-360 + k * 360} 0)"><circle r="130" fill="#fff" ${S4}/>${ic}</g>`).join('')}</g>`],
  ], [[fi(141) - .15, 960, 560, .9], [ff(143), 1200, 560, .95], [wt(144, 'correu'), 1700, 560, 1.0], [wt(144, 'olhou'), 1900, 560, 1.05], [wt(144, 'gente'), 1000, 600, .85], [wt(144, 'risco') + .2, 800, 640, 1.05], [fi(145) + .1, 800, 640, 1.08]]);
}
function animaOlhar(t) {
  [['ol1n', 200, 120, 1], ['ol2n', 1500, 80, 1.1], ['ol3n', 3000, 140, 1.2]].forEach(([id, x, y, s], k) => tr(id, `translate(${x + t * (9 + k * 3)} ${y}) scale(${s})`));
  const h = p(t, fi(141) - .1, fi(141) + .2), hS = p(t, ff(143) - .1, ff(143) + .2); op('olHud', ss(h) * (1 - hS)); tr('olHud', `translate(960 560) scale(${1 - hS * .2})`);
  [wt(141, 'Lei'), wt(141, 'folheto'), wt(141, 'cartão')].forEach((w0, k) => { const u = p(t, w0 - .1, w0 + .25), pq = p(t, wt(142, 'pouco') - .3, wt(142, 'pouco'));
    op('olI' + k, ss(cl(u * 2))); tr('olI' + k, `translate(${-360 + k * 360} 0) scale(${(u ? back(u) : 0) * (1 - pq * .4)})`); });
  // a corredora no trilho digital: corre, para, olha para trás
  const run = p(t, ff(143) - .3, wt(144, 'olhou') - .2), a = andar(t, 2.2, 1), olha = p(t, wt(144, 'olhou') - .2, wt(144, 'olhou') + .2);
  pose('ol1', { x: lerp(400, 2000, eio(run)), y: 900, s: .9, vira: olha > .5 ? -1 : 1, ...(run > 0 && run < 1 ? { pE: a.pE * 1.6, pD: a.pD * 1.6, sob: a.sob * 1.5, bE: [a.bE[0] * 2, -70], bD: [a.bD[0] * 2, 70] } : { sob: resp(t, 1) }), pisca: pisca(t, 1), olhar: 6, boca: t > wt(144, 'percebeu') ? 'triste' : 'neutra', h: olha * -6, op: t > ff(143) - .4 ? 1 : 0 });
  pose('ol0', { x: 500, y: 900, s: .86, vira: 1, bD: [lerp(-14, -60, p(t, wt(144, 'gente') - .2, wt(144, 'gente') + .2)), 40], bE: [-6, -20], sob: resp(t, 2), pisca: pisca(t, 2), olhar: 6, boca: 'neutra', op: t > wt(144, 'olhou') ? 1 : 0 });
  pop('olPensa', t, wt(144, 'risco') - .2, 820, 760, 1);
}
ANIMA.olhar = animaOlhar;
TIT.push([wt(142, 'mexeu') - .1, ff(142) + .1, 'mexeu pouco']);
TIT.push([wt(143, '5') - .1, ff(143) + .1, 'os 5% seguem']);
[wt(141, 'Lei'), wt(141, 'cartão')].forEach((w0) => som(w0 - .05, 'pop', .25)); som(wt(144, 'correu'), 'whoosh', .3); som(wt(144, 'risco') - .2, 'pop', .25);

/* 46. PIX OFFLINE: o Banco Central fala nisso, celular e maquininha sem sinal; sem data (145–149) */
{
  cena('pixoff', fi(145) - .15, fi(150) + .1, [
    [0, `${ceu('#cfe3f7')}${nuvem('px1n', 300, 100, 1)}${nuvem('px2n', 2200, 70, 1.1)}`],
    [.5, `<path d="M-1500 760 Q600 600 2200 700 T5000 680 V1600 H-1500 Z" fill="${VDm}" ${S4}/>${palmeira(200, 760, .9)}${palmeira(2600, 760, 1)}
      <g transform="translate(700 760)"><rect x="-300" y="-360" width="600" height="360" fill="#2b4a7a" ${S4}/>${[...Array(8)].map((_, r) => `<path d="M-300 ${-340 + r * 44} H300" stroke="#9fb8de" stroke-width="5"/>`).join('')}<rect x="-320" y="-380" width="640" height="30" fill="#fff" ${S4}/>${txt(0, -400, 34, AZ, 'BANCO CENTRAL', 'stroke-width="0"')}</g>
      <g transform="translate(1900 760)">${torre('pxOnda')}</g><g id="pxSem" opacity="0" transform="translate(1900 220)">${semInternet(1.3)}</g>`],
    [1, `${chao(920, '#d8d2c4')}<rect x="-3000" y="920" width="12000" height="40" fill="#c4bba8"/>
      ${pessoa('px0', { pele: PELES[1], roupa: VD, calca: TN, estilo: 'cacheado', cabelo: CAB[1], avental: AM, cracha: AZ2 })}
      ${balcao(1300, 920, 460, VD2)}<g transform="translate(1420 610)">${maquininha('pxq')}</g>
      ${pessoa('px1', { pele: PELES[3], roupa: AMm, calca: AZ2, estilo: 'bone', bone: VD, itemD: CEL_PIX })}
      <g id="pxOndas" opacity="0" fill="none" stroke="${AM2}" stroke-width="7" stroke-linecap="round">${[0, 1, 2].map((k) => `<path d="M${-60 + k * 60} -30 Q${-30 + k * 60} 0 ${-60 + k * 60} 30"/>`).join('')}</g>
      <g id="pxCal" opacity="0"><rect x="-150" y="-160" width="300" height="300" rx="14" fill="#fff" ${S4}/><rect x="-150" y="-160" width="300" height="80" rx="14" fill="${VD}"/>${txt(0, -106, 38, '#fff', 'nov. 2026', 'stroke-width="0"')}
        ${[...Array(15)].map((_, k) => `<rect x="${-120 + (k % 5) * 50}" y="${-56 + Math.floor(k / 5) * 60}" width="36" height="40" rx="5" fill="#eef2f8"/>`).join('')}<g id="pxSelo" opacity="0"><g transform="rotate(-10)"><rect x="-170" y="-50" width="340" height="100" rx="12" fill="#fff" stroke="${AZ}" stroke-width="10"/>${txt(0, 20, 54, AZ, 'SEM DATA', 'stroke-width="0"')}</g></g></g>`],
  ], [[fi(145) - .15, 1300, 520, .9], [fi(146), 900, 480, .95], [ff(146), 1000, 500, 1.0], [wt(147, 'sinal'), 1500, 480, .95], [wt(147, 'celular'), 1250, 600, 1.25], [ff(147), 1250, 600, 1.3], [fi(148) + .2, 1250, 520, 1.0], [wt(148, 'sem'), 1250, 480, 1.2], [fi(150) + .1, 1250, 470, 1.25]]);
}
function animaPixoff(t) {
  tr('px1n', `translate(${300 + t * 10} 100)`); tr('px2n', `translate(${2200 + t * 12} 70) scale(1.1)`);
  op('pxOnda', t < wt(145, 'cair') ? 1 : t < wt(147, 'sinal') - .3 ? (Math.sin(t * 9) > 0 ? 1 : .2) : 0); pop('pxSem', t, wt(147, 'sinal') - .3, 1900, 220, 1);
  const c = chega(t, fi(145) - .3, fi(146) - .2, 500, 1120, 1), ergue = p(t, wt(147, 'celular') - .4, wt(147, 'celular'));
  pose('px1', { s: .9, y: 920, ...c, vira: 1, bD: [lerp(-36, -70, ergue), lerp(128, 100, ergue)], bE: [-6, -20], sob: c.sob ?? resp(t, 1), pisca: pisca(t, 1), olhar: 6, h: 6, boca: t > fi(148) + .5 ? 'reta' : t > fi(145) ? 'o' : 'neutra' });
  pose('px0', { x: 1500, y: 900, s: .86, vira: -1, bE: [-10, -40], bD: [8, 60], sob: resp(t, 2), pisca: pisca(t, 2), olhar: 6, boca: 'neutra' });
  const on = p(t, wt(147, 'comunicando') - .2, wt(147, 'comunicando') + .2) * (1 - p(t, ff(147) + .2, ff(147) + .5)); op('pxOndas', on); tr('pxOndas', `translate(1300 ${560 + Math.sin(t * 8) * 3}) scale(${.9 + .1 * Math.sin(t * 10)})`);
  op('pxq_w', on > .5 ? 1 : 0); $('pxq_t').textContent = 'SEM REDE';
  pop('pxCal', t, wt(148, 'novembro') - .2, 1250, 450, 1, ff(149) + .4);
  const s = p(t, wt(148, 'sem') - .1, wt(148, 'sem') + .15); op('pxSelo', s > 0 ? 1 : 0); tr('pxSelo', `translate(0 20) scale(${lerp(2, 1, eo(s)) * (1 + .12 * Math.sin(p(t, fi(149), fi(149) + .5) * Math.PI))})`);
}
ANIMA.pixoff = animaPixoff;
TIT.push([wt(146, 'PIX') - .1, ff(147) + .1, 'PIX offline', 'pagar sem sinal, celular direto na maquininha']);
TIT.push([fi(149) - .05, ff(149) + .3, 'nenhuma']);
som(wt(147, 'sinal') - .3, 'erro', .25); som(wt(148, 'novembro') - .2, 'pop', .3); som(wt(148, 'sem') - .05, 'carimbo', .5);

/* 47. O QUE VOCÊ TEM NA MÃO: cartão se a maquininha funcionar, nota se tiver; depende da loja (150–153) */
{
  cena('namao', fi(150) - .15, fi(154) + .1, [
    [0, `<rect x="-3000" y="-2000" width="12000" height="5000" fill="#f1ede3"/>`],
    [1, `<rect x="-3000" y="-400" width="12000" height="1300" fill="#f4f0e6"/>${[0, 1, 2].map((k) => `<g transform="translate(${-200 + k * 900} 200)"><rect width="700" height="10" fill="#8a6a44"/>${produtos(700, k * 11)}<rect y="120" width="700" height="10" fill="#8a6a44"/><g transform="translate(0 120)">${produtos(700, k * 11 + 4)}</g></g>`).join('')}
      ${chao(900, '#cfc6b4')}${pessoa('nm0', { pele: PELES[4], roupa: AM, calca: TN, estilo: 'coque', cabelo: CAB[0], avental: VD, cracha: AZ2 })}${balcao(1150, 900, 600, VD2)}<g transform="translate(1320 590)">${maquininha('nmq')}</g>
      <rect x="850" y="660" width="300" height="20" fill="${TN}" opacity=".4"/>
      ${pessoa('nm1', { pele: PELES[0], roupa: AZm, calca: TN, estilo: 'curto', cabelo: CAB[2], barba: true, itemD: CEL(AZ) })}
      <g id="nmErr" opacity="0"><rect x="-130" y="-46" width="260" height="92" rx="46" fill="#fff" ${S4}/>${txt(0, 16, 44, AZ, 'PIX ✕', 'stroke-width="0"')}</g>
      <g id="nmPergunta" opacity="0"><rect x="-160" y="-60" width="320" height="120" rx="12" fill="${AM}" ${S4}/>${txt(0, 20, 56, AZ, '?', 'stroke-width="0"')}</g>`],
    [-1, `<g id="nmC" opacity="0"><circle r="120" fill="#fff" ${S4}/><g transform="scale(1.5)">${cartao(AZ2)}</g></g><g id="nmN" opacity="0"><circle r="120" fill="#fff" ${S4}/><g transform="scale(1.3)">${cedula('20', VDc)}</g></g>`],
  ], [[fi(150) - .15, 1000, 560, 1.1], [wt(150, 'PIX'), 1050, 560, 1.2], [ff(150), 1000, 540, 1.05], [fi(152), 1000, 540, 1.0], [fi(153) + .2, 1150, 520, 1.1], [fi(154) + .1, 1150, 520, 1.12]]);
}
function animaNamao(t) {
  const nao = wt(150, 'não'), c = chega(t, fi(150) - .4, fi(150) + .4, 500, 900, 1);
  pose('nm1', { s: .92, y: 900, ...c, vira: 1, bD: [-36, 128], bE: [-6, -20], sob: c.sob ?? resp(t, 1), pisca: pisca(t, 1), olhar: 6, h: t > nao ? -6 : 6, boca: t > nao ? 'triste' : 'neutra' });
  pose('nm0', { x: 1380, y: 880, s: .86, vira: -1, bE: [-10, -40], bD: [8, 60], sob: resp(t, 2), pisca: pisca(t, 2), olhar: 6, boca: 'neutra', h: t > fi(153) ? Math.sin(t * 2) * 6 : 0 });
  pop('nmErr', t, nao - .1, 960, 330, 1, ff(150) + .2);
  const okC = t > wt(151, 'funcionando') - .2; op('nmq_ok', okC && t < fi(152) + .3 ? 1 : 0); $('nmq_t').textContent = okC ? 'APROVADO' : 'APROXIME';
  pop('nmC', t, wt(151, 'cartão') - .1, 560, 330, 1, ff(152) + .3); pop('nmN', t, wt(152, 'nota') - .1, 1360, 330, 1, ff(152) + .3);
  pop('nmPergunta', t, wt(153, 'depende') - .3, 1150, 330, 1);
}
ANIMA.namao = animaNamao;
TIT.push([wt(150, 'fica') - .2, ff(150) + .1, 'o que tem na mão']);
som(wt(150, 'não') - .1, 'erro', .3); som(wt(151, 'cartão') - .1, 'pop', .25); som(wt(152, 'nota') - .1, 'pop', .25); som(wt(151, 'funcionando') - .2, 'bip', .25);

/* 48. MERCADINHO × CAFETERIA DA MODA (154–155) */
{
  cena('cafe', fi(154) - .15, fi(156) + .1, [
    [0, `${ceu('#cfe3f7')}${nuvem('cf1n', 300, 90, 1)}${nuvem('cf2n', 1800, 60, 1.1)}`],
    [.5, `${[...Array(10)].map((_, i) => casaMorro(-900 + i * 420, 700, 360, 200 + rnd(i + 1700) * 120, [AMc, VDc, AZc, '#fff'][i % 4], i + 1700)).join('')}`],
    [1, `${chao(920, '#d8d2c4')}<rect x="-3000" y="920" width="12000" height="40" fill="#c4bba8"/>
      ${fachada(500, 920, 700, 500, AMc, 'MERCADINHO', VD, `<g transform="translate(-250 -310)">${[0, 1].map((k) => `<g transform="translate(0 ${k * 70})"><rect width="260" height="8" fill="#8a6a44"/>${produtos(260, k * 6 + 2)}</g>`).join('')}</g>`)}
      ${fachada(1700, 920, 700, 500, '#2b2b2b', 'CAFÉ', TN, `<g transform="translate(-160 -260)"><path d="M-40 -30 H40 L32 40 H-32 Z" fill="#fff" ${S4}/><path d="M40 -10 Q66 -10 60 18 Q56 30 36 28" fill="none" stroke="#fff" stroke-width="6"/></g>`)}
      ${pessoa('kf0', { pele: PELES[3], roupa: '#fff', calca: AZ2, estilo: 'careca', bigode: true, avental: AZ2 })}${pessoa('kf2', { pele: PELES[2], roupa: TN, calca: TN, estilo: 'coque', cabelo: CAB[3], avental: '#5a3a22', oculos: true })}
      ${balcao(560, 920, 360, VD2)}${balcao(1740, 920, 360, TN)}<g id="cfGav"><rect x="1640" y="690" width="200" height="60" rx="6" fill="#5a5a5a" ${S4}/><rect x="1660" y="700" width="160" height="40" fill="#2b2b2b"/></g>
      ${pessoa('kf1', { pele: PELES[4], roupa: VD, calca: TN, estilo: 'cacheado', cabelo: CAB[1], itemD: CEDULA_MAO })}
      <g id="cfOk" opacity="0">${okVerde(1)}</g><g id="cfX" opacity="0">${xVermelho(1)}</g>`],
  ], [[fi(154) - .15, 520, 560, 1.15], [ff(154), 600, 560, 1.15], [fi(155) + .3, 1650, 560, 1.15], [ff(155), 1700, 580, 1.25], [fi(156) + .1, 1700, 580, 1.27]]);
}
function animaCafe(t) {
  tr('cf1n', `translate(${300 + t * 10} 90)`); tr('cf2n', `translate(${1800 + t * 12} 60) scale(1.1)`);
  const v = p(t, fi(155) - .3, fi(155) + .7), a = andar(t, 1.1, 1), da1 = p(t, wt(154, 'bairro') - .3, wt(154, 'bairro')) * (1 - p(t, wt(154, 'aceita') + .2, wt(154, 'aceita') + .5)), da2 = p(t, wt(155, 'olha') - .4, wt(155, 'olha'));
  pose('kf1', { x: lerp(300, 1500, eio(v)), y: 920, s: .9, vira: 1, ...(v > 0 && v < 1 ? { pE: a.pE, pD: a.pD, sob: a.sob, bE: a.bE } : { sob: resp(t, 1) }), bD: [lerp(-14, -80, Math.max(da1, da2)), lerp(40, 70, Math.max(da1, da2))], bE: [-6, -20], pisca: pisca(t, 1), olhar: 6, boca: t > wt(155, 'olha') ? 'triste' : 'sorri' });
  pose('kf0', { x: 600, y: 900, s: .86, vira: -1, bE: [-10, -40], bD: [lerp(8, -70, da1), 60], sob: resp(t, 2), pisca: pisca(t, 2), olhar: 6, boca: 'sorri' });
  pose('kf2', { x: 1800, y: 900, s: .86, vira: -1, bE: [-10, -40], bD: [lerp(8, -30, da2), 60], sob: resp(t, 3), pisca: pisca(t, 3), olhar: 6, boca: t > wt(155, 'olha') ? 'reta' : 'neutra', sobr: t > wt(155, 'olha') ? -.7 : 0, h: t > wt(155, 'olha') ? 10 : 0 });
  pop('cfOk', t, wt(154, 'aceita'), 560, 450, 1, ff(154) + .3); pop('cfX', t, wt(155, 'troco') - .1, 1740, 450, 1);
  tr('cfGav', `translate(0 ${eio(p(t, wt(155, 'nem') - .3, wt(155, 'nem'))) * 40})`);
}
ANIMA.cafe = animaCafe;
TIT.push([wt(155, 'nem') - .1, ff(155) + .2, 'sem troco']);
som(wt(154, 'aceita'), 'ding', .3); som(wt(155, 'nem') - .2, 'clique', .3);

/* 49. A SENHORA DA FILA e a mãe com o código novo (156–158) */
{
  cena('filamerc', fi(156) - .15, fi(159) + .1, [
    [0, `<rect x="-3000" y="-2000" width="12000" height="5000" fill="#f1ede3"/>`],
    [1, `<rect x="-3000" y="-400" width="12000" height="1300" fill="#f4f0e6"/>${[0, 1, 2, 3].map((k) => `<g transform="translate(${-400 + k * 800} 180)"><rect width="640" height="10" fill="#8a6a44"/>${produtos(640, k * 7 + 1)}<rect y="130" width="640" height="10" fill="#8a6a44"/><g transform="translate(0 130)">${produtos(640, k * 7 + 5)}</g></g>`).join('')}
      <rect x="1200" y="80" width="300" height="70" rx="10" fill="${VD}" ${S4}/>${txt(1350, 128, 34, '#fff', 'CAIXA 3', 'stroke-width="0"')}
      ${chao(900, '#cfc6b4')}${pessoa('fm0', { pele: PELES[1], roupa: AM, calca: TN, estilo: 'longo', cabelo: CAB[1], avental: VD, cracha: AZ2 })}${balcao(1450, 900, 520, VD2)}<g transform="translate(1600 590)">${maquininha('flq')}</g>
      ${pessoa('fm2', { pele: PELES[2], roupa: AMm, calca: TN, saia: AZ2, velho: true, estilo: 'coque', oculos: true, bolsa: VD, itemD: CEDULA_MAO })}
      ${pessoa('fm1', { pele: PELES[5], roupa: VD, calca: AZ2, estilo: 'bone', bone: AM, itemD: CEL(AZ) })}
      <g id="flSeta" opacity="0"><path d="M0 0 V60" stroke="${AM}" stroke-width="14" stroke-linecap="round"/><path d="M-30 40 L0 80 L30 40" fill="none" stroke="${AM}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g>
      ${balaoPensa('flMae', `<g transform="translate(-70 0)"><circle r="44" fill="${PELES[1]}" ${S4}/><path d="M-44 -6 Q-46 -54 0 -52 Q46 -54 44 -6 Q40 -30 0 -30 Q-40 -30 -44 -6 Z" fill="${CAB[1]}" ${S4}/><circle cx="-14" cy="0" r="4" fill="${TN}"/><circle cx="14" cy="0" r="4" fill="${TN}"/><path d="M-10 20 Q0 12 10 20" stroke="${TN}" stroke-width="4" fill="none"/></g>
        <g transform="translate(60 0)"><rect x="-56" y="-70" width="112" height="140" rx="14" fill="${TN}" ${S4}/><rect x="-46" y="-58" width="92" height="116" rx="6" fill="#fff"/>${txt(0, -24, 16, AZ, 'código', 'stroke-width="0"')}<text id="flCod" x="0" y="16" text-anchor="middle" font-family="Mont" font-weight="900" font-size="26" fill="${AZ2}">_ _ _ _</text></g>`, 300, 200)}`],
  ], [[fi(156) - .15, 1100, 560, 1.0], [wt(156, 'senhora'), 900, 560, 1.15], [wt(156, 'atrás'), 1000, 560, 1.1], [fi(157) + .2, 860, 580, 1.25], [fi(158) + .2, 1150, 520, 1.1], [ff(158), 1200, 500, 1.2], [fi(159) + .1, 1200, 500, 1.22]]);
}
function animaFilaMerc(t) {
  pose('fm0', { x: 1680, y: 880, s: .86, vira: -1, bE: [-10, -40], bD: [8, 60], sob: resp(t, 3), pisca: pisca(t, 3), olhar: 6, boca: 'sorri' });
  const toca = t > wt(158, 'liga') - .2;
  pose('fm1', { x: 1200, y: 900, s: .92, vira: toca ? -1 : 1, bD: toca ? [-140, 160] : [-36, 128], bE: [-6, -20], sob: resp(t, 1), pisca: pisca(t, 1), olhar: 6, h: toca ? 4 : 6, boca: toca ? 'fala' : 'neutra' });
  const c = chega(t, fi(156) - .2, wt(156, 'fila'), 300, 860, 2);
  pose('fm2', { s: .9, y: 900, ...c, vira: 1, bD: [-14, 40], bE: [-6, -20], sob: c.sob ?? resp(t, 2), pisca: pisca(t, 2), olhar: 6, boca: 'neutra' });
  const s = p(t, wt(156, 'atrás') - .2, wt(156, 'atrás') + .2); op('flSeta', ss(s) * (1 - p(t, ff(157), ff(157) + .3))); tr('flSeta', `translate(860 ${300 + Math.sin(t * 6) * 10})`);
  pop('flMae', t, wt(158, 'mãe') - .2, 1300, 300, 1);
  const cd = p(t, wt(158, 'código') - .3, wt(158, 'código') + .5); $('flCod').textContent = cd <= 0 ? '_ _ _ _' : ['4 _ _ _', '4 8 _ _', '4 8 1 _', '4 8 1 9'][Math.min(3, Math.floor(cd * 4))];
}
ANIMA.filamerc = animaFilaMerc;
som(wt(156, 'atrás') - .2, 'pop', .25); som(wt(158, 'liga'), 'bip', .3); som(wt(158, 'código') - .1, 'clique', .2);

/* 50. A SUÉCIA PRECISOU DE LEI; O BRASIL AINDA NÃO: aqui a nota circula (159–162) */
{
  cena('circula', fi(159) - .15, fi(163) + .1, [
    [0, `<rect x="-3000" y="-2000" width="12000" height="5000" fill="#dfe8f5"/>`],
    [1, `<rect x="-3000" y="-2000" width="3960" height="5000" fill="#dfe8f5"/><rect x="960" y="-2000" width="6000" height="5000" fill="#fff6c9"/><path d="M960 -2000 V3000" stroke="${TN}" stroke-width="8"/>
      <g transform="translate(480 0)"><g transform="translate(-330 140) scale(.7)">${bandeiraSE('ciSE')}</g><rect x="-160" y="220" width="320" height="420" rx="10" fill="#fff" ${S4}/><rect x="-160" y="220" width="320" height="80" rx="10" fill="${AZ2}"/>${txt(0, 276, 48, '#fff', 'LAG', 'stroke-width="0"')}
        <g transform="translate(-70 400) scale(.8)">${iconePao}</g><g transform="translate(70 400) scale(.6)">${cruzVerde()}</g><path d="M-110 520 H110 M-110 570 H60" stroke="#d7dbe3" stroke-width="14" stroke-linecap="round"/></g>
      <g transform="translate(1440 0)"><g transform="translate(250 140) scale(.7)">${bandeiraBR('ciBR')}</g><path d="M-420 760 H420" stroke="${TN}" stroke-width="5"/>
        <rect x="-400" y="560" width="240" height="200" fill="${VDc}" ${S4}/><path d="M-420 560 L-280 480 L-140 560 Z" fill="${VD}" ${S4}/><rect x="160" y="560" width="240" height="200" fill="${AMc}" ${S4}/><path d="M140 560 L280 480 L420 560 Z" fill="${AM}" ${S4}/></g>
      ${pessoa('ci0', { pele: PELES[2], roupa: '#fff', casaco: AZ2, calca: TN, velho: true, estilo: 'coque', oculos: true, itemD: CARTAO_MAO })}
      ${pessoa('ci1', { pele: PELES[0], roupa: AM, calca: AZ2, estilo: 'curto', cabelo: CAB[2], itemD: CEDULA_MAO })}${pessoa('ci2', { pele: PELES[4], roupa: VD, calca: TN, estilo: 'longo', cabelo: CAB[1], avental: AZ2, itemD: CEDULA_MAO })}
      ${[...Array(5)].map((_, k) => `<g id="ciN${k}" opacity="0"><g transform="scale(.6)">${cedula(['2', '5', '10', '20', '50'][k], [AZc, '#e8c8e0', '#f2c8b0', AMc, '#f2d8a8'][k] === '#e8c8e0' ? AZc : [AZc, AZm, VDc, AMc, AMm][k])}</g></g>`).join('')}
      <g id="ciAmp" opacity="0"><path d="M-60 -90 H60 L10 0 L60 90 H-60 L-10 0 Z" fill="${AMc}" ${S4}/><path id="ciAreiaC" d="M-40 -76 H40 L4 -10 H-4 Z" fill="${AM2}"/><path id="ciAreiaB" d="M-40 76 H40 L0 40 Z" fill="${AM2}"/><rect x="-74" y="-104" width="148" height="18" rx="6" fill="#8a6a44" ${S4}/><rect x="-74" y="86" width="148" height="18" rx="6" fill="#8a6a44" ${S4}/></g>`],
  ], [[fi(159) - .15, 520, 560, 1.15], [ff(159), 560, 560, 1.15], [fi(160) + .3, 960, 560, .95], [fi(161) + .3, 1400, 600, 1.1], [ff(161), 1420, 600, 1.15], [fi(162) + .3, 1440, 540, 1.0], [fi(163) + .1, 1440, 540, 1.0]]);
}
function animaCirculaFn(t) {
  tr('ciSE', `skewY(${Math.sin(t * 3.5) * 4})`); tr('ciBR', `skewY(${Math.sin(t * 3.5 + 1) * 4})`);
  pose('ci0', { x: 260, y: 900, s: .86, vira: 1, bD: [-30, 50], bE: [-6, -20], sob: resp(t, 1), pisca: pisca(t, 1), olhar: 6, boca: t > wt(159, 'comprar') ? 'sorri' : 'neutra' });
  pose('ci1', { x: 1180, y: 900, s: .86, vira: 1, bD: [-50 + Math.sin(t * 3) * 10, 60], bE: [-6, -20], sob: resp(t, 2), pisca: pisca(t, 2), olhar: 6, boca: 'sorri' });
  pose('ci2', { x: 1720, y: 900, s: .86, vira: -1, bD: [-50 + Math.sin(t * 3 + 1) * 10, 60], bE: [-6, -20], sob: resp(t, 3), pisca: pisca(t, 3), olhar: 6, boca: 'sorri' });
  const t0 = wt(161, 'circula') - .6;
  for (let k = 0; k < 5; k++) { const u = ((t - t0 - k * .35) / 1.6); const on = t > t0 + k * .35 && t < fi(163);
    const f = ((u % 1) + 1) % 1, ida = Math.floor(u) % 2 === 0; op('ciN' + k, on ? 1 : 0);
    const x = ida ? lerp(1240, 1660, f) : lerp(1660, 1240, f); tr('ciN' + k, `translate(${x} ${600 - Math.sin(f * Math.PI) * (120 + k * 20)}) rotate(${f * 360 * (ida ? 1 : -1)})`); }
  const a = p(t, wt(162, 'enquanto') - .4, wt(162, 'enquanto')); op('ciAmp', ss(a)); tr('ciAmp', `translate(1440 330) rotate(${eio(p(t, wt(162, 'enquanto'), wt(162, 'enquanto') + .6)) * 180}) scale(${a ? back(a) : 0})`);
}
ANIMA.circula = animaCirculaFn;
TIT.push([wt(160, 'Brasil') - .1, ff(160) + .1, 'o Brasil', 'ainda nem precisou']);
TIT.push([wt(162, 'Por') - .1, ff(162) + .4, 'por enquanto']);
som(wt(161, 'circula') - .5, 'papel', .2); som(wt(162, 'enquanto') - .3, 'pop', .3);
