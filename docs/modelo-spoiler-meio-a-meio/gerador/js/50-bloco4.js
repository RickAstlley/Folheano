/* ===== BLOCO 4: o que fazer na sua vida, o veredito e a nota de vinte na gaveta (163–188) ===== */
const sala = (cor = AMc) => `<rect x="-3000" y="-400" width="12000" height="1300" fill="${cor}"/>${[...Array(50)].map((_, k) => `<path d="M${-1500 + k * 110} -400 V880" stroke="#fff" stroke-width="26" opacity=".25"/>`).join('')}
  <g transform="translate(1500 0)"><rect x="-240" y="170" width="480" height="340" fill="#cfe3f7" stroke="#fff" stroke-width="22"/><path d="M-230 500 Q-120 330 0 400 T230 380 V500 Z" fill="${VDm}"/>${[0, 1, 2, 3].map((k) => `<rect x="${-200 + k * 100}" y="${400 - (k % 2) * 30}" width="70" height="60" fill="${[AMc, '#fff', AZc, VDc][k]}" stroke="${TN}" stroke-width="3"/>`).join('')}<path d="M0 170 V510 M-240 340 H240" stroke="#fff" stroke-width="12"/></g>
  ${chao(880, '#b88d5e')}${[...Array(40)].map((_, k) => `<path d="M${-1500 + k * 140} 880 V1600" stroke="#a37a4c" stroke-width="4"/>`).join('')}`;
const comoda = (x, id) => `<g transform="translate(${x} 0)"><rect x="-170" y="620" width="340" height="260" fill="#a77a4a" ${S4}/><rect x="-186" y="600" width="372" height="30" rx="5" fill="#8a6440" ${S4}/>
  <rect x="-150" y="770" width="300" height="90" rx="6" fill="#b88a58" ${S4}/><circle cy="815" r="10" fill="${AM}" ${S4}/><rect id="${id}F" x="-160" y="640" width="320" height="22" fill="#3a2a1a" opacity="0"/>
  <g id="${id}N" opacity="0" transform="translate(0 652) scale(.4)">${cedula('20', VDc)}</g><g id="${id}"><rect x="-150" y="640" width="300" height="110" rx="6" fill="#b88a58" ${S4}/><circle cy="695" r="10" fill="${AM}" ${S4}/></g></g>`;
const carteira = (s = 1) => `<g transform="scale(${s})"><rect x="-120" y="-70" width="240" height="140" rx="16" fill="#6b4a2e" ${S4}/><path d="M-120 -20 H120" stroke="#4e3420" stroke-width="5"/><rect x="40" y="-14" width="80" height="44" rx="10" fill="#7d5a3a" ${S4}/><circle cx="96" cy="8" r="7" fill="${AM}"/></g>`;
const gaveta = (id, t, t0, t1) => { const ab = eio(p(t, t0, t0 + .4)) * (1 - eio(p(t, t1, t1 + .4))); tr(id, `translate(0 ${ab * 34})`); op(id + 'F', ab > .05 ? 1 : 0); return ab; };

/* 51. NA SUA VIDA: sem maço no bolso, mas zero é pouco; umas notas num lugar que você lembre (163–166) */
{
  cena('casa', fi(163) - .15, fi(167) + .1, [
    [0, `<rect x="-3000" y="-2000" width="12000" height="5000" fill="${AMc}"/>`],
    [1, `${sala()}<g transform="translate(500 0)"><rect x="-300" y="640" width="600" height="160" rx="30" fill="${AZ2}" ${S4}/><rect x="-330" y="560" width="80" height="240" rx="30" fill="${AZ2}" ${S4}/><rect x="250" y="560" width="80" height="240" rx="30" fill="${AZ2}" ${S4}/><rect x="-260" y="520" width="520" height="140" rx="30" fill="${AZm}" ${S4}/>
        <rect x="-160" y="560" width="110" height="90" rx="20" fill="${AM}" ${S4}/><path d="M-300 800 V880 M300 800 V880" stroke="${TN}" stroke-width="10"/></g>${vaso(950, 880, 1.1)}
      ${comoda(1500, 'csG')}<g id="csPost" opacity="0" transform="translate(1600 700) rotate(6)"><rect x="-44" y="-40" width="88" height="80" fill="${AMc}" stroke="${TN}" stroke-width="3"/><g transform="scale(.32)">${cedula('', VDc)}</g></g>
      ${pessoa('cs0', { pele: PELES[3], roupa: VD, calca: AZ2, estilo: 'cacheado', cabelo: CAB[2], sapato: '#fff', itemD: `<g id="csMaco" transform="rotate(180) translate(0 -24)">${[0, 1, 2, 3, 4].map((k) => `<g transform="translate(${k * 3} ${-k * 9}) rotate(${k * 2 - 4}) scale(.62)">${cedula('50', VDc)}</g>`).join('')}</g><g id="csCel" transform="rotate(180)">${CEL(AZ)}</g>` })}
      <g id="csX" opacity="0">${xVermelho(1.4)}</g>
      ${balaoPensa('csTrava', `<g transform="translate(-50 0) scale(.6)">${maquininha('csq')}</g><g transform="translate(50 0) scale(.8)">${alerta(.9)}</g>`, 260, 170)}`],
    [-1, `<g id="csZero" opacity="0"><circle r="170" fill="#fff" ${S4}/><g transform="translate(0 -20)">${carteira(1.1)}</g>${txt(0, 120, 64, AZ, 'R$ 0', 'stroke-width="0"')}</g>`],
  ], [[fi(163) - .15, 800, 560, .95], [wt(164, 'maço') - .4, 700, 600, 1.2], [ff(164), 700, 600, 1.2], [fi(165) + .3, 900, 560, 1.0], [fi(166) + .3, 1250, 600, 1.15], [wt(166, 'lembre'), 1450, 640, 1.3], [ff(166), 1300, 560, 1.1], [fi(167) + .1, 1300, 560, 1.1]]);
}
function animaCasa(t) {
  const maco = t < fi(165) + .2, x = lerp(700, 1300, eio(p(t, fi(166) - .3, wt(166, 'casa')))), mv = t > fi(166) - .3 && t < wt(166, 'casa'), a = andar(t, 1, 1);
  const guarda = wt(166, 'casa') + .1, ab = gaveta('csG', t, guarda - .3, wt(166, 'lembre') - .2), poe = p(t, guarda - .1, guarda + .3) * (1 - p(t, guarda + .4, guarda + .7));
  op('csMaco', maco ? 1 : 0); op('csCel', t > wt(166, 'resolve') - .4 ? 1 : 0); op('csGN', t > guarda + .2 && ab > .3 ? 1 : 0);
  const bolso = 1 + .25 * Math.sin(p(t, wt(164, 'maço') - .3, wt(164, 'maço') + .3) * Math.PI);
  tr('csMaco', `rotate(180) translate(0 -24) scale(${bolso})`);
  pose('cs0', { x, y: 880, s: .92, vira: 1, ...(mv ? { pE: a.pE, pD: a.pD, sob: a.sob, bE: a.bE } : { sob: resp(t, 1), bE: [-6, -20] }), bD: poe ? [lerp(-20, -50, poe), lerp(40, 20, poe)] : t > wt(166, 'resolve') - .4 ? [-36, 128] : [-30, 60],
    pisca: pisca(t, 1), olhar: 6, h: t > wt(166, 'tudo') ? 6 : 0, boca: maco && t > wt(164, 'maço') ? 'o' : t > wt(166, 'resolve') ? 'reta' : 'neutra' });
  pop('csX', t, wt(164, 'maço') + .1, 760, 470, 1, ff(164) + .2);
  const z = p(t, wt(165, 'zero') - .3, wt(165, 'zero')), zS = p(t, ff(165) + .1, ff(165) + .35); op('csZero', ss(z) * (1 - zS)); tr('csZero', `translate(960 520) scale(${z ? back(z) * (1 - zS * .3) : 0})`);
  op('csPost', t > wt(166, 'lembre') - .3 ? 1 : 0); tr('csPost', `translate(1600 700) rotate(6) scale(${back(p(t, wt(166, 'lembre') - .3, wt(166, 'lembre')))})`);
  $('csq_t').textContent = 'ERRO'; pop('csTrava', t, wt(166, 'tudo') - .3, 1150, 330, 1, ff(166) + .3);
}
ANIMA.casa = animaCasa;
TIT.push([wt(165, 'zero') - .1, ff(165) + .1, 'zero também é pouco']);
som(wt(164, 'maço') + .1, 'pop', .25); som(wt(165, 'zero') - .2, 'pop', .3); som(wt(166, 'casa') - .2, 'clique', .25); som(wt(166, 'tudo') - .3, 'erro', .25);

/* 52. RESERVA: nota pequena, o cartão de débito na carteira da gaveta (167–169) */
{
  cena('reserva', fi(167) - .15, fi(170) + .1, [
    [0, `<rect x="-3000" y="-2000" width="12000" height="5000" fill="#8a6440"/>`],
    [1, `<rect x="-3000" y="-2000" width="12000" height="5000" fill="#a77a4a"/>${[...Array(40)].map((_, k) => `<path d="M-3000 ${-600 + k * 60} H9000" stroke="#96693c" stroke-width="${2 + (k % 3) * 2}" opacity=".6"/>`).join('')}
      <rect x="160" y="120" width="1600" height="840" rx="20" fill="none" stroke="#6b4a2e" stroke-width="30"/>
      ${['2', '5', '10', '20'].map((v, k) => `<g id="rsN${k}" opacity="0"><g transform="scale(1.4)">${cedula(v, [AZc, AZm, VDc, AMc][k])}</g></g>`).join('')}
      <g id="rsCart" opacity="0">${carteira(2)}</g><g id="rsCard" opacity="0"><g transform="scale(1.3)">${cartao(AZ2)}</g>${txt(0, 6, 22, '#fff', 'DÉBITO', 'stroke-width="0"')}</g>
      <g id="rsSelo" opacity="0"><g transform="rotate(-8)"><rect x="-300" y="-80" width="600" height="160" rx="16" fill="none" stroke="${VD}" stroke-width="14"/>${txt(0, 30, 90, VD, 'RESERVA', 'stroke-width="0"')}</g></g>`],
  ], [[fi(167) - .15, 960, 540, 1.0], [ff(167), 820, 520, 1.1], [fi(168) + .3, 1000, 560, 1.0], [ff(168), 1100, 580, 1.15], [fi(169), 960, 540, 1.0], [fi(170) + .1, 960, 540, .98]]);
}
function animaReserva(t) {
  for (let k = 0; k < 4; k++) { const u = p(t, wt(167, 'Nota') - .1 + k * .2, wt(167, 'Nota') + .3 + k * .2), s = p(t, ff(167), ff(167) + .4);
    op('rsN' + k, ss(cl(u * 2)) * (1 - s)); tr('rsN' + k, `translate(${lerp(960, 540 + k * 200, eo(u)) - s * 300} ${lerp(800, 480 + (k % 2) * 40, eo(u))}) rotate(${-12 + k * 8})`); }
  const c = p(t, fi(168) - .1, fi(168) + .3); op('rsCart', ss(c)); tr('rsCart', `translate(1100 600) scale(${c ? back(c) : 0})`);
  const cd = p(t, wt(168, 'cartão') - .1, wt(168, 'continua')), entra = p(t, wt(168, 'carteira') - .3, wt(168, 'carteira') + .3);
  op('rsCard', cd > 0 ? 1 : 0); tr('rsCard', `translate(${lerp(500, 1180, eio(entra))} ${lerp(lerp(900, 460, eo(cd)), 590, eio(entra))}) rotate(${lerp(-20, 0, eo(cd))}) scale(${lerp(1, .7, entra)})`);
  const s = p(t, wt(169, 'reserva') - .2, wt(169, 'reserva') + .05); op('rsSelo', s > 0 ? 1 : 0); tr('rsSelo', `translate(960 330) scale(${lerp(2.2, 1, eo(s))})`);
}
ANIMA.reserva = animaReserva;
TIT.push([wt(167, 'pequena') - .1, ff(167) + .1, 'nota pequena', 'que o mercadinho consegue trocar']);
som(wt(167, 'Nota'), 'papel', .25); som(wt(168, 'carteira') + .1, 'clique', .25); som(wt(169, 'reserva') - .05, 'carimbo', .5);

/* 53. QUEM ESTÁ PERTO: o avô paga em nota, a mãe e o combinado (170–174) */
{
  const fruta = (x, y, c) => `<circle cx="${x}" cy="${y}" r="20" fill="${c}" stroke="${TN}" stroke-width="3"/>`;
  cena('familia', fi(170) - .15, fi(175) + .1, [
    [0, `${ceu('#cfe3f7')}${nuvem('fa1n', 300, 90, 1)}${nuvem('fa2n', 2000, 60, 1.1)}`],
    [.5, `<path d="M-1500 760 Q0 400 1300 640 V1600 H-1500 Z" fill="${VDm}" ${S4}/>${[...Array(9)].map((_, i) => casaMorro(-900 + i * 200, 700 - Math.sin(i / 9 * Math.PI) * 200, 150, 110, [AMc, VDc, AZc, '#fff'][i % 4], i + 1800)).join('')}${palmeira(1800, 760, 1)}`],
    [1, `${chao(920, '#d8d2c4')}${pessoa('fa0', { pele: PELES[0], roupa: '#fff', calca: TN, estilo: 'bone', bone: AZ2, avental: VD })}<g transform="translate(700 0)"><path d="M-280 520 H280 L250 600 H-250 Z" fill="${AM}" ${S4}/>${[...Array(7)].map((_, k) => `<path d="M${-280 + k * 80} 520 l40 80" stroke="#fff" stroke-width="20"/>`).join('')}<path d="M-260 600 V920 M260 600 V920" stroke="#8a6a44" stroke-width="12"/>
        <rect x="-280" y="740" width="560" height="40" fill="#a77a4a" ${S4}/>${[...Array(12)].map((_, k) => fruta(-240 + k * 42, 720 - (k % 2) * 10, [AM, VD, '#e07b39', AM][k % 4])).join('')}</g>
      ${pessoa('fa1', { pele: PELES[2], roupa: AZm, calca: TN, velho: true, estilo: 'careca', bigode: true, oculos: true, itemD: CEDULA_MAO })}
      ${pessoa('fa2', { pele: PELES[3], roupa: VD, calca: AZ2, estilo: 'cacheado', cabelo: CAB[2], sapato: '#fff', itemD: CEL(AZ) })}
      <g transform="translate(2400 920)"><rect x="-260" y="-420" width="520" height="420" fill="${AMc}" ${S4}/><path d="M-290 -410 L0 -560 L290 -410 Z" fill="${VD}" ${S4}/><rect x="-200" y="-330" width="180" height="150" fill="#cfe3f7" ${S4}/><rect x="60" y="-260" width="120" height="260" fill="${AZ}" ${S4}/></g>
      ${pessoa('fa3', { pele: PELES[3], roupa: AM, calca: AZ2, saia: AZ2, estilo: 'longo', cabelo: CAB[1], oculos: true, itemD: CEL(AZ) })}`],
    [-1, `<g id="faPlano" opacity="0"><rect x="-260" y="-200" width="520" height="400" rx="20" fill="#fff" ${S4}/><rect x="-260" y="-200" width="520" height="70" rx="20" fill="${VD}"/>${txt(0, -152, 36, '#fff', 'combinado', 'stroke-width="0"')}
      ${[0, 1, 2].map((k) => `<g transform="translate(-180 ${-60 + k * 100})"><rect x="-26" y="-26" width="52" height="52" rx="8" fill="#fff" ${S4}/><g id="faC${k}" opacity="0"><path d="M-14 0 L-4 12 L16 -12" stroke="${VD}" stroke-width="8" fill="none" stroke-linecap="round"/></g>
        <g transform="translate(90 0)">${[`<g transform="scale(.6)">${cedula('20', VDc)}</g>`, `<g transform="scale(.9)">${iconeCel}</g>`, `<g transform="scale(.5)"><path d="M-60 0 L0 -50 L60 0 V60 H-60 Z" fill="${AZc}" ${S4}/></g>`][k]}</g></g>`).join('')}</g>`],
  ], [[fi(170) - .15, 900, 560, .95], [fi(171), 760, 600, 1.15], [ff(172), 820, 600, 1.15], [fi(173) + .5, 2100, 560, 1.0], [ff(174), 2150, 560, 1.0], [fi(175) + .1, 2150, 560, 1.0]]);
}
function animaFamilia(t) {
  tr('fa1n', `translate(${300 + t * 10} 90)`); tr('fa2n', `translate(${2000 + t * 12} 60) scale(1.1)`);
  const paga = p(t, wt(171, 'paga') - .3, wt(171, 'paga') + .2) * (1 - p(t, ff(172) - .2, ff(172) + .2));
  pose('fa0', { x: 840, y: 900, s: .86, vira: -1, bE: [-10, -40], bD: [lerp(8, -70, paga), 60], sob: resp(t, 1), pisca: pisca(t, 1), olhar: 6, boca: 'sorri' });
  pose('fa1', { x: 620, y: 920, s: .88, vira: 1, bD: [lerp(-14, -80, paga), lerp(40, 70, paga)], bE: [-6, -20], sob: resp(t, 2), pisca: pisca(t, 2), olhar: 6, boca: 'sorri' });
  const espera = t > wt(172, 'Deixa') - .2, sai = p(t, fi(173) - .3, fi(173) + .6), a = andar(t, 1.2, 3);
  pose('fa2', { x: lerp(360, 1960, eio(sai)), y: 920, s: .9, vira: 1, ...(sai > 0 && sai < 1 ? { pE: a.pE, pD: a.pD, sob: a.sob, bE: a.bE } : { sob: resp(t, 3) }), bD: t > wt(174, 'Combina') - .3 ? [-140, 160] : espera ? [-14, 40] : [-36, 128], pisca: pisca(t, 3), olhar: 6, h: espera && !sai ? 6 : 0, boca: espera ? 'sorri' : 'neutra' });
  pose('fa3', { x: 2440, y: 920, s: .86, vira: -1, bD: t > wt(173, 'usa') ? [-140, 160] : [-36, 128], bE: [-6, -20], sob: resp(t, 4), pisca: pisca(t, 4), olhar: 6, boca: t > wt(174, 'Combina') ? 'fala' : 'sorri' });
  const pl = p(t, wt(174, 'Combina') - .1, wt(174, 'Combina') + .3), plS = p(t, ff(174) + .2, ff(174) + .5);
  op('faPlano', ss(pl) * (1 - plS)); tr('faPlano', `translate(1580 430) scale(${pl ? back(pl) * (1 - plS * .3) : 0})`);
  [0, 1, 2].forEach((k) => op('faC' + k, t > wt(174, 'fazer') - .2 + k * .3 ? 1 : 0));
}
ANIMA.familia = animaFamilia;
TIT.push([wt(172, 'Deixa') - .1, ff(172) + .2, 'deixa ele pagar']);
som(wt(171, 'paga') - .1, 'papel', .2); som(wt(173, 'usa'), 'bip', .25); som(wt(174, 'Combina') - .1, 'pop', .25);

/* 54. A PLACA "SÓ PIX" e o cliente que dá meia-volta (175–176) */
{
  cena('sopix', fi(175) - .15, fi(177) + .1, [
    [0, `${ceu('#cfe3f7')}${nuvem('sp1n', 300, 90, 1)}${nuvem('sp2n', 1900, 60, 1.1)}`],
    [.5, `${[...Array(10)].map((_, i) => casaMorro(-900 + i * 420, 700, 360, 200 + rnd(i + 1900) * 120, [AMc, VDc, AZc, '#fff'][i % 4], i + 1900)).join('')}`],
    [1, `${chao(920, '#d8d2c4')}<rect x="-3000" y="920" width="12000" height="40" fill="#c4bba8"/>
      ${fachada(1000, 920, 800, 500, '#fff', 'LOJA DO ZÉ', AZ2, `<g transform="translate(-260 -320)">${[0, 1].map((k) => `<g transform="translate(0 ${k * 70})"><rect width="300" height="8" fill="#8a6a44"/>${produtos(300, k * 4 + 9)}</g>`).join('')}</g>`)}
      <g id="spPlaca"><path d="M-60 -60 L0 -100 L60 -60" fill="none" stroke="${TN}" stroke-width="4"/><rect x="-140" y="-60" width="280" height="110" rx="10" fill="${AM}" ${S4}/>${txt(0, 12, 50, AZ, 'SÓ PIX', 'stroke-width="0"')}</g>
      ${pessoa('sp0', { pele: PELES[5], roupa: AM, calca: TN, estilo: 'careca', bigode: true, avental: VD })}
      ${pessoa('sp1', { pele: PELES[2], roupa: AMm, calca: TN, saia: VD, velho: true, estilo: 'coque', oculos: true, bolsa: AZ2, itemD: CEDULA_MAO })}
      ${balaoPensa('spPensa', `${txt(0, 24, 80, AZ, '?')}`, 160, 130)}`],
  ], [[fi(175) - .15, 1000, 560, 1.0], [wt(175, 'pensar'), 1050, 520, 1.15], [wt(175, 'pendurar'), 1050, 500, 1.25], [ff(175), 1000, 540, 1.0], [wt(176, 'meia-volta'), 700, 560, 1.05], [fi(177) + .1, 600, 560, 1.05]]);
}
function animaSopix(t) {
  tr('sp1n', `translate(${300 + t * 10} 90)`); tr('sp2n', `translate(${1900 + t * 12} 60) scale(1.1)`);
  const pend = p(t, wt(175, 'pendurar') - .2, wt(175, 'placa') + .2), bal = Math.sin(t * 5) * 4 * (1 - p(t, wt(175, 'placa') + .2, ff(175) + 1));
  tr('spPlaca', `translate(1060 ${lerp(560, 480, eo(pend))}) rotate(${bal})`); op('spPlaca', t > wt(175, 'pendurar') - .3 ? 1 : 0);
  pose('sp0', { x: 1180, y: 920, s: .9, vira: -1, bE: [-10, -40], bD: pend > 0 && pend < 1 ? [-158, 18] : [8, 60], sob: resp(t, 1), pisca: pisca(t, 1), olhar: 6, boca: t > wt(176, 'meia-volta') ? 'triste' : 'sorri' });
  pop('spPensa', t, wt(175, 'pensar') - .2, 1520, 330, 1, wt(175, 'pendurar') - .2);
  const vem = p(t, fi(176) - .6, wt(176, 'que')), volta = p(t, wt(176, 'meia-volta') - .2, ff(176) + 1.2), a = andar(t, 1, 2);
  const x = volta > 0 ? lerp(760, 200, eio(volta)) : lerp(100, 760, eio(vem)), mv = (vem > 0 && vem < 1) || (volta > 0 && volta < 1);
  pose('sp1', { x, y: 920, s: .88, vira: volta > 0 ? -1 : 1, ...(mv ? { pE: a.pE, pD: a.pD, sob: a.sob, bE: a.bE } : { sob: resp(t, 2) }), bD: [-14, 40], pisca: pisca(t, 2), olhar: 6, h: t > wt(176, 'dá') && volta <= 0 ? -6 : 0, boca: t > wt(176, 'dá') ? 'triste' : 'neutra', op: t > fi(176) - .7 ? 1 : 0 });
}
ANIMA.sopix = animaSopix;
TIT.push([wt(176, 'meia-volta') - .1, ff(176) + .3, 'meia-volta']);
som(wt(175, 'placa'), 'clique', .3); som(wt(176, 'meia-volta'), 'whoosh', .25);

/* 55. VEREDITO: 95 em 100 sem nota na Suécia, 7 em 10 usam no Brasil, PIX sem internet não passa (177–180) */
{
  const grade = [...Array(100)].map((_, k) => `<g transform="translate(${(k % 20) * 60} ${Math.floor(k / 20) * 60})"><rect x="-24" y="-16" width="48" height="32" rx="5" fill="${k >= 95 ? VDc : AM}" ${S4}/></g>`).join('');
  const dez = [...Array(10)].map((_, k) => `<g transform="translate(${k * 110} 0)"><path d="M-36 70 Q-36 20 0 20 Q36 20 36 70 Z" fill="${k < 7 ? VD : '#c6ccd8'}" stroke="${TN}" stroke-width="3"/><circle cy="-10" r="28" fill="${PELES[k % 6]}" stroke="${TN}" stroke-width="3"/>${k < 7 ? `<g transform="translate(30 50) scale(.35)">${cedula('20', VDc)}</g>` : ''}</g>`).join('');
  cena('veredito', fi(177) - .15, fi(181) + .1, [
    [0, `<rect x="-3000" y="-2000" width="12000" height="5000" fill="${AZ}"/>${[...Array(40)].map((_, k) => `<circle cx="${(k * 337) % 3000 - 500}" cy="${(k * 211) % 1400 - 200}" r="${30 + (k % 4) * 20}" fill="#fff" opacity=".04"/>`).join('')}`],
    [1, `<g id="vdMart" opacity="0"><g transform="rotate(-8)"><rect x="-330" y="-90" width="660" height="180" rx="18" fill="none" stroke="${AM}" stroke-width="16"/>${txt(0, 34, 100, AM, 'VEREDITO', 'stroke-width="0"')}</g></g>
      <g id="vdSE" opacity="0"><g transform="translate(-570 -150)">${grade}</g><g transform="translate(-75 140) scale(1)">${bandeiraSE('vdSEf')}</g></g>
      <g id="vdBR" opacity="0"><g transform="translate(-495 -20)">${dez}</g><g transform="translate(-75 100) scale(1)">${bandeiraBR('vdBRf')}</g></g>
      <g id="vdPix" opacity="0"><rect x="-110" y="-190" width="220" height="380" rx="30" fill="${TN}" ${S4}/><rect x="-92" y="-160" width="184" height="320" rx="14" fill="#fff"/><g transform="translate(0 -40)">${semInternet(1.4)}</g>${txt(0, 90, 40, VD, 'PIX', 'stroke-width="0"')}</g>`],
  ], [[fi(177) - .15, 960, 560, 1.0], [ff(177), 960, 600, 1.1], [fi(178) + .3, 960, 540, .95], [ff(178), 960, 540, 1.0], [fi(179) + .3, 960, 560, 1.0], [ff(180), 960, 560, 1.1], [fi(181) + .1, 960, 560, 1.12]]);
}
function animaVeredito(t) {
  const m = p(t, wt(177, 'Veredito') - .1, wt(177, 'Veredito') + .25), mS = p(t, ff(177) + .2, ff(177) + .5);
  op('vdMart', m > 0 ? 1 - mS : 0); tr('vdMart', `translate(960 600) scale(${lerp(2.2, 1, eo(m))})`);
  const fase = (id, a, b, y) => { const u = p(t, a - .2, a + .2), s = p(t, b, b + .3); op(id, ss(u) * (1 - s)); tr(id, `translate(960 ${y}) scale(${(u ? back(u) * (1 - s * .2) : 0) * (id === 'vdPix' ? 1 : 1.35)})`); };
  fase('vdSE', wt(178, 'Suécia'), ff(178) + .2, 560); fase('vdBR', fi(179), ff(179) + .1, 560); fase('vdPix', wt(180, 'PIX'), ff(180) + .4, 600);
}
ANIMA.veredito = animaVeredito;
TIT.push([wt(177, 'Veredito') - .1, ff(177) + .3, 'veredito']);
TIT.push([wt(178, '95') - .1, ff(178) + .1, '95 em 100', 'compras sem nota na Suécia']);
TIT.push([wt(179, 'sete') - .1, ff(179) + .1, '7 em 10', 'ainda usam dinheiro no Brasil']);
TIT.push([wt(180, 'não') - .1, ff(180) + .3, 'sem internet', 'o PIX não passa']);
som(wt(177, 'direto'), 'carimbo', .55); som(wt(178, 'Suécia') - .2, 'pop', .25); som(fi(179) - .2, 'pop', .25); som(wt(180, 'PIX') - .2, 'erro', .25);

/* 56. A ESTRADA: o erro sueco, a lei e o folheto de volta, o Brasil no meio do caminho e mais rápido (181–185) */
{
  cena('estrada', fi(181) - .15, fi(186) + .1, [
    [0, `${ceu('#cfe3f7')}${nuvem('es1n', 200, 100, 1)}${nuvem('es2n', 1600, 70, 1.1)}${nuvem('es3n', 3200, 120, 1.2)}${nuvem('es4n', 4600, 80, 1)}`],
    [.5, `${[...Array(8)].map((_, i) => predio(-900 + i * 340, 720, 290, 200 + rnd(i + 2000) * 220, ['#fff', AZc, AMc][i % 3], AZm, i + 2000, .3)).join('')}<path d="M1800 760 Q3000 420 4400 640 T7000 640 V1600 H1800 Z" fill="${VDm}" ${S4}/>${palmeira(3200, 700, 1)}${palmeira(4000, 700, .9)}`],
    [1, `${chao(860, VDm)}<rect x="-3000" y="900" width="12000" height="160" fill="#5a6378"/><path d="M-3000 980 H9000" stroke="#fff" stroke-width="10" stroke-dasharray="80 60"/>
      <g transform="translate(300 860)"><rect x="-120" y="-280" width="20" height="280" fill="${AZ2}"/><rect x="-200" y="-300" width="200" height="40" fill="${AZ2}" ${S4}/><path d="M-200 -260 H0" stroke="${TN}" stroke-width="4"/></g>
      ${pessoa('es0', { pele: PELES[2], roupa: AMm, calca: TN, saia: VD, velho: true, estilo: 'coque', oculos: true, itemD: COROA_MAO })}
      <g id="esBonde"><rect x="-300" y="-220" width="600" height="190" rx="30" fill="${AZ2}" ${S4}/>${[0, 1, 2, 3].map((k) => `<rect x="${-260 + k * 130}" y="-196" width="100" height="80" rx="8" fill="${AZc}" ${S4}/>`).join('')}<g transform="translate(0 -70) scale(.8)">${cartao(AM)}</g><circle cx="-200" cy="-30" r="30" fill="${TN}"/><circle cx="200" cy="-30" r="30" fill="${TN}"/></g>
      <g id="esBuraco"><path d="M900 912 h200 l-20 60 h-160 Z" fill="#2b2b2b"/></g><g id="esPeca" opacity="0"><path d="M0 0 h200 l-20 60 h-160 Z" fill="${AM}" ${S4}/>${txt(100, 40, 26, AZ, 'LEI', 'stroke-width="0"')}</g>
      <g id="esFol" opacity="0"><g transform="scale(.7)">${folhetoCapa()}</g></g>
      <g id="esCarroSE">${carro('esC1', AZ2)}</g><g id="esCarroBR">${carro('esC2', VD)}<rect x="-60" y="-140" width="120" height="16" fill="${AM}"/></g>
      ${[...Array(5)].map((_, k) => `<g id="esN${k}" opacity="0"><g transform="scale(.45)">${cedula(['2', '5', '10', '20', '50'][k], [AZc, AZm, VDc, AMc, AMm][k])}</g></g>`).join('')}
      <g id="esRel" opacity="0"><circle r="90" fill="#fff" ${S4}/><circle r="76" fill="none" stroke="${AZ2}" stroke-width="6"/><path id="esPont" d="M0 0 V-60" stroke="${TN}" stroke-width="10" stroke-linecap="round"/><path d="M0 0 H40" stroke="${TN}" stroke-width="8" stroke-linecap="round"/></g>`],
  ], [[fi(181) - .15, 500, 560, 1.05], [wt(181, 'quem'), 400, 600, 1.15], [wt(181, 'sistema'), 700, 560, 1.0], [fi(182) + .3, 1000, 580, 1.15], [ff(182), 1050, 580, 1.15], [fi(183) + .5, 2400, 560, .9], [ff(183), 3200, 560, .95], [ff(184), 3700, 580, 1.05], [ff(185), 3900, 560, 1.0], [fi(186) + .1, 3950, 560, 1.0]]);
}
function animaEstrada(t) {
  [['es1n', 200, 100, 1], ['es2n', 1600, 70, 1.1], ['es3n', 3200, 120, 1.2], ['es4n', 4600, 80, 1]].forEach(([id, x, y, s], k) => tr(id, `translate(${x + t * (9 + k * 3)} ${y}) scale(${s})`));
  // o bonde do cartão parte e a senhora da nota fica no ponto
  const parte = p(t, wt(181, 'tirar') - .2, wt(181, 'trás') + .6);
  tr('esBonde', `translate(${lerp(720, 2300, eio(parte))} 900)`); op('esBonde', 1 - p(t, ff(182) - .3, ff(182)));
  pose('es0', { x: 250, y: 900, s: .86, vira: 1, bD: [lerp(-14, -70, p(t, wt(181, 'quem') - .2, wt(181, 'quem') + .2)), 50], bE: [-6, -20], sob: resp(t, 1), pisca: pisca(t, 1), olhar: 6, h: t > wt(181, 'trás') ? -6 : 0, boca: t > wt(181, 'quem') ? 'triste' : 'neutra' });
  // a lei tampa o buraco da estrada e o folheto vem junto
  const pc = p(t, wt(182, 'lei') - .2, wt(182, 'pedaço')); op('esPeca', pc > 0 ? 1 : 0); tr('esPeca', `translate(900 ${lerp(500, 912, eio(pc))}) rotate(${(1 - eio(pc)) * 30} 100 30)`);
  const fl = p(t, wt(182, 'folheto') - .2, wt(182, 'folheto') + .3); op('esFol', ss(fl) * (1 - p(t, ff(182), ff(182) + .3))); tr('esFol', `translate(1200 ${700 - eo(fl) * 40}) rotate(8)`);
  // a Suécia na frente, longe; o Brasil no meio da estrada, mais rápido
  const vSE = 2600 + (t - fi(183)) * 120, vBR = 1800 + Math.max(0, t - fi(183)) * lerp(260, 420, p(t, wt(183, 'rápido') - .3, wt(183, 'rápido') + .3));
  tr('esCarroSE', `translate(${t < fi(183) ? 2600 : lerp(2600, 4600, eio(p(t, fi(183), ff(185))))} 940) scale(.9)`);
  const xBR = t < fi(183) ? 1600 : lerp(1600, 3900, eio(p(t, fi(183), ff(185) - .5)));
  tr('esCarroBR', `translate(${xBR} 950) translate(0 ${Math.sin(t * 20) * 1.5})`);
  for (let k = 0; k < 5; k++) { const on = t > wt(184, 'cédula') - .4 + k * .1 && t < ff(185); const a = t * 3 + k * 1.26;
    op('esN' + k, on ? 1 : 0); tr('esN' + k, `translate(${xBR + Math.cos(a) * 180} ${800 + Math.sin(a) * 70}) rotate(${a * 40})`); }
  const r = p(t, wt(185, 'tempo') - .4, wt(185, 'tempo')); op('esRel', ss(r) * (1 - p(t, ff(185) + .3, ff(185) + .6))); tr('esRel', `translate(${xBR + 40} 520) scale(${r ? back(r) : 0})`);
  $('esPont').setAttribute('transform', `rotate(${(t - fi(185)) * 120})`);
}
ANIMA.estrada = animaEstrada;
TIT.push([wt(181, 'erro') - .1, wt(181, 'sem') - .1, 'o erro sueco']);
TIT.push([wt(183, 'mais') - .2, ff(183) + .3, 'mais rápido']);
TIT.push([wt(185, 'dá') - .1, ff(185) + .2, 'ainda dá tempo']);
som(wt(181, 'tirar'), 'whoosh', .3); som(wt(182, 'pedaço') - .1, 'clique', .35); som(fi(183) + .4, 'whoosh', .3); som(wt(184, 'cédula') - .3, 'papel', .2); som(wt(185, 'tempo') - .3, 'pop', .3);

/* 57. A SAÍDA DE EMERGÊNCIA: larga a nota no dia a dia, mas não apaga a saída (186–187) */
{
  cena('saida', fi(186) - .15, fi(188) + .1, [
    [0, `<rect x="-3000" y="-2000" width="12000" height="5000" fill="#e9eef6"/>`],
    [1, `<rect x="-3000" y="-400" width="12000" height="1300" fill="#eef2f8"/>${chao(900, '#cfd5df')}
      ${balcao(560, 900, 420, VD2)}<g transform="translate(680 590)">${maquininha('saq')}</g>
      ${pessoa('sa0', { pele: PELES[4], roupa: AM, calca: AZ2, estilo: 'curto', cabelo: CAB[0], sapato: '#fff', itemD: CEL_PIX })}
      <g transform="translate(1400 0)"><rect x="-180" y="420" width="360" height="480" fill="#fff" ${S4}/><rect x="-160" y="440" width="320" height="460" fill="${VD}" ${S4}/><rect x="80" y="640" width="50" height="16" rx="6" fill="#fff" ${S4}/>
        <g id="saPlaca"><rect x="-170" y="290" width="340" height="110" rx="10" fill="${VD}" ${S4}/><circle cx="-110" cy="330" r="12" fill="#fff"/><path d="M-110 344 L-124 372 M-110 344 L-92 370 M-112 350 L-138 346 M-110 350 L-84 338" stroke="#fff" stroke-width="8" stroke-linecap="round"/><g transform="translate(50 345) scale(.7)">${cedula('20', VDc)}</g></g></g>
      <g id="saBorr"><rect x="-90" y="-40" width="180" height="80" rx="12" fill="#f2a6b8" ${S4}/><rect x="-90" y="-40" width="70" height="80" rx="12" fill="${AZ2}" ${S4}/></g>
      <g id="saPare" opacity="0">${xVermelho(1.3)}</g>`],
  ], [[fi(186) - .15, 700, 560, 1.1], [ff(186), 800, 560, 1.05], [fi(187) + .2, 1350, 500, 1.15], [ff(187) + .2, 1400, 480, 1.25], [fi(188) + .1, 1400, 480, 1.27]]);
}
function animaSaida(t) {
  const tap = p(t, wt(186, 'dinheiro') - .3, wt(186, 'dinheiro')) * (1 - p(t, wt(186, 'dia') + .2, wt(186, 'dia') + .5));
  pose('sa0', { x: 420, y: 900, s: .92, vira: 1, bD: [lerp(-36, -64, tap), lerp(128, 96, tap)], bE: [-6, -20], sob: resp(t, 1), pisca: pisca(t, 1), olhar: 6, boca: 'sorri' });
  const ok = t > wt(186, 'dinheiro') + .1; op('saq_ok', ok ? 1 : 0); $('saq_t').textContent = ok ? '' : 'APROXIME';
  const vem = p(t, wt(187, 'não') - .3, wt(187, 'apaga')), para = p(t, wt(187, 'apaga'), wt(187, 'apaga') + .3), recua = p(t, wt(187, 'saída'), ff(187) + .3);
  tr('saBorr', `translate(${lerp(2100, 1560, eio(vem)) + Math.sin(t * 30) * 4 * para * (1 - recua) + eio(recua) * 600} ${lerp(200, 330, eio(vem))}) rotate(${-20 + para * 10})`);
  pop('saPare', t, wt(187, 'apaga') + .05, 1560, 230, 1);
}
ANIMA.saida = animaSaida;
TIT.push([wt(187, 'saída') - .2, ff(187) + .4, 'saída de emergência']);
som(wt(186, 'dinheiro') + .1, 'bip', .25); som(wt(187, 'apaga') + .05, 'erro', .25);

/* 58. FINAL: amanhã, uma nota de vinte dentro da carteira na gaveta (188) */
{
  cena('final', fi(188) - .15, DUR + 1, [
    [0, `<rect x="-3000" y="-2000" width="12000" height="5000" fill="${AMc}"/>`],
    [1, `${sala('#f4e7b8')}<g transform="translate(400 0)"><rect x="-160" y="300" width="320" height="400" rx="160" fill="#cfe3f7" stroke="#fff" stroke-width="18"/></g>
      <g transform="translate(960 0)"><rect x="-420" y="600" width="840" height="280" fill="#a77a4a" ${S4}/><rect x="-440" y="580" width="880" height="30" rx="5" fill="#8a6440" ${S4}/>
        <rect id="fnFundo" x="-340" y="620" width="680" height="190" fill="#3a2a1a" opacity="0"/><g id="fnCart" opacity="0" transform="translate(0 700)">${carteira(1.1)}</g>
        <g id="fnGav"><rect x="-360" y="620" width="720" height="200" rx="10" fill="#b88a58" ${S4}/><rect x="-60" y="700" width="120" height="24" rx="12" fill="${AM}" ${S4}/></g>${vaso(300, 580, .9)}<g transform="translate(-260 540)"><rect x="-40" y="-40" width="80" height="80" rx="6" fill="#fff" ${S4}/><path d="M-30 30 L0 -10 L30 30" fill="${VDc}"/></g></g>
      <g id="fnNota" opacity="0"><g transform="scale(1.2)">${cedula('20', VDc)}</g></g>
      <g id="fnMao"><path d="M0 0 Q40 -20 90 -10 L110 10 Q60 30 10 30 Z" fill="${PELES[3]}" ${S4}/><rect x="-400" y="-10" width="410" height="50" rx="20" fill="${VD}" ${S4}/></g>`],
  ], [[fi(188) - .15, 960, 560, 1.0], [wt(188, 'gaveta'), 960, 640, 1.2], [wt(188, 'vinte'), 960, 700, 1.45], [DUR, 960, 700, 1.5]]);
}
function animaFinal(t) {
  const ab = eio(p(t, wt(188, 'carteira') - .2, wt(188, 'gaveta'))) * (1 - eio(p(t, DUR - 1, DUR - .4)));
  tr('fnGav', `translate(0 ${ab * 150}) scale(1 ${1 - ab * .35})`); op('fnFundo', ab > .05 ? 1 : 0); op('fnCart', ab > .3 ? 1 : 0);
  const mao = p(t, wt(188, 'deixa') - .2, wt(188, 'nota')), dentro = p(t, wt(188, 'vinte'), wt(188, 'dentro') + .2), sai = p(t, wt(188, 'dentro') + .2, DUR - .8);
  tr('fnMao', `translate(${lerp(2300, 1160, eio(mao)) + eio(sai) * 1400} ${lerp(500, lerp(560, 690, eio(dentro)), eio(mao))})`);
  op('fnNota', mao > 0 && t < wt(188, 'dentro') + .3 ? 1 : 0); tr('fnNota', `translate(${lerp(2300, 1160, eio(mao)) - 60} ${lerp(500, lerp(560, 690, eio(dentro)), eio(mao)) + 10}) rotate(${lerp(-15, 0, mao)}) scale(${1 - dentro * .35})`);
}
ANIMA.final = animaFinal;
TIT.push([wt(188, 'nota') - .2, DUR + 1, 'uma nota de vinte']);
som(wt(188, 'carteira') - .1, 'clique', .25); som(wt(188, 'dentro'), 'papel', .25); som(DUR - .8, 'clique', .3);
