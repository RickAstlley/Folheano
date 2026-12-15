/* 29. IDOSOS no parque: 15% de 66 a 75 anos sem banco pela internet; o país corre */
const semInternet = (s = 1) => `<g transform="scale(${s})"><circle r="30" fill="#fff" ${S4}/>${[0, 1, 2].map((k) => `<path d="M${-8 - k * 7} ${6 - k * 7} A${10 + k * 9} ${10 + k * 9} 0 0 1 ${8 + k * 7} ${6 - k * 7}" fill="none" stroke="${AZ2}" stroke-width="5" stroke-linecap="round"/>`).join('')}<path d="M-20 -20 L20 20" stroke="${AZ}" stroke-width="7" stroke-linecap="round"/></g>`;
const banco = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-120" y="-70" width="240" height="16" rx="4" fill="#8a6a44" ${S4}/><rect x="-120" y="-120" width="240" height="14" rx="4" fill="#8a6a44" ${S4}/><path d="M-100 -54 V0 M100 -54 V0" stroke="${TN}" stroke-width="10"/></g>`;
{
  const cabecas = [...Array(20)].map((_, k) => `<g transform="translate(${(k % 10) * 84} ${Math.floor(k / 10) * 120})"><path d="M-30 52 Q-30 16 0 16 Q30 16 30 52 Z" fill="${[AZ2, VD, AMm, AZm][k % 4]}" stroke="${TN}" stroke-width="3"/><circle cy="-6" r="22" fill="${PELES[(k * 5) % 6]}" stroke="${TN}" stroke-width="3"/>
    <path d="M-22 -10 Q-22 -32 0 -32 Q22 -32 22 -10" fill="none" stroke="#d9d9d9" stroke-width="8"/><g id="si${k}" opacity="0" transform="translate(26 -30)">${semInternet(.7)}</g></g>`).join('');
  cena('idosos', fi(87) - .15, fi(90) + .1, [
    [0, `${ceu('#dbe7f6')}${nuvem('io1', 300, 90, 1.1)}${nuvem('io2', 1600, 60, 1)}${nuvem('io3', 2900, 120, 1.2)}`],
    [.4, `${[...Array(10)].map((_, i) => predio(-600 + i * 420, 700, 380, 300 + rnd(i + 70) * 220, [AZc, AMc, VDc, '#fff'][i % 4], AZm, i + 70, .3)).join('')}`],
    [.75, `${chao(700, VDm)}<ellipse cx="2200" cy="800" rx="420" ry="70" fill="${AZm}" ${S4}/>${[0, 1, 2].map((k) => `<g id="pato${k}"><ellipse rx="26" ry="16" fill="#fff" ${S4}/><circle cx="20" cy="-16" r="11" fill="#fff" ${S4}/><path d="M30 -16 l12 4 l-12 4" fill="${AM}"/></g>`).join('')}
      ${arvore(200, 720, 1.1, VD2)}${arvore(1400, 720, 1, AM2)}${arvore(3100, 720, 1.2, VD)}`],
    [1, `<rect x="-3000" y="900" width="12000" height="700" fill="#d8d2c4"/><path d="M-3000 900 H9000" stroke="${TN}" stroke-width="5"/>${poste(1150, 900, 440)}${banco(620, 900)}${banco(2600, 900)}
      ${pessoa('id0', { pele: PELES[2], roupa: '#fff', casaco: AZ2, calca: TN, velho: true, estilo: 'careca', bigode: true, oculos: true, cachecol: VD })}
      ${pessoa('id4', { pele: PELES[1], roupa: AMm, casaco: VD2, calca: TN, saia: AZ, velho: true, estilo: 'coque', oculos: true })}
      ${pessoa('id1', { pele: PELES[4], roupa: AM, calca: AZ2, estilo: 'bone', bone: VD, sapato: '#fff', itemD: CEL(AZ) })}
      ${pessoa('id2', { pele: PELES[0], roupa: VD, calca: TN, estilo: 'coque', cabelo: CAB[1], sapato: AM, itemD: CEL(AZ) })}
      ${pessoa('id3', { pele: PELES[3], roupa: AZm, calca: TN, estilo: 'curto', cabelo: '#e0b860', sapato: VD })}
      ${balaoPensa('memo', `<g transform="scale(.9)"><rect x="-100" y="-56" width="200" height="112" rx="10" fill="${AMc}" ${S4}/><path d="M-90 -10 H90" stroke="${AM2}" stroke-width="40" opacity=".5"/>
        <g transform="translate(-40 10) scale(.5)">${coroa('10', 130, 66)}</g><g transform="translate(40 14) scale(.5)">${coroa('50', 130, 66)}</g><path d="M-80 -56 L-60 -80 H60 L80 -56" fill="${AM}" ${S4}/></g>`, 280, 190)}`],
    [-1, `<g id="painelId" opacity="0"><rect x="-460" y="-150" width="920" height="320" rx="24" fill="#fff" ${S4}/><g transform="translate(-378 -70)">${cabecas}</g></g>`],
  ], [[fi(87) - .15, 900, 560, 1.0], [fi(88) - .2, 760, 620, 1.3], [fi(89), 900, 600, 1.05], [ff(89) + .1, 1900, 560, .9], [fi(90) + .1, 2100, 560, .9]]);
}
function animaIdosos(t) {
  [0, 1, 2].forEach((k) => tr('io' + (k + 1), `translate(${[300, 1600, 2900][k] + t * 10} ${[90, 60, 120][k]}) scale(${[1.1, 1, 1.2][k]})`));
  [0, 1, 2].forEach((k) => tr('pato' + k, `translate(${2000 + k * 140 + Math.sin(t * .7 + k) * 40} ${800 + Math.sin(t * 2 + k) * 3})`));
  const painel = p(t, wt(87, '15') - .4, wt(87, '15') - .1), pS = p(t, ff(87) - .1, ff(87) + .2);
  op('painelId', ss(painel) * (1 - pS)); tr('painelId', `translate(1180 430) scale(${painel ? back(painel) * .72 * (1 - pS * .3) : 0})`);
  [3, 9, 15].forEach((k, i) => { const u = p(t, wt(87, '15') + .1 + i * .2, wt(87, '15') + .4 + i * .2); op('si' + k, u); tr('si' + k, `translate(26 -30) scale(${u ? back(u) : 0})`); });
  pose('id0', { x: 560, y: 900, s: .86, bE: [-10, -60], bD: [10, 60], pE: -70, pD: -70, sob: 60 + resp(t, 1), pisca: pisca(t, 1), olhar: 6, h: t > fi(89) ? lerp(0, 14, p(t, fi(89) + .3, fi(89) + .8)) : 4 + Math.sin(t * 1.3) * 3, bD: t > fi(88) && t < ff(88) ? [10 - 40 * ss(p(t, fi(88), fi(88) + .4)) * (1 - p(t, ff(88) - .4, ff(88))), 60 + Math.sin(t * 5) * 10] : [10, 60], boca: t > fi(89) + .5 ? 'triste' : t > fi(88) && t < ff(88) && Math.sin(t * 15) > 0 ? 'fala' : 'neutra' });
  pose('id4', { x: 690, y: 900, s: .84, vira: -1, bE: [-10, -60], bD: [10, 60], pE: -70, pD: -70, sob: 60 + resp(t, 2), pisca: pisca(t, 2), olhar: t > fi(88) && t < ff(88) ? 2 : 6, h: 4 + Math.sin(t * 1.1 + 1) * 3, boca: t > fi(88) && t < ff(88) ? 'sorri' : 'neutra' });
  pop('memo', t, wt(88, 'cresceu') - .2, 430, 300, 1, ff(88) + .2);
  // o país corre: três pessoas passam correndo e a câmera vai com elas
  [1, 2, 3].forEach((k) => { const u = p(t, fi(89) - .2 + k * .15, ff(89) + .5 + k * .1), a = andar(t, 2.3, k * 2);
    pose('id' + k, { x: lerp(-300 - k * 160, 2900 - k * 200, u), y: 960 + k * 10, s: .9, vira: 1, pE: a.pE * 1.6, pD: a.pD * 1.6, sob: a.sob * 1.5, bE: [a.bE[0] * 2, -70], bD: k < 3 ? [-40, 120] : [a.bD[0] * 2, 70], t: 8, pisca: pisca(t, k + 3), olhar: 6, op: u > 0 && u < 1 ? 1 : 0 }); });
}
ANIMA.idosos = animaIdosos;
TIT.push([wt(87, '15') - .1, ff(87) + .1, '15%', 'de 66 a 75 anos não usam banco pela internet']);
[0, 1, 2].forEach((i) => som(wt(87, '15') + .1 + i * .2, 'pop', .35)); som(wt(88, 'cresceu') - .2, 'pop', .35); som(fi(89) + .1, 'whoosh', .4);

/* 30. PORTÕES: celular, conta, senha, sinal; "não por escolha, por desenho" */
const iconeCel = `<g><rect x="-22" y="-38" width="44" height="76" rx="8" fill="${TN}"/><rect x="-16" y="-30" width="32" height="54" fill="#fff"/></g>`;
const iconeConta = `<g><path d="M-40 -10 L0 -40 L40 -10 Z" fill="#fff"/><rect x="-34" y="-8" width="68" height="40" fill="#fff"/><path d="M-22 -4 V26 M0 -4 V26 M22 -4 V26" stroke="${AZ2}" stroke-width="7"/></g>`;
const iconeSenha = `<g><rect x="-32" y="-6" width="64" height="48" rx="8" fill="#fff"/><path d="M-20 -6 V-20 A20 20 0 0 1 20 -20 V-6" fill="none" stroke="#fff" stroke-width="9"/><circle cy="16" r="7" fill="${AZ2}"/></g>`;
const iconeSinal = `<g>${[0, 1, 2, 3].map((k) => `<rect x="${-32 + k * 18}" y="${20 - k * 16}" width="12" height="${16 + k * 16}" rx="3" fill="#fff"/>`).join('')}</g>`;
{
  const portao = (k, icone, nome) => `<g transform="translate(${500 + k * 420} 0)"><rect x="-70" y="360" width="22" height="440" fill="#fff"/><rect x="48" y="360" width="22" height="440" fill="#fff"/><rect x="-90" y="300" width="180" height="70" rx="12" fill="none" stroke="#fff" stroke-width="5"/>
    <g transform="translate(0 220)"><circle r="62" fill="${AZ2}" stroke="#fff" stroke-width="5"/>${icone}</g><text x="0" y="348" text-anchor="middle" font-family="Mont" font-weight="900" font-size="34" fill="#fff">${nome}</text>
    <g id="cancela${k}"><rect x="-48" y="560" width="96" height="22" rx="8" fill="${AM}" ${S4}/></g><circle id="luzP${k}" cx="0" cy="410" r="16" fill="${AM}" ${S4}/></g>`;
  cena('portoes', fi(90) - .15, fi(95) + .1, [
    [0, `<rect x="-2000" y="-1000" width="7000" height="3000" fill="${AZ}"/>${[...Array(60)].map((_, k) => `<path d="M${-1000 + k * 80} -1000 V2000" stroke="#fff" stroke-width="1.5" opacity=".18"/><path d="M-2000 ${-1000 + k * 80} H5000" stroke="#fff" stroke-width="1.5" opacity=".18"/>`).join('')}`],
    [1, `<path id="caminho" d="M-200 800 H2400" stroke="#fff" stroke-width="6" stroke-dasharray="20 14"/>
      ${portao(0, iconeCel, 'CELULAR')}${portao(1, iconeConta, 'CONTA')}${portao(2, iconeSenha, 'SENHA')}${portao(3, iconeSinal, 'SINAL')}
      <g transform="translate(2280 0)"><rect x="-120" y="440" width="240" height="360" fill="#fff" ${S4}/><path d="M-140 440 L0 340 L140 440 Z" fill="${VD}" ${S4}/><rect x="-40" y="640" width="80" height="160" fill="${AZ2}"/><text x="0" y="420" text-anchor="middle" font-family="Mont" font-weight="900" font-size="28" fill="#fff">LOJA</text></g>
      ${pessoa('pj', { pele: PELES[4], roupa: VD, calca: TN, estilo: 'curto', cabelo: CAB[3], itemD: CEL_PIX })}
      ${pessoa('pv', { pele: PELES[2], roupa: AMm, calca: TN, saia: VD, velho: true, estilo: 'coque', oculos: true, itemD: `<g transform="rotate(180) translate(-34 -10)"><rect width="68" height="42" rx="5" fill="#f4e3b5" ${S4}/><rect x="28" y="-2" width="12" height="46" fill="none" stroke="${AM2}" stroke-width="5"/></g>` })}
      <g id="carimboDes" opacity="0"><g transform="rotate(-10)"><rect x="-330" y="-80" width="660" height="160" rx="16" fill="none" stroke="${AM}" stroke-width="14"/>${txt(0, 30, 92, AM, 'POR DESENHO', 'stroke-width="0"')}</g></g>`],
  ], [[fi(90) - .15, 900, 560, .85], [fi(91) + .2, 1100, 560, .78], [wt(92, 'celular') - .2, 600, 560, 1.0], [wt(92, 'sinal'), 1500, 560, .95], [ff(92), 1200, 540, .8], [fi(94), 1150, 540, .82], [fi(95) + .1, 1150, 540, .84]]);
}
function animaPortoes(t) {
  const gates = [wt(92, 'celular'), wt(92, 'conta'), wt(92, 'senha'), wt(92, 'sinal')];
  for (let k = 0; k < 4; k++) { const ac = p(t, fi(91) + .2 + k * .2, fi(91) + .5 + k * .2); op('luzP' + k, .3 + .7 * ac); }
  // o jovem passa por todos (cada cancela abre quando a fala cita o portão)
  const xj = (tt) => { let x = 140; gates.forEach((g, k) => { x = lerp(x, 500 + k * 420 + 120, eio(p(tt, g - .45, g + .1))); }); return lerp(x, 2280, eio(p(tt, gates[3] + .3, ff(92)))); };
  const x1 = xj(t), mv = Math.abs(xj(t + .05) - x1) > 1, a = andar(t, 1.2, 1);
  pose('pj', { x: x1, y: 800, s: .8, vira: 1, ...(mv ? { pE: a.pE, pD: a.pD, sob: a.sob, bE: a.bE } : { sob: resp(t, 1) }), bD: [-40, 120], pisca: pisca(t, 1), olhar: 6, op: 1 - p(t, ff(92), ff(92) + .3) });
  for (let k = 0; k < 4; k++) { const ab = p(t, gates[k] - .5, gates[k] - .2) * (1 - p(t, gates[k] + .3, gates[k] + .6));
    tr('cancela' + k, `rotate(${-ab * 80} ${500 + k * 420 - 48} 571)`); $('luzP' + k).setAttribute('fill', ab > 0 && ab < 1 ? VD : t > fi(91) ? AM : AZm); }
  // a senhora para no primeiro portão: não tem celular
  const v = p(t, wt(92, 'quem') - .4, wt(92, 'falta')), mv2 = v > 0 && v < 1, a2 = andar(t, .8, 3);
  pose('pv', { x: lerp(0, 370, eio(v)), y: 800, s: .8, vira: 1, ...(mv2 ? { pE: a2.pE, pD: a2.pD, sob: a2.sob, bE: a2.bE } : { sob: resp(t, 2) }), bD: [-14, 30], pisca: pisca(t, 2), olhar: 6, h: v >= 1 ? -8 : 0, boca: v >= 1 ? 'triste' : 'neutra', op: p(t, wt(92, 'quem') - .6, wt(92, 'quem') - .4) });
  const cb = p(t, fi(94) - .05, fi(94) + .15); op('carimboDes', cb > 0 ? 1 - p(t, ff(94) + .5, ff(94) + .8) : 0); tr('carimboDes', `translate(1150 330) scale(${lerp(2.4, 1, eo(cb))})`);
}
ANIMA.portoes = animaPortoes;
[0, 1, 2, 3].forEach((k) => som([wt(92, 'celular'), wt(92, 'conta'), wt(92, 'senha'), wt(92, 'sinal')][k] - .4, 'clique', .35)); som(fi(94) + .05, 'carimbo', .6);

/* 31. MEDO BRASILEIRO: a avó do envelope e o senhor sueco do lado de fora da loja */
{
  cena('medo', fi(95) - .15, fi(99) + .1, [
    [0, `${ceu('#dbe7f6')}<rect x="960" y="-2000" width="5000" height="5000" fill="#e3ebf7"/>${nuvem('md1', 300, 100, 1)}${nuvem('md2', 1500, 60, 1.1)}`],
    [.5, `<path d="M-1500 760 Q-200 300 900 520 V1600 H-1500 Z" fill="${VDm}" ${S4}/>${[...Array(10)].map((_, i) => casaMorro(-900 + i * 190, 720 - Math.sin(i / 10 * Math.PI) * 160, 140, 110, [AMc, VDc, AZc, '#fff', AMm][i % 5], i + 90)).join('')}
      ${[...Array(5)].map((_, i) => `<path d="M${1100 + i * 300} 760 V${400 + rnd(i) * 80} L${1250 + i * 300} ${330 + rnd(i) * 80} L${1400 + i * 300} ${400 + rnd(i) * 80} V760 Z" fill="${[AMm, '#fff', VDc, AMc, AZc][i]}" ${S4}/>`).join('')}`],
    [1, `${chao(960, '#cfd7e3')}<path d="M960 -2000 V2000" stroke="#fff" stroke-width="14"/>
      <g transform="translate(960 0)"><rect x="-320" y="360" width="640" height="600" fill="#fff" ${S4}/><rect x="-320" y="320" width="640" height="60" fill="${AZ}" ${S4}/>${txt(0, 364, 40, AM, 'LOJA', 'stroke-width="0"')}
        <rect x="-150" y="470" width="300" height="490" fill="#cfe6fb" ${S4}/><path d="M0 470 V960" stroke="${TN}" stroke-width="5"/><g transform="translate(0 560)"><rect x="-90" y="-36" width="180" height="72" rx="8" fill="#fff" ${S4}/><g transform="translate(-50 0) scale(.5)">${cartao(AZ2)}</g><g transform="translate(40 0)">${celIcone(.8)}</g></g></g>
      ${pessoa('mv1', { pele: PELES[2], roupa: AMm, calca: TN, saia: VD, velho: true, estilo: 'coque', oculos: true, sapato: AZ2, itemD: `<g transform="rotate(180) translate(-34 -10)"><rect width="68" height="42" rx="5" fill="#f4e3b5" ${S4}/><rect x="28" y="-2" width="12" height="46" fill="none" stroke="${AM2}" stroke-width="5"/></g>` })}
      ${pessoa('mv2', { pele: PELES[2], roupa: '#fff', casaco: AZ2, calca: TN, velho: true, estilo: 'careca', bigode: true, oculos: true, cachecol: VD, itemD: COROA_MAO })}
      ${pessoa('mv3', { pele: PELES[3], roupa: VD, calca: AZ2, estilo: 'cacheado', cabelo: CAB[0], itemD: CEL(AZ) })}
      <g id="flagBRm" transform="translate(120 200) scale(.8)">${bandeiraBR('mBRf')}</g><g id="flagSEm" transform="translate(1680 200) scale(.8)">${bandeiraSE('mSEf')}</g>
      ${balaoPensa('preocupa', `<g transform="scale(.8)">${txt(0, 20, 90, AZ, '?')}</g>`, 160, 130)}`],
  ], [[fi(95) - .15, 460, 600, 1.2], [fi(96) - .1, 440, 620, 1.25], [fi(97) + .2, 960, 560, .95], [fi(98) + .2, 960, 600, 1.0], [ff(98), 960, 640, 1.1], [fi(99) + .1, 960, 640, 1.12]]);
}
function animaMedo(t) {
  tr('md1', `translate(${300 + t * 10} 100)`); tr('md2', `translate(${1500 + t * 12} 60) scale(1.1)`);
  tr('flagBRm', `translate(120 200) scale(.8) skewY(${Math.sin(t * 4) * 4})`); tr('flagSEm', `translate(1680 200) scale(.8) skewY(${Math.sin(t * 4 + 1) * 4})`);
  // jovem brasileira preocupada com a avó (95), depois a avó vai até a porta e o senhor sueco também (97-98)
  const sai3 = p(t, fi(96) + .2, fi(96) + 1.2);
  pose('mv3', { x: lerp(620, -200, eio(sai3)), y: 1000, s: .9, vira: sai3 > 0 ? -1 : -1, bE: [4, 0], bD: [-36, 128], sob: resp(t, 3), pisca: pisca(t, 3), olhar: 6, h: 8, boca: 'triste', sobr: -.5, op: 1 - p(sai3, .7, 1) });
  pop('preocupa', t, wt(95, 'pessoa') - .3, 700, 420, 1, fi(96) + .3);
  const v1 = p(t, fi(97) - .4, ff(97) + .3), v2 = p(t, fi(97), ff(97) + .5), a1 = andar(t, .7, 1), a2 = andar(t, .7, 3);
  const fora = p(t, wt(98, 'fora') - .3, wt(98, 'fora') + .2);
  pose('mv1', { x: lerp(300, 600, eio(v1)), y: 1000, s: .9, vira: 1, ...(v1 > 0 && v1 < 1 ? { pE: a1.pE, pD: a1.pD, sob: a1.sob, bE: a1.bE } : { sob: resp(t, 1) }), bD: [-14, 30], pisca: pisca(t, 1), olhar: lerp(6, 3, fora), h: fora * -6, boca: fora > .5 ? 'triste' : 'neutra' });
  pose('mv2', { x: lerp(1700, 1320, eio(v2)), y: 1000, s: .9, vira: -1, ...(v2 > 0 && v2 < 1 ? { pE: a2.pE, pD: a2.pD, sob: a2.sob, bE: a2.bE } : { sob: resp(t, 2) }), bD: [-30, 50], pisca: pisca(t, 2), olhar: lerp(6, 3, fora), h: fora * -6, boca: fora > .5 ? 'triste' : 'neutra' });
}
ANIMA.medo = animaMedo;
TIT.push([wt(97, 'muito') - .1, ff(97) + .2, 'muito em comum']);
som(wt(95, 'pessoa') - .3, 'pop', .35); som(wt(98, 'fora'), 'porta', .3);
