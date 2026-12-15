/* 19. SWISH: entre as pessoas, sim; no caixa da loja, quase nada */
const swishLogo = (s = 1) => `<g transform="scale(${s})"><circle r="40" fill="#fff" ${S4}/><path d="M-22 -10 A24 24 0 0 1 18 -20" stroke="${AM2}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M22 10 A24 24 0 0 1 -18 20" stroke="${VD}" stroke-width="12" fill="none" stroke-linecap="round"/></g>`;
const telaApp = (id, nome, cor, logo, valor) => `<g id="${id}" opacity="0"><rect x="-150" y="-280" width="300" height="560" rx="44" fill="${TN}" ${S4}/><rect x="-128" y="-250" width="256" height="500" rx="22" fill="#fff"/>
  <rect x="-128" y="-250" width="256" height="90" rx="22" fill="${cor}"/>${txt(0, -192, 40, '#fff', nome, 'stroke-width="0"')}<g transform="translate(0 -70)">${logo}</g>
  ${txt(0, 50, 52, AZ, valor, 'stroke-width="0"')}<rect x="-90" y="120" width="180" height="64" rx="32" fill="${cor}" ${S4}/>${txt(0, 163, 28, '#fff', 'Enviar', 'stroke-width="0"')}</g>`;
const moedaKr = (id) => `<g id="${id}" opacity="0"><circle r="22" fill="${AM}" ${S4}/><text y="8" text-anchor="middle" font-family="Mont" font-weight="900" font-size="20" fill="${AZ}">kr</text></g>`;
{
  const fachadas = [...Array(16)].map((_, i) => { const x = -800 + i * 330, h = 520 + rnd(i * 7) * 220, c = [AMm, VDc, '#fff', AMc, AZc, VDm][i % 6];
    return `<rect x="${x}" y="${900 - h}" width="320" height="${h}" fill="${c}" ${S4}/><path d="M${x} ${900 - h} L${x + 160} ${830 - h} L${x + 320} ${900 - h} Z" fill="${[AZ2, VD2, AM2][i % 3]}" ${S4}/>
      ${[0, 1, 2, 3].map((j) => [0, 1, 2].map((q) => j * 120 + 140 < h - 200 ? `<rect x="${x + 40 + q * 92}" y="${940 - h + j * 120}" width="56" height="80" rx="26" fill="${AZ2}" opacity=".8" ${S4}/>` : '').join('')).join('')}`; }).join('');
  cena('swish', fi(45) - .15, fi(49) + .1, [
    [0, `${ceu('#d7e3f4')}${nuvem('wn1', 400, 60, 1)}${nuvem('wn2', 2200, 100, 1.2)}`],
    [.45, fachadas],
    [1, `${chao(900, '#eef2f8')}<rect x="-3000" y="900" width="12000" height="40" fill="#fff"/>
      ${[0, 1, 2, 3, 4].map((k) => poste(-100 + k * 1100, 900, 460)).join('')}
      <g transform="translate(600 900)"><rect x="-130" y="-140" width="260" height="20" fill="${AZ2}" ${S4}/><path d="M0 -120 V0 M-60 0 H60" stroke="${AZ2}" stroke-width="12"/>
        <g transform="translate(-60 -162)"><path d="M-16 0 H16 L12 22 H-12 Z" fill="#fff" ${S4}/></g><g transform="translate(60 -162)"><path d="M-16 0 H16 L12 22 H-12 Z" fill="#fff" ${S4}/></g>
        <path d="M-220 -380 H220 L180 -330 H-180 Z" fill="${VD}" ${S4}/><path d="M0 -330 V-140" stroke="${TN}" stroke-width="8"/></g>
      <g transform="translate(1720 900)"><path d="M-110 0 V-60 H110 V0" stroke="#7a5a3a" stroke-width="12" fill="none"/><rect x="-120" y="-120" width="240" height="70" rx="20" fill="${AM2}" ${S4}/><rect x="-130" y="-230" width="60" height="180" rx="24" fill="${AM2}" ${S4}/><rect x="70" y="-230" width="60" height="180" rx="24" fill="${AM2}" ${S4}/><rect x="-80" y="-260" width="160" height="160" rx="20" fill="${AMm}" ${S4}/>
        <g transform="translate(0 -320)"><rect x="-70" y="-30" width="140" height="56" rx="6" fill="#fff" ${S4}/>${txt(0, 10, 28, AZ, 'SÄLJES', 'stroke-width="0"')}</g></g>
      <g transform="translate(2840 900)"><rect x="-60" y="-110" width="120" height="110" fill="${AZ2}" ${S4}/><rect x="-66" y="-130" width="132" height="30" fill="${AM}" ${S4}/><path d="M0 -130 V0" stroke="${AM}" stroke-width="18"/><path d="M0 -130 q-40 -40 -50 0 M0 -130 q40 -40 50 0" stroke="${AM}" stroke-width="10" fill="none"/>
        ${[0, 1, 2].map((k) => `<g transform="translate(${-200 + k * 200} -540)"><path d="M0 0 L20 40 L40 0" fill="none" stroke="${[AM, VD, AZ2][k]}" stroke-width="6"/></g>`).join('')}</g>
      <g transform="translate(4000 0)"><rect x="-300" y="420" width="760" height="480" fill="#fff" ${S4}/><rect x="-300" y="380" width="760" height="60" fill="${AZ}" ${S4}/>${txt(80, 424, 40, AM, 'BUTIK', 'stroke-width="0"')}
        <rect x="-120" y="700" width="420" height="200" fill="${AZ2}" ${S4}/><g transform="translate(160 640)">${maquininha('mq2', .8)}</g></g>
      ${pessoa('sw0', { pele: PELES[2], roupa: AZm, casaco: AZ2, calca: TN, estilo: 'gorro', gorroCor: AM, cachecol: VD, itemD: CEL(AZ) })}
      ${pessoa('sw1', { pele: PELES[4], roupa: AM, casaco: VD2, calca: TN, estilo: 'longo', cabelo: '#e0b860', cachecol: AZm, itemD: CEL(AZ) })}
      ${pessoa('sw2', { pele: PELES[1], roupa: '#fff', casaco: AZ, calca: TN, estilo: 'careca', cabelo: CAB[2], barba: true, itemD: CEL(AZ) })}
      ${pessoa('sw3', { pele: PELES[0], roupa: AMm, casaco: VD, calca: AZ2, estilo: 'cacheado', cabelo: CAB[0], itemD: CEL(AZ) })}
      ${pessoa('sw4', { pele: PELES[5], roupa: VDm, calca: TN, estilo: 'coque', cabelo: CAB[3], cachecol: AM, itemD: CEL(AZ) })}
      ${pessoa('sw5', { pele: PELES[2], roupa: AZm, casaco: AZ2, calca: TN, estilo: 'curto', cabelo: '#c79a4a', oculos: true, itemD: CEL(AZ) })}
      ${pessoa('sw6', { pele: PELES[3], roupa: VD, calca: TN, estilo: 'longo', cabelo: '#e0b860', cracha: AM })}
      ${moedaKr('kr0')}${moedaKr('kr1')}${moedaKr('kr2')}${moedaKr('kr3')}
      <g id="swNo" opacity="0"><circle r="34" fill="#fff" ${S4}/><path d="M-14 -14 L14 14 M14 -14 L-14 14" stroke="${AZ}" stroke-width="9" stroke-linecap="round"/></g>`],
    [-1, `${telaApp('appSw', 'Swish', AZ2, swishLogo(1.3), '200 kr')}
      <g id="compara" opacity="0"><g transform="translate(-260 0) scale(.75)">${telaApp('cSw', 'Swish', AZ2, swishLogo(1.3), '200 kr').replace('opacity="0"', '')}</g>
        <g transform="translate(260 0) scale(.75)">${telaApp('cPx', 'PIX', VD, `<g><path d="M0 -40 L40 0 L0 40 L-40 0 Z" fill="${VD}" ${S4}/><path d="M0 -16 L16 0 L0 16 L-16 0 Z" fill="#fff"/></g>`, 'R$ 200').replace('opacity="0"', '')}</g>
        ${txt(0, 30, 130, AM, '≈')}</g>`],
  ], [[fi(45) - .15, 800, 600, 1.35], [fi(46) - .1, 620, 620, 1.2], [wt(46, 'móvel') - .1, 1720, 620, 1.2], [wt(46, 'vaquinha') - .1, 2840, 620, 1.2], [fi(47) + .3, 2900, 560, 1.0], [fi(48) + .2, 4100, 640, 1.2], [fi(49) + .1, 4140, 640, 1.26]]);
}
function animaSwish(t) {
  tr('wn1', `translate(${400 + t * 10} 60)`); tr('wn2', `translate(${2200 + t * 12} 100) scale(1.2)`);
  const app = p(t, fi(45) + .5, fi(45) + .85), appS = p(t, fi(46) - .3, fi(46));
  op('appSw', ss(app) * (1 - appS)); tr('appSw', `translate(1450 ${500 + (1 - eo(app)) * 400}) scale(${.9 * (1 - appS * .3)}) rotate(${(1 - eo(app)) * 10})`);
  const olha = (k, x, y, vira, s = .8, extra = {}) => pose('sw' + k, { x, y, s, vira, bE: [4, 0], bD: [-36 + Math.sin(t * 2 + k) * 4, 128], sob: resp(t, k), pisca: pisca(t, k), h: 8, olhar: 6, ...extra });
  olha(0, 900, 960, -1, .9); olha(1, 470, 960, 1); olha(2, 1580, 960, 1); olha(3, 1900, 960, -1); olha(4, 2700, 960, 1); olha(5, 3000, 960, -1);
  // moedas voam de um celular para o outro na palavra certa
  const voa = (id, t0, x0, x1, y = 690) => { const u = p(t, t0, t0 + .7); op(id, u > 0 && u < 1 ? 1 : 0); tr(id, `translate(${lerp(x0, x1, ss(u))} ${y - Math.sin(u * Math.PI) * 160}) scale(${1 + Math.sin(u * Math.PI) * .3})`); };
  voa('kr0', wt(46, 'amigo') - .1, 900 - 90, 470 + 90); voa('kr1', wt(46, 'móvel') - .1, 1580 + 90, 1900 - 90); voa('kr2', wt(46, 'vaquinha') - .1, 2700 + 90, 2840); voa('kr3', wt(46, 'vaquinha') + .3, 3000 - 90, 2840);
  const cp = p(t, fi(47) + .1, fi(47) + .45), cpS = p(t, ff(47), ff(47) + .3);
  op('compara', ss(cp) * (1 - cpS)); tr('compara', `translate(960 ${520 + (1 - eo(cp)) * 60}) scale(${cp ? .5 + .5 * back(cp) : 0})`);
  // no caixa: o cliente tenta o Swish, a moça aponta para a maquininha de cartão
  const ap = p(t, wt(48, 'menos') - .3, wt(48, 'menos') + .1);
  pose('sw6', { x: 4300, y: 760, s: .7, vira: -1, bE: [10, -30], bD: [lerp(-10, -80, eo(ap)), lerp(20, 10, eo(ap))], sob: resp(t, 6), pisca: pisca(t, 6), olhar: -6, h: -4, boca: ap > .5 ? 'fala' : 'sorri' });
  pop('swNo', t, wt(48, 'menos'), 3980, 560, 1, fi(49) + 1);
  op('mq2_w', p(t, wt(48, 'menos'), wt(48, 'menos') + .2) * (Math.sin(t * 16) > 0 ? 1 : .4));
  const anda = p(t, fi(48) - .3, fi(48) + .7), a = andar(t, 1, 4), mv = anda > 0 && anda < 1;
  pose('sw5', { x: lerp(3000, 3880, eio(anda)), y: 960, s: .8, vira: 1, bE: [4, 0], bD: mv ? a.bD : [-70, 100], ...(mv ? { pE: a.pE, pD: a.pD, sob: a.sob } : { sob: resp(t, 5) }), pisca: pisca(t, 5), olhar: 6, h: 4, boca: ap > .5 ? 'triste' : 'neutra' });
}
ANIMA.swish = animaSwish;
som(fi(45) + .5, 'whoosh', .4); [wt(46, 'amigo'), wt(46, 'móvel'), wt(46, 'vaquinha'), wt(46, 'vaquinha') + .4].forEach((x) => som(x + .5, 'moedas', .45));
som(fi(47) + .1, 'pop', .5); som(wt(48, 'menos'), 'erro', .35);

/* 20. RIKSBANK: a pesquisa sueca e os 100 quadrinhos */
{
  const cols = [...Array(8)].map((_, k) => `<g transform="translate(${280 + k * 130} 0)"><rect x="-26" y="380" width="52" height="420" fill="#f2f2ee" ${S4}/><rect x="-36" y="370" width="72" height="20" fill="#e2e2dc" ${S4}/><rect x="-36" y="790" width="72" height="20" fill="#e2e2dc" ${S4}/>
    <path d="M-12 400 V780 M12 400 V780" stroke="#d0d0c8" stroke-width="4"/></g>`).join('');
  const icone = (k, tipo) => tipo === 0 ? `<rect x="-16" y="-11" width="32" height="22" rx="4" fill="#fff"/><rect x="-11" y="-5" width="8" height="6" fill="${AM}"/>`
    : tipo === 1 ? `<rect x="-9" y="-16" width="18" height="32" rx="4" fill="#fff"/><rect x="-6" y="-12" width="12" height="20" fill="${VD}"/>` : tipo === 2 ? `<g transform="scale(.32)">${swishLogo()}</g>` : `<g transform="scale(.3)">${coroa('', 130, 66)}</g>`;
  const tipoDe = (k) => k < 61 ? 0 : k < 79 ? 1 : k < 81 ? 2 : k >= 95 ? 3 : -1;
  const grade = [...Array(100)].map((_, k) => { const x = (k % 10) * 56, y = Math.floor(k / 10) * 56, tp = tipoDe(k);
    return `<g transform="translate(${x + 25} ${y + 25})"><g id="rq${k}"><rect x="-25" y="-25" width="50" height="50" rx="8" fill="${AZc}" id="rqf${k}" ${S4.replace('4"', '3"')}/>${tp >= 0 ? `<g id="rqi${k}" opacity="0">${icone(k, tp)}</g>` : ''}</g></g>`; }).join('');
  cena('riksbank', fi(49) - .15, fi(57) + .1, [
    [0, `${ceu('#d7e3f4')}${nuvem('kn1', 300, 80, 1.1)}${nuvem('kn2', 2000, 40, 1)}${nuvem('kn3', 3600, 120, 1.2)}`],
    [.45, `${[...Array(12)].map((_, i) => `<rect x="${-600 + i * 420}" y="${900 - 380 - rnd(i) * 200}" width="380" height="${380 + rnd(i) * 200}" fill="${[AZc, AMc, VDc][i % 3]}" ${S4}/>`).join('')}`],
    [1, `${chao(900, '#e2e6ee')}<g><rect x="160" y="300" width="1060" height="520" fill="#e8e6df" ${S4}/><path d="M140 300 L690 120 L1240 300 Z" fill="#f2f2ee" ${S4}/><path d="M260 280 L690 150 L1120 280 Z" fill="none" stroke="#d0d0c8" stroke-width="6"/>
        <rect x="400" y="310" width="580" height="54" fill="${AZ}" ${S4}/>${txt(690, 351, 40, AM, 'RIKSBANK', 'stroke-width="0"')}${cols}
        ${[0, 1, 2].map((k) => `<rect x="${120 - k * 30}" y="${820 + k * 26}" width="${1140 + k * 60}" height="28" fill="#d8d6cf" ${S4}/>`).join('')}
        ${[260, 1120].map((x, k) => `<g transform="translate(${x} 300)"><path d="M0 0 V-260" stroke="${TN}" stroke-width="8"/><g id="kFlag${k}" transform="translate(0 -260)">${bandeiraSE('kSE' + k)}</g></g>`).join('')}</g>
      <g transform="translate(1900 0)"><rect x="-260" y="460" width="520" height="440" fill="#fff" ${S4}/><rect x="-260" y="420" width="520" height="60" fill="${VD}" ${S4}/>${txt(0, 463, 38, '#fff', 'BUTIK', 'stroke-width="0"')}
        <rect x="-200" y="520" width="200" height="380" fill="${AZc}" ${S4}/><rect x="40" y="520" width="180" height="200" fill="${AZc}" ${S4}/></g>
      ${pessoa('rk1', { pele: PELES[2], roupa: AZ2, casaco: AZ, calca: TN, estilo: 'coque', cabelo: '#e0b860', cracha: AM, itemE: PRANCHETA })}
      ${pessoa('rk2', { pele: PELES[4], roupa: AMm, casaco: VD2, calca: TN, estilo: 'curto', cabelo: CAB[3], cachecol: AZm, itemD: `<g transform="rotate(180) translate(-30 -10)"><rect x="0" y="0" width="60" height="70" rx="6" fill="${AMc}" ${S4}/><path d="M14 0 Q30 -24 46 0" stroke="${TN}" stroke-width="4" fill="none"/></g>` })}
      <g id="pergunta" opacity="0"><path d="M-200 -90 H200 Q230 -90 230 -60 V50 Q230 80 200 80 H40 L0 120 L-10 80 H-200 Q-230 80 -230 50 V-60 Q-230 -90 -200 -90 Z" fill="#fff" ${S4}/>
        <g transform="translate(-130 -6)">${cartao(AZ2, 90, 58)}</g><g transform="translate(0 -6)">${celIcone(1.2)}</g><g transform="translate(130 -6) scale(.8)">${coroa('', 110, 56)}</g>${txt(206, -54, 60, AM, '?')}</g>
      <g transform="translate(2900 350)"><rect x="-40" y="-40" width="640" height="640" rx="20" fill="#fff" ${S4}/><path d="M100 600 V700 M460 600 V700" stroke="${TN}" stroke-width="16"/>${grade}</g>`],
  ], [[fi(49) - .15, 700, 420, .95], [ff(49), 760, 480, 1.0], [fi(50) + .2, 1820, 640, 1.2], [ff(50) - .2, 1900, 640, 1.25], [fi(51) + .1, 3180, 560, 1.0], [fi(54), 3180, 580, 1.02], [fi(55) + .3, 3180, 600, 1.1], [fi(57) + .1, 3180, 600, 1.14]]);
}
function animaRiksbank(t) {
  [0, 1, 2].forEach((k) => tr('kn' + (k + 1), `translate(${[300, 2000, 3600][k] + t * 10} ${[80, 40, 120][k]}) scale(${[1.1, 1, 1.2][k]})`));
  [0, 1].forEach((k) => tr('kFlag' + k, `translate(0 -260) skewY(${Math.sin(t * 4 + k) * 5})`));
  const vem = p(t, fi(50) - .4, fi(50) + .6), a = andar(t, 1, 1), mv = vem > 0 && vem < 1;
  pose('rk1', { x: lerp(1300, 1700, eio(vem)), y: 960, s: .82, bE: [14, -96], bD: mv ? a.bD : [-40 + Math.sin(t * 3) * 6, 70], ...(mv ? { pE: a.pE, pD: a.pD, sob: a.sob } : { sob: resp(t, 1) }), pisca: pisca(t, 1), olhar: 6, boca: t > fi(50) && t < ff(50) && Math.sin(t * 14) > 0 ? 'fala' : 'neutra' });
  const sai = p(t, fi(50) - .6, fi(50) + .3), mv2 = sai > 0 && sai < 1, a2 = andar(t, 1, 3);
  pose('rk2', { x: lerp(1900, 2020, eio(sai)), y: 960, s: .82, vira: -1, bE: [4, 0], bD: mv2 ? a2.bD : [-6, 10], ...(mv2 ? { pE: a2.pE, pD: a2.pD, sob: a2.sob } : { sob: resp(t, 2) }), pisca: pisca(t, 2), olhar: 6, h: 6, sobr: p(t, fi(50) + .5, fi(50) + .8) * .7, op: sai > 0 ? 1 : 0 });
  pop('pergunta', t, wt(50, 'como') - .1, 1860, 380, .9, ff(50) + .1);
  const enche = (k0, k1, t0) => { for (let k = k0; k < k1; k++) { const u = p(t, t0 + (k - k0) * .025, t0 + (k - k0) * .025 + .2);
    if (u > 0) { $('rqf' + k).setAttribute('fill', [AZ2, VD, AM2, VDc][[0, 1, 2, 3][k < 61 ? 0 : k < 79 ? 1 : k < 81 ? 2 : 3]]); op('rqi' + k, u); } else { $('rqf' + k).setAttribute('fill', AZc); op('rqi' + k, 0); }
    tr('rq' + k, `scale(${u > 0 && u < 1 ? back(u) : 1})`); } };
  enche(0, 61, wt(51, '61') - .05); enche(61, 79, fi(52) + .1); enche(79, 81, fi(53) + .2);
  const cinco = p(t, fi(55) - .05, fi(55) + .3), apaga = p(t, fi(55) + .2, fi(55) + .6);
  for (let k = 95; k < 100; k++) { const u = p(t, fi(55) - .05 + (k - 95) * .08, fi(55) + .2 + (k - 95) * .08); $('rqf' + k).setAttribute('fill', u > 0 ? VDc : AZc); op('rqi' + k, u);
    tr('rq' + k, `scale(${u > 0 ? (u < 1 ? back(u) : 1) * (1 + Math.max(0, Math.sin((t - fi(56)) * 8)) * .18 * p(t, fi(56), fi(56) + .2) * (1 - p(t, ff(56), ff(56) + .2))) : 1})`); }
  for (let k = 0; k < 95; k++) op('rq' + k, 1 - apaga * .7);
  const piscaVazio = t > fi(54) && t < fi(55) ? (Math.sin(t * 10) > 0 ? 1 : .6) : 1; for (let k = 81; k < 95; k++) if (!apaga) op('rq' + k, piscaVazio);
}
ANIMA.riksbank = animaRiksbank;
TIT.push([wt(51, '61') - .1, ff(51) + .05, '61%', 'pagaram com cartão'], [fi(52) - .05, ff(52) + .05, '18%', 'com o celular'], [fi(53) - .05, ff(53) + .1, '2%', 'com o Swish'], [fi(55) - .1, ff(56) + .1, '5%', 'em dinheiro vivo']);
som(wt(51, '61'), 'clique', .3); som(fi(52) + .1, 'clique', .3); som(fi(53) + .2, 'pop', .4); for (let k = 0; k < 5; k++) som(fi(55) + k * .08, 'pop', .45); som(wt(50, 'como') - .1, 'pop', .45);

/* efeitos que faltavam no primeiro minuto (análise do Haiku) */
som(fi(1) - .25, 'clique', .3); [['CPF'], ['celular'], ['e-mail'], ['aleatória']].forEach(([w]) => som(wt(10, w), 'clique', .3));
som(wt(8, '1'), 'chaves', .3); som(wt(12, '35'), 'moedas', .35); som(fi(16) - .05, 'carimbo', .6); som(wt(17, 'dois'), 'bip', .35); som(wt(17, 'usuário'), 'bip', .35);
