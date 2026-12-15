/* 32. SERVIDOR: o problema que não escolhe idade; o sistema cai (99–101) */
const rack = (k) => `<g transform="translate(${1330 + k * 180} 300)"><rect x="0" y="0" width="140" height="480" rx="8" fill="${TN}" ${S4}/>
  ${[...Array(8)].map((_, j) => `<rect x="12" y="${16 + j * 56}" width="116" height="44" rx="4" fill="#2d3b55"/><path d="M24 ${38 + j * 56} H66" stroke="#4a5a78" stroke-width="5"/>`).join('')}
  <g id="rkG${k}">${[...Array(8)].map((_, j) => `<circle cx="${90 + (j % 2) * 16}" cy="${38 + j * 56}" r="6" fill="${VD}"/>`).join('')}</g>
  <g id="rkR${k}" opacity="0">${[...Array(8)].map((_, j) => `<circle cx="${90 + (j % 2) * 16}" cy="${38 + j * 56}" r="8" fill="${AM}"/>`).join('')}</g></g>`;
const alerta = (s = 1) => `<g transform="scale(${s})"><path d="M0 -62 L58 40 H-58 Z" fill="${AM}" ${S4}/>${txt(0, 28, 70, TN, '!', 'stroke-width="0"')}</g>`;
const iconeFalha = `<g>${[...Array(8)].map((_, k) => `<rect x="-11" y="-52" width="22" height="22" rx="3" fill="#fff" transform="rotate(${k * 45})"/>`).join('')}<circle r="38" fill="#fff"/><circle r="15" fill="${AZ2}"/>
  <path d="M-6 -44 L6 -18 L-8 2 L8 26 L-2 46" fill="none" stroke="${AZ2}" stroke-width="7" stroke-linejoin="round"/></g>`;
const iconeApagao = `<g><path d="M10 -56 L-30 6 H-2 L-14 56 L30 -8 H2 Z" fill="${AM}" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></g>`;
const iconeHacker = `<g><path d="M-44 50 Q-48 -54 0 -56 Q48 -54 44 50 Z" fill="${TN}" stroke="#fff" stroke-width="4"/><ellipse cy="4" rx="26" ry="30" fill="#0c1426"/>
  <circle cx="-10" cy="-2" r="5" fill="${VD}"/><circle cx="10" cy="-2" r="5" fill="${VD}"/></g>`;
{
  const hud = (k, x, icone, nome) => `<g id="svH${k}" opacity="0"><circle r="84" fill="${AZ2}" ${S4}/><circle r="72" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/>${icone}
    <g transform="translate(0 128)"><rect x="-120" y="-36" width="240" height="56" rx="28" fill="#fff" ${S4}/>${txt(0, 6, 36, AZ, nome, 'stroke-width="0"')}</g></g>`;
  cena('servidor', fi(99) - .15, fi(102) + .1, [
    [0, `<rect x="-3000" y="-2000" width="12000" height="5000" fill="#e9eef6"/>`],
    [.6, `<rect x="-3000" y="-400" width="12000" height="1300" fill="#eef2f8"/><path d="M-3000 160 H9000" stroke="${AZc}" stroke-width="40"/>
      <g transform="translate(420 300)"><circle r="62" fill="#fff" ${S4}/><path d="M0 0 V-40 M0 0 L28 14" stroke="${TN}" stroke-width="7" stroke-linecap="round"/></g>
      <g transform="translate(-240 260)"><rect x="-150" y="-110" width="300" height="220" rx="12" fill="#fff" ${S4}/><g transform="translate(-60 -10) scale(.9)">${cartao(AZ2)}</g><g transform="translate(70 -10)">${celIcone(1.3)}</g>
        <path d="M-110 74 H110" stroke="${VD}" stroke-width="12" stroke-linecap="round"/></g>
      <rect x="1270" y="230" width="640" height="600" rx="10" fill="#14213a" stroke="${TN}" stroke-width="10"/>${[0, 1, 2].map(rack).join('')}
      <path d="M1290 250 L1500 250 L1290 520 Z M1600 250 H1660 L1290 760 V680 Z" fill="#fff" opacity=".10"/>
      <rect x="1440" y="190" width="300" height="56" rx="10" fill="${AZ}" ${S4}/>${txt(1590, 230, 32, '#fff', 'SISTEMA', 'stroke-width="0"')}
      <g id="svWarn" opacity="0">${alerta(1.3)}</g>`],
    [1, `${chao(880, '#d6cfc0')}${[...Array(30)].map((_, k) => `<path d="M${-1500 + k * 160} 880 L${-1900 + k * 200} 1600" stroke="#c4bba8" stroke-width="3"/>`).join('')}
      ${pessoa('sv0', { pele: PELES[1], roupa: AM, calca: TN, estilo: 'cacheado', cabelo: CAB[0], avental: VD, cracha: AZ2 })}
      <rect x="740" y="650" width="420" height="230" fill="${AZ2}" ${S4}/><rect x="720" y="628" width="460" height="34" rx="6" fill="#fff" ${S4}/>
      ${[0, 1, 2].map((k) => `<rect x="${770 + k * 130}" y="690" width="110" height="160" rx="6" fill="none" stroke="#fff" stroke-width="4" opacity=".35"/>`).join('')}
      <g transform="translate(860 560) scale(1.05)">${maquininha('svq')}</g><g id="svErr" opacity="0">${alerta(.9)}</g>
      ${pessoa('sv1', { pele: PELES[4], roupa: VD, calca: AZ2, estilo: 'bone', bone: AM, sapato: '#fff', itemD: CEL(AZ) })}
      ${pessoa('sv2', { pele: PELES[0], roupa: AMm, casaco: AZ2, calca: TN, estilo: 'longo', cabelo: CAB[1], bolsa: VD, itemD: CARTAO_MAO })}
      ${pessoa('sv3', { pele: PELES[2], roupa: '#fff', casaco: VD2, calca: TN, velho: true, estilo: 'careca', bigode: true, oculos: true, itemD: CARTAO_MAO })}`],
    [-1, `<g transform="translate(560 250)">${hud(0, 0, iconeFalha, 'FALHA')}</g><g transform="translate(960 250)">${hud(1, 0, iconeApagao, 'APAGÃO')}</g><g transform="translate(1360 250)">${hud(2, 0, iconeHacker, 'HACKER')}</g>`],
  ], [[fi(99) - .15, 700, 600, 1.05], [wt(99, 'idade') - .3, 620, 620, 1.15], [fi(100), 1150, 560, 1.0], [wt(100, 'cair') + .2, 1250, 540, 1.12], [fi(101) + .2, 960, 580, .92], [ff(101) + .2, 940, 590, .95], [fi(102) + .1, 940, 590, .96]]);
}
function animaServidor(t) {
  const cai = wt(100, 'cair');
  for (let k = 0; k < 3; k++) {
    op('rkG' + k, t < cai ? (Math.sin(t * 9 + k * 2) > -.3 ? 1 : .35) : 0);
    op('rkR' + k, t >= cai ? (Math.sin(t * 7 + k) > 0 ? 1 : .3) : 0);
  }
  const w = p(t, cai, cai + .35); op('svWarn', ss(cl(w * 2))); tr('svWarn', `translate(1590 560) scale(${w ? back(w) : 0})`);
  pop('svErr', t, cai + .1, 860, 430, 1);
  $('svq_t').textContent = t >= cai ? 'ERRO' : 'APROXIME';
  // fila: três idades entram e esperam
  const ini = fi(99) - .3, ag = (t >= cai);
  [[3, 230, 0], [2, 450, .35], [1, 660, .7]].forEach(([k, x1, d]) => {
    const c = chega(t, ini + d - .5, ini + d + 1.1, x1 - 700, x1, k);
    const olha = p(t, wt(99, 'escolhe') + (3 - k) * .12, wt(99, 'idade') + .1);
    pose('sv' + k, { s: .9, y: 880, ...c, vira: 1, bD: k === 1 ? [-36, 128] : [-24, 70], pisca: pisca(t, k), olhar: lerp(6, 0, olha) * (1 - p(t, cai - .3, cai)), boca: ag ? 'o' : 'neutra', h: ag ? (k % 2 ? -6 : 6) : 0, sob: c.sob ?? resp(t, k) });
  });
  pose('sv0', { x: 1010, y: 860, s: .86, vira: -1, bE: [-10, -40], bD: ag ? [-60, 40] : [8, 60], sob: resp(t, 5), pisca: pisca(t, 5), olhar: 6, boca: ag ? 'triste' : 'sorri' });
  const ws = [wt(101, 'Falha'), wt(101, 'apagão'), wt(101, 'hacker')], sai = p(t, ff(101) + .15, ff(101) + .45);
  ws.forEach((w0, k) => { const a = p(t, w0 - .15, w0 + .2); op('svH' + k, ss(cl(a * 2)) * (1 - sai)); tr('svH' + k, `scale(${a ? back(a) * (1 - sai * .3) : 0}) rotate(${(1 - eo(a)) * -12})`); });
}
ANIMA.servidor = animaServidor;
som(wt(100, 'cair'), 'erro', .4); [wt(101, 'Falha'), wt(101, 'apagão'), wt(101, 'hacker')].forEach((w0) => som(w0 - .12, 'pop', .3));

/* 33. BAIRRO SEM LUZ: todo mundo no cartão e no celular, a energia acaba, ninguém paga (102–103) */
{
  const pre = (lit) => [...Array(9)].map((_, i) => predio(-700 + i * 360, 820, 300, 280 + rnd(i + 140) * 260, lit ? [AZc, '#fff', VDc][i % 3] : ['#7d8aa6', '#8f9ab3', '#76879a'][i % 3], lit ? AMc : '#4a5878', i + 140, lit ? .25 : 1)).join('');
  cena('bairro', fi(102) - .15, fi(104) + .1, [
    [0, `<defs><linearGradient id="gBai" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${AZ2}"/><stop offset=".75" stop-color="${AMm}"/></linearGradient></defs>
      <rect x="-3000" y="-2000" width="12000" height="3200" fill="url(#gBai)"/><circle cx="1500" cy="560" r="80" fill="${AMc}" opacity=".9"/>
      <g id="baiEst" opacity="0">${[...Array(40)].map((_, k) => `<circle cx="${-600 + rnd(k + 300) * 4200}" cy="${-300 + rnd(k + 400) * 600}" r="${2 + rnd(k + 500) * 3}" fill="#fff"/>`).join('')}</g>`],
    [.4, `${pre(false)}${[0, 1, 2].map((g) => `<g id="baiL${g}">${[...Array(9)].map((_, i) => i % 3 === g ? predio(-700 + i * 360, 820, 300, 280 + rnd(i + 140) * 260, [AZc, '#fff', VDc][i % 3], AMc, i + 140, .25) : '').join('')}</g>`).join('')}`],
    [1, `${chao(900, '#8d95a8')}<rect x="-3000" y="900" width="12000" height="60" fill="#b9bfcc"/><path d="M-3000 960 H9000" stroke="${TN}" stroke-width="4"/>
      ${[...Array(20)].map((_, k) => `<rect x="${-1400 + k * 300}" y="1020" width="140" height="14" fill="#fff" opacity=".7"/>`).join('')}
      ${poste(180, 920, 460)}${poste(1420, 920, 460)}<path id="baiC0" d="M215 ${920 - 486} L120 920 H420 Z" fill="${AMc}" opacity=".35"/><path id="baiC1" d="M1455 ${920 - 486} L1360 920 H1660 Z" fill="${AMc}" opacity=".35"/>
      <g transform="translate(800 0)"><rect x="-330" y="380" width="660" height="540" fill="#fff" ${S4}/><rect x="-330" y="330" width="660" height="70" fill="${VD}" ${S4}/>${txt(0, 380, 44, AM, 'PADARIA', 'stroke-width="0"')}
        ${[...Array(8)].map((_, k) => `<path d="M${-330 + k * 82.5} 400 h82.5 l-10 60 h-62.5 Z" fill="${k % 2 ? AM : '#fff'}" ${S4}/>`).join('')}
        <rect id="baiVit" x="-280" y="480" width="560" height="200" fill="${AMc}" ${S4}/><rect id="baiVitE" x="-280" y="480" width="560" height="200" fill="#3d4a66" opacity="0"/>
        ${[0, 1, 2, 3].map((k) => `<circle cx="${-200 + k * 130}" cy="560" r="34" fill="#d9a35a" ${S4}/>`).join('')}</g>
      ${pessoa('bp0', { pele: PELES[5], roupa: '#fff', calca: TN, estilo: 'gorro', gorroCor: '#fff', avental: AZ2 })}
      <g transform="translate(800 0)"><rect x="-230" y="700" width="460" height="220" fill="${AZ2}" ${S4}/><rect x="-250" y="680" width="500" height="30" rx="6" fill="#fff" ${S4}/></g>
      <g transform="translate(940 620)">${maquininha('baq')}</g>
      ${pessoa('bp1', { pele: PELES[2], roupa: AZm, calca: TN, estilo: 'curto', cabelo: CAB[3], sapato: VD, itemD: CARTAO_MAO })}
      ${pessoa('bp2', { pele: PELES[3], roupa: AM, calca: AZ2, estilo: 'cacheado', cabelo: CAB[2], itemD: CEL(AZ) })}
      <g transform="translate(2450 0)"><rect x="-300" y="440" width="600" height="480" fill="${AMc}" ${S4}/><path d="M-340 450 L0 230 L340 450 Z" fill="${AZ2}" ${S4}/>
        <rect x="-220" y="540" width="190" height="180" fill="#cfe6fb" ${S4}/><rect id="baiJan" x="-220" y="540" width="190" height="180" fill="${AMc}" ${S4}/><path d="M-125 540 V720 M-220 630 H-30" stroke="#fff" stroke-width="8"/>
        <rect x="60" y="600" width="130" height="320" fill="${AZ}" ${S4}/><circle cx="170" cy="770" r="8" fill="${AM}"/>
        <path d="M280 920 V300" stroke="#7a5a3a" stroke-width="10"/><g id="baiFlag" transform="translate(284 300) scale(.7)">${bandeiraSE('baiSE')}</g></g>
      ${pessoa('bp3', { pele: PELES[4], roupa: VD, casaco: AZ2, calca: TN, estilo: 'longo', cabelo: '#e0b860', cachecol: AM })}
      <rect id="baiNoite" x="-3000" y="-2000" width="12000" height="5000" fill="#0c1a3a" opacity="0"/>
      ${balaoPensa('baiPensa', `<g transform="translate(-50 0)"><path d="M-26 10 Q-40 -10 -30 -32 Q-16 -54 6 -50 Q30 -46 32 -20 Q32 0 18 12 V26 H-14 Z" fill="#9aa3b5" ${S4}/><rect x="-12" y="26" width="30" height="16" rx="4" fill="${TN}"/></g>
        <g transform="translate(60 0) scale(.55)">${maquininha('baqP')}</g>`, 280, 170)}`],
  ], [[fi(102) - .15, 760, 600, 1.15], [wt(102, 'cartão'), 820, 610, 1.22], [wt(102, 'celular'), 780, 610, 1.18], [wt(102, 'energia') - .2, 960, 540, .88], [wt(102, 'ninguém'), 860, 600, 1.08], [ff(102) - .1, 900, 590, 1.05], [fi(103) + .9, 2350, 560, 1.12], [fi(104) + .1, 2380, 560, 1.15]]);
}
function animaBairro(t) {
  const ac = wt(102, 'acaba'), tap1 = wt(102, 'cartão'), tap2 = wt(102, 'celular');
  [0, 1, 2].forEach((k) => op('baiL' + k, 1 - p(t, ac - .05 + k * .18, ac + .05 + k * .18)));
  const esc = p(t, ac, ac + .6); op('baiNoite', esc * .42); op('baiEst', esc); op('baiC0', .35 * (1 - p(t, ac + .1, ac + .15))); op('baiC1', .35 * (1 - p(t, ac + .25, ac + .3)));
  op('baiVitE', esc * .9); op('baiJan', 1 - p(t, ac + .4, ac + .5));
  const ok = (t > tap1 + .2 && t < tap1 + 1) || (t > tap2 + .2 && t < ac); op('baq_ok', ok ? 1 : 0); op('baq_w', 0);
  $('baq_t').textContent = t >= ac ? 'ERRO' : ok ? 'APROVADO' : 'APROXIME'; $('baqP_t').textContent = 'ERRO';
  // cliente 1 aproxima o cartão; cliente 2 o celular
  const b1 = eio(p(t, tap1 - .5, tap1)) * (1 - eio(p(t, tap1 + .7, tap1 + 1.1))), sai1 = p(t, tap1 + 1, tap1 + 1.8), a1 = andar(t, 1, 1);
  pose('bp1', { x: lerp(560, 300, eio(sai1)), y: 920, s: .9, vira: sai1 > 0 && sai1 < 1 ? -1 : 1, ...(sai1 > 0 && sai1 < 1 ? { pE: a1.pE, pD: a1.pD, sob: a1.sob } : { sob: resp(t, 1) }), bD: [lerp(-20, -64, b1), lerp(60, 96, b1)], bE: [-6, -20], pisca: pisca(t, 1), olhar: 6, boca: t > tap1 + .3 && t < ac ? 'sorri' : t > ac ? 'o' : 'neutra', h: t > wt(102, 'ninguém') ? 8 : 0 });
  const vem2 = p(t, tap1 + 1, tap1 + 1.8), b2 = eio(p(t, tap2 - .5, tap2)), a2 = andar(t, 1, 2);
  pose('bp2', { x: lerp(330, 600, eio(vem2)), y: 930, s: .9, vira: 1, ...(vem2 > 0 && vem2 < 1 ? { pE: a2.pE, pD: a2.pD, sob: a2.sob } : { sob: resp(t, 2) }), bD: [lerp(-36, -70, b2), lerp(128, 100, b2)], bE: [-6, -20], pisca: pisca(t, 2), olhar: 6, boca: t > ac ? 'o' : 'neutra', h: t > wt(102, 'ninguém') ? -8 : 0 });
  pose('bp0', { x: 760, y: 900, s: .86, vira: 1, bE: [-10, -40], bD: t > wt(102, 'ninguém') ? [-120, 60] : [8, 50], sob: resp(t, 3), pisca: pisca(t, 3), olhar: 6, boca: t > ac ? 'triste' : 'sorri' });
  // a sueca na porta de casa pensa nisso
  pose('bp3', { x: 2575, y: 920, s: .88, vira: -1, bE: [-10, -60], bD: [-110, 150], sob: resp(t, 4), pisca: pisca(t, 4), olhar: 6, h: 6, boca: 'reta' });
  tr('baiFlag', `translate(2734 300) scale(.7) skewY(${Math.sin(t * 3.5) * 4})`);
  pop('baiPensa', t, fi(103) + .7, 2400, 300, 1.1);
}
ANIMA.bairro = animaBairro;
som(wt(102, 'cartão') + .1, 'bip', .3); som(wt(102, 'celular') + .1, 'bip', .3); som(wt(102, 'acaba'), 'clique', .45); som(wt(102, 'ninguém'), 'erro', .3); som(ff(102), 'whoosh', .25);

/* 34. CORREIO: novembro de 2024, o folheto entra em cada caixa de correio (104) */
const folhetoCapa = (w = 120, h = 160) => `<g><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="4" fill="#fff" ${S4}/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h * .55}" fill="${AM}"/>
  <text x="0" y="${-h * .28}" text-anchor="middle" font-family="Mont" font-weight="900" font-size="${w * .11}" fill="${AZ}"><tspan x="0">OM KRISEN</tspan><tspan x="0" dy="${w * .13}">ELLER KRIGET</tspan><tspan x="0" dy="${w * .13}">KOMMER</tspan></text>
  <rect x="${-w / 2 + w * .1}" y="${h * .12}" width="${w * .8}" height="${h * .06}" fill="${AZc}"/><rect x="${-w / 2 + w * .1}" y="${h * .24}" width="${w * .6}" height="${h * .06}" fill="${AZc}"/></g>`;
{
  const caixa = (k, x) => `<g transform="translate(${x} 0)"><path d="M0 900 V700" stroke="#7a5a3a" stroke-width="14"/><rect x="-60" y="610" width="120" height="96" rx="12" fill="${AZ2}" ${S4}/><path d="M-40 640 H40" stroke="${TN}" stroke-width="8"/>
    <g id="coF${k}" opacity="0" transform="translate(0 630)"><g transform="scale(.32)">${folhetoCapa()}</g></g></g>`;
  cena('correio', fi(104) - .15, fi(105) + .1, [
    [0, `${ceu('#dbe7f6')}${nuvem('co1n', 200, 110, 1)}${nuvem('co2n', 1500, 70, 1.1)}${nuvem('co3n', 2800, 130, .9)}`],
    [.5, `<path d="M-2000 760 Q0 600 1500 700 T5000 680 V1600 H-2000 Z" fill="#e8eef6" ${S4}/>${[...Array(12)].map((_, i) => `<g transform="translate(${-900 + i * 420} 700)"><rect x="-90" y="-120" width="180" height="120" fill="${[AMc, '#fff', AZc, VDc][i % 4]}" ${S4}/><path d="M-110 -116 L0 -200 L110 -116 Z" fill="${[AZ2, VD2, AZ2, TN][i % 4]}" ${S4}/><rect x="-60" y="-90" width="44" height="40" fill="#cfe6fb" ${S4}/><rect x="20" y="-70" width="40" height="70" fill="${AZ}" ${S4}/></g>`).join('')}
      ${[...Array(10)].map((_, i) => `<path d="M${-700 + i * 480} 720 l40 -140 l40 140 Z" fill="${VD2}" ${S4}/>`).join('')}`],
    [1, `${chao(900, VDm)}<rect x="-3000" y="900" width="12000" height="50" fill="#d8d2c4"/>${[...Array(70)].map((_, k) => `<rect x="${-1500 + k * 80}" y="760" width="18" height="140" rx="6" fill="#fff" ${S4}/>`).join('')}<path d="M-1500 800 H4100 M-1500 860 H4100" stroke="#fff" stroke-width="10"/>
      ${[0, 1, 2, 3, 4].map((k) => caixa(k, 340 + k * 560)).join('')}
      ${pessoa('coC', { pele: PELES[1], roupa: AZ2, calca: TN, estilo: 'bone', bone: AM, bolsa: AM, sapato: TN, itemD: `<g id="coMao"><g transform="rotate(180) translate(0 -30) scale(.4)">${folhetoCapa()}</g></g>` })}
      ${[1, 2, 3, 4].map((k) => `<g id="coV${k}" opacity="0"><g transform="scale(.32)">${folhetoCapa()}</g></g>`).join('')}`],
  ], [[fi(104) - .15, 300, 560, 1.15], [wt(104, 'governo'), 280, 600, 1.25], [wt(104, 'folheto') + .1, 330, 620, 1.4], [wt(104, 'casa') + .2, 1200, 560, .8], [fi(105) + .1, 1250, 560, .78]]);
}
function animaCorreio(t) {
  [['co1n', 200, 110, 1], ['co2n', 1500, 70, 1.1], ['co3n', 2800, 130, .9]].forEach(([id, x, y, s], k) => tr(id, `translate(${x + t * (8 + k * 3)} ${y}) scale(${s})`));
  const c = chega(t, fi(104) - .2, wt(104, 'mandou') - .1, -500, 210, 2);
  const ins = eio(p(t, wt(104, 'mandou') - .1, wt(104, 'folheto'))) * (1 - eio(p(t, wt(104, 'folheto') + .3, wt(104, 'folheto') + .7)));
  pose('coC', { s: .9, y: 900, ...c, vira: 1, bD: [lerp(-14, -80, ins), lerp(40, 70, ins)], bE: [-6, -20], sob: c.sob ?? resp(t, 2), pisca: pisca(t, 2), olhar: 6, boca: 'sorri' });
  const dentro = t > wt(104, 'folheto') + .1; op('coMao', dentro ? 0 : 1);
  op('coF0', dentro ? 1 : 0);
  // outros folhetos voam até as outras caixas
  [1, 2, 3, 4].forEach((k) => { const t0 = wt(104, 'pra') + (k - 1) * .2, u = p(t, t0, t0 + .55), x1 = 340 + k * 560;
    op('coV' + k, u > 0 && u < 1 ? 1 : 0); op('coF' + k, u >= 1 ? 1 : 0);
    tr('coV' + k, `translate(${lerp(x1 - 300, x1, eo(u))} ${lerp(200, 630, u) - Math.sin(u * Math.PI) * 120}) rotate(${(1 - u) * 160})`); });
}
ANIMA.correio = animaCorreio;
TIT.push([wt(104, 'novembro') - .1, ff(104) + .1, 'nov. 2024', 'o governo sueco manda um folheto para cada casa']);
som(wt(104, 'folheto'), 'papel', .3); [1, 3].forEach((k) => som(wt(104, 'pra') + (k - 1) * .2 + .5, 'clique', .12));

/* 35. COZINHA SUECA: o folheto, a recomendação das mil coroas, a gaveta e a geladeira (105–111) */
const iconesFolheto = [
  `<g><rect x="-18" y="-40" width="36" height="74" rx="10" fill="${AZc}" ${S4}/><rect x="-10" y="-52" width="20" height="14" fill="${AZ2}" ${S4}/><path d="M-18 0 H18" stroke="${AZ2}" stroke-width="4"/></g>`,
  `<g><rect x="-14" y="-10" width="28" height="50" rx="5" fill="${TN}" ${S4}/><path d="M-24 -40 H24 L14 -10 H-14 Z" fill="${AZ2}" ${S4}/><path d="M-30 -48 L-50 -70 M0 -50 V-76 M30 -48 L50 -70" stroke="${AM}" stroke-width="6" stroke-linecap="round"/></g>`,
  `<g><rect x="-44" y="-26" width="88" height="56" rx="8" fill="${VD}" ${S4}/><circle cx="-16" cy="2" r="16" fill="#fff" ${S4}/><rect x="10" y="-12" width="24" height="8" fill="#fff"/><rect x="10" y="4" width="24" height="8" fill="#fff"/><path d="M20 -26 L36 -52" stroke="${TN}" stroke-width="5"/></g>`,
  `<g>${[0, 1, 2].map((k) => `<g transform="translate(${-30 + k * 30} ${k === 1 ? -26 : 8})"><rect x="-16" y="-20" width="32" height="40" rx="4" fill="#cfd3da" ${S4}/><rect x="-16" y="-8" width="32" height="16" fill="${AM}"/></g>`).join('')}</g>`,
  `<g><path d="M-46 -30 H46 V30 H-46 Z" fill="${AZm}" ${S4}/><path d="M-46 -10 H46 M-46 10 H46" stroke="#fff" stroke-width="5"/><path d="M-46 30 Q-30 42 -14 30" fill="${AZm}" ${S4}/></g>`,
  `<g><g transform="translate(-6 -8) rotate(-8) scale(.62)">${coroa('100')}</g><g transform="translate(8 10) rotate(6) scale(.62)">${coroa('100')}</g></g>`,
];
{
  const notas = [...Array(10)].map((_, k) => `<g id="czN${k}" opacity="0"><g transform="scale(.7)">${coroa('100')}</g></g>`).join('');
  const cabecas = [...Array(20)].map((_, k) => `<g transform="translate(${(k % 10) * 84} ${Math.floor(k / 10) * 120})"><path d="M-30 52 Q-30 16 0 16 Q30 16 30 52 Z" fill="${k === 7 ? AM : '#c6ccd8'}" stroke="${TN}" stroke-width="3"/><circle cy="-6" r="22" fill="${k === 7 ? PELES[2] : '#dde1ea'}" stroke="${TN}" stroke-width="3"/>
    ${k === 7 ? `<g transform="translate(30 34) scale(.32)">${coroa('100')}</g>` : `<g transform="translate(30 34) scale(.32)">${cartao(AZm)}</g>`}</g>`).join('');
  cena('cozinha', fi(105) - .15, fi(112) + .1, [
    [0, `<rect x="-3000" y="-2000" width="12000" height="5000" fill="#f1ede3"/>`],
    [1, `<rect x="-3000" y="-400" width="12000" height="1300" fill="#f4f0e6"/>${[...Array(60)].map((_, k) => `<path d="M${-1500 + k * 90} -400 V880" stroke="#e8e2d2" stroke-width="30"/>`).join('')}
      <path d="M-3000 860 H9000" stroke="${TN}" stroke-width="5"/>${chao(880, '#c9a77a')}${[...Array(40)].map((_, k) => `<path d="M${-1500 + k * 140} 880 V1600" stroke="#b38f62" stroke-width="4"/>`).join('')}
      <g transform="translate(1500 0)"><rect x="-230" y="170" width="460" height="330" fill="${AZc}" stroke="#fff" stroke-width="22"/><path d="M-220 420 Q-60 330 80 400 T220 380 V490 H-220 Z" fill="#fff"/>
        ${[0, 1, 2].map((k) => `<path d="M${-150 + k * 140} 420 l34 -110 l34 110 Z" fill="${VD2}"/><path d="M${-136 + k * 140} 372 l20 -54 l20 54 Z" fill="#fff" opacity=".8"/>`).join('')}
        <g id="czNeve">${[...Array(16)].map((_, k) => `<circle cx="${-210 + rnd(k + 600) * 420}" cy="${190 + rnd(k + 700) * 290}" r="5" fill="#fff"/>`).join('')}</g><path d="M0 170 V500 M-230 335 H230" stroke="#fff" stroke-width="12"/></g>
      <g transform="translate(-260 0)"><rect x="-520" y="620" width="680" height="260" fill="${AZ2}" ${S4}/><rect x="-540" y="596" width="720" height="34" rx="6" fill="#fff" ${S4}/>${[0, 1, 2, 3].map((k) => `<rect x="${-500 + k * 168}" y="650" width="150" height="200" rx="6" fill="none" stroke="#fff" stroke-width="4" opacity=".5"/><circle cx="${-430 + k * 168}" cy="680" r="7" fill="${AM}"/>`).join('')}
        <rect x="-520" y="200" width="680" height="200" fill="${AZ2}" ${S4}/><path d="M-180 200 V400" stroke="#fff" stroke-width="4" opacity=".5"/><g transform="translate(-60 560)"><path d="M-40 34 H40 L30 -10 H-30 Z" fill="${AM}" ${S4}/><path d="M30 0 Q56 0 46 24" fill="none" stroke="${TN}" stroke-width="5"/></g>
        <g transform="translate(-380 580)"><rect x="-30" y="-20" width="60" height="36" rx="6" fill="#fff" ${S4}/><path d="M0 -20 V-60 H40" fill="none" stroke="#c9c9c9" stroke-width="10"/></g></g>
      <g transform="translate(320 0)"><rect x="-90" y="440" width="180" height="440" fill="${VD2}" ${S4}/><circle cx="60" cy="680" r="9" fill="${AM}"/><rect id="czPortaA" x="-90" y="440" width="180" height="440" fill="#0c1a3a" opacity="0"/></g>
      ${pessoa('fis', { pele: PELES[0], roupa: '#fff', casaco: TN, calca: TN, estilo: 'curto', cabelo: CAB[4], bigode: true, cracha: AM, itemD: PRANCHETA })}
      <g transform="translate(320 0)"><rect id="czPorta" x="-90" y="440" width="180" height="440" fill="${VD2}" ${S4}/><circle id="czMac" cx="60" cy="680" r="9" fill="${AM}"/></g>
      <g transform="translate(2050 0)"><rect x="-150" y="300" width="300" height="580" rx="20" fill="#fff" ${S4}/><path d="M-150 470 H150" stroke="${TN}" stroke-width="5"/><rect x="110" y="350" width="14" height="80" rx="6" fill="#c9c9c9" ${S4}/><rect x="110" y="510" width="14" height="140" rx="6" fill="#c9c9c9" ${S4}/>
        <circle cx="-90" cy="340" r="12" fill="${VD}" ${S4}/><circle cx="60" cy="400" r="12" fill="${AM}" ${S4}/><rect x="-110" y="500" width="70" height="50" rx="4" fill="${AMc}" ${S4}/>
        <g id="czGel" opacity="0" transform="translate(-10 600)"><g transform="scale(.7)">${folhetoCapa()}</g><circle cy="-58" r="12" fill="${VD}" ${S4}/></g></g>
      <g transform="translate(1500 0)"><rect x="-170" y="620" width="340" height="260" fill="#a77a4a" ${S4}/><rect x="-186" y="600" width="372" height="30" rx="5" fill="#8a6440" ${S4}/>
        <rect x="-150" y="770" width="300" height="90" rx="6" fill="#b88a58" ${S4}/><circle cy="815" r="10" fill="${AM}" ${S4}/>
        <rect x="-160" y="640" width="320" height="22" fill="#3a2a1a" id="czGavFundo" opacity="0"/><g id="czGavN" opacity="0" transform="translate(0 652)"><g transform="scale(.4)">${coroa('100')}</g></g>
        <g id="czGav"><rect x="-150" y="640" width="300" height="110" rx="6" fill="#b88a58" ${S4}/><circle cy="695" r="10" fill="${AM}" ${S4}/></g>
        <g transform="translate(-90 560)"><path d="M-30 40 Q-34 -10 0 -14 Q34 -10 30 40 Z" fill="${AZm}" ${S4}/><path d="M0 -14 Q-20 -60 -6 -80 M0 -14 Q20 -56 30 -70" stroke="${VD}" stroke-width="7" fill="none"/></g></g>
      ${pessoa('mor', { pele: PELES[4], roupa: VD, casaco: AZ2, calca: TN, estilo: 'longo', cabelo: '#e0b860', itemD: `<g id="czEnv" transform="rotate(180) translate(0 -30)"><rect x="-34" y="-24" width="68" height="48" rx="4" fill="#fff" ${S4}/><path d="M-34 -24 L0 4 L34 -24" fill="none" ${S4}/></g><g id="morNotas" opacity="0" transform="rotate(180) translate(0 -24) scale(.55)"><g transform="rotate(-8)">${coroa('100')}</g><g transform="translate(6 8) rotate(4)">${coroa('100')}</g></g>` })}
      <g transform="translate(950 0)"><rect x="-300" y="660" width="600" height="30" rx="6" fill="#a77a4a" ${S4}/><path d="M-260 690 V880 M260 690 V880" stroke="#8a6440" stroke-width="22"/><path d="M-1 -400 V300" stroke="${TN}" stroke-width="4"/><path d="M-80 350 Q-80 300 0 296 Q80 300 80 350 Z" fill="${AM}" ${S4}/>
        <g transform="translate(-170 640)"><rect x="-24" y="-28" width="48" height="30" rx="4" fill="#fff" ${S4}/><path d="M24 -20 Q40 -14 24 -6" fill="none" ${S4}/></g></g>
      ${notas}`],
    [-1, `<g id="czFolH" opacity="0"><g id="czCapa"><g transform="scale(3.4)">${folhetoCapa()}</g></g>
        <g id="czAberto" opacity="0"><rect x="-460" y="-280" width="920" height="560" rx="10" fill="#fff" ${S4}/><path d="M0 -280 V280" stroke="#d7dbe3" stroke-width="6"/><rect x="-460" y="-280" width="920" height="64" rx="10" fill="${AM}"/>${txt(0, -236, 34, AZ, 'OM KRISEN ELLER KRIGET KOMMER', 'stroke-width="0"')}
          ${iconesFolheto.map((ic, k) => `<g id="czI${k}" opacity="0" transform="translate(${[-310, -150, 150, 310, -230, 230][k]} ${k < 4 ? -70 : 130})">${ic}</g>`).join('')}
          <circle id="czRing" cx="230" cy="130" r="96" fill="none" stroke="${AM}" stroke-width="12" stroke-dasharray="604" stroke-dashoffset="604"/></g></g>
      <g id="czPainel" opacity="0"><rect x="-460" y="-150" width="920" height="320" rx="24" fill="#fff" ${S4}/><g transform="translate(-378 -70)">${cabecas}</g></g>
      ${balaoPensa('czPensa', `<g transform="translate(-40 0) scale(.6)">${maquininha('czq')}</g><g transform="translate(50 10) scale(.6)">${cartao(AZ2)}</g>`, 260, 170)}`],
  ], [[fi(105) - .15, 950, 560, 1.15], [wt(105, 'folheto') + .3, 950, 560, 1.2], [fi(106), 960, 540, 1.0], [ff(106), 980, 540, 1.05], [fi(107), 950, 620, 1.4], [ff(107) + .2, 950, 640, 1.5],
    [fi(108) + .3, 960, 560, .95], [wt(108, 'pedindo'), 1150, 580, 1.05], [ff(108), 1400, 620, 1.3], [ff(109), 1380, 560, 1.15], [wt(110, 'obrigar'), 900, 560, .9], [ff(110), 760, 580, 1.0], [fi(111) + .4, 1950, 540, 1.3], [fi(112) + .1, 1980, 540, 1.35]]);
}
function animaCozinha(t) {
  tr('czNeve', `translate(0 ${(t * 30) % 60})`);
  // folheto em destaque (105–106)
  const fA = p(t, wt(105, 'folheto') - .1, wt(105, 'folheto') + .3), fS = p(t, ff(106) - .1, ff(106) + .25), abre = p(t, fi(106) - .1, fi(106) + .25);
  op('czFolH', ss(cl(fA * 2)) * (1 - fS)); tr('czFolH', `translate(960 ${lerp(620, 600, eo(fA))}) scale(${fA ? back(fA) * (1 - fS * .3) : 0})`);
  op('czCapa', 1 - abre); tr('czCapa', `scale(${1 - abre * .3} 1)`); op('czAberto', abre); tr('czAberto', `scale(${.7 + .3 * eo(abre)})`);
  iconesFolheto.forEach((_, k) => { const t0 = k < 5 ? wt(106, 'orientações') + k * .25 : wt(106, 'recomendação') - .1, u = p(t, t0, t0 + .3);
    op('czI' + k, ss(cl(u * 2))); const x = [-310, -150, 150, 310, -230, 230][k], y = k < 4 ? -70 : 130;
    const pulsa = k === 5 && t > wt(106, 'cédula') - .1 && t < wt(106, 'cédula') + .5 ? 1 + .12 * Math.sin(p(t, wt(106, 'cédula') - .1, wt(106, 'cédula') + .5) * Math.PI) : 1;
    tr('czI' + k, `translate(${x} ${y}) scale(${(u ? back(u) : 0) * pulsa})`); op('czI' + k, k < 5 && t > wt(106, 'recomendação') ? .35 : ss(cl(u * 2))); });
  $('czRing').setAttribute('stroke-dashoffset', 604 * (1 - eo(p(t, wt(106, 'recomendação') + .1, wt(106, 'recomendação') + .7))));
  // mil coroas: dez notas caem na mesa uma a uma
  for (let k = 0; k < 10; k++) { const t0 = wt(107, 'mil') - .1 + k * .16, u = p(t, t0, t0 + .35), guarda = p(t, wt(108, 'pedindo') - .2, wt(108, 'pedindo') + .2);
    op('czN' + k, u > 0 ? 1 - guarda : 0); tr('czN' + k, `translate(${830 + k * 26} ${lerp(420, 650 - k * 3, eo(u))}) rotate(${lerp(-40, -8 + k * 3, eo(u))})`); }
  // painel 5%
  const pn = p(t, wt(108, 'só') - .3, wt(108, 'só')), pS = p(t, wt(108, 'pedindo') - .3, wt(108, 'pedindo'));
  op('czPainel', ss(pn) * (1 - pS)); tr('czPainel', `translate(960 560) scale(${pn ? back(pn) * (1 - pS * .3) : 0})`);
  // a moradora: lê, junta as notas, guarda na gaveta, vai até a geladeira
  const gv = wt(108, 'casa') + .3, vai1 = [wt(108, 'pedindo') - .2, gv - .5], vai2 = [fi(111) - .2, wt(111, 'recado') - .1];
  const a = andar(t, 1, 1), mv = (t > vai1[0] && t < vai1[1]) || (t > vai2[0] && t < vai2[1]);
  let x = lerp(950, 1260, eio(p(t, vai1[0], vai1[1]))); x = lerp(x, 1840, eio(p(t, vai2[0], vai2[1])));
  const lendo = t > wt(105, 'folheto') - .2 && t < ff(106), guarda = p(t, gv - .4, gv) * (1 - p(t, gv + .4, gv + .8)), cola = p(t, wt(111, 'recado') - .3, wt(111, 'recado')) * (1 - p(t, wt(111, 'recado') + .4, ff(111)));
  pose('mor', { x, y: 880, s: .92, vira: x > 1000 || mv ? 1 : -1, ...(mv ? { pE: a.pE, pD: a.pD, sob: a.sob, bE: a.bE } : { sob: resp(t, 1), bE: [-8, -30] }),
    bD: lendo ? [-40, 120] : guarda ? [lerp(-20, -50, guarda), lerp(40, 20, guarda)] : cola ? [lerp(-20, -120, cola), lerp(40, 30, cola)] : [-24, 60], pisca: pisca(t, 1), olhar: lendo ? 3 : 6, h: lendo ? 8 : 0,
    boca: t > wt(106, 'recomendação') && t < ff(106) ? 'o' : t > fi(111) ? 'sorri' : 'neutra' });
  op('morNotas', t > wt(108, 'pedindo') - .1 && t < gv + .1 ? 1 : 0); op('czEnv', t < wt(105, 'folheto') + .2 ? 1 : 0);
  // gaveta abre, a nota entra, gaveta fecha
  const ab = eio(p(t, gv - .7, gv - .3)) * (1 - eio(p(t, gv + .6, gv + 1.0)));
  tr('czGav', `translate(0 ${ab * 34})`); op('czGavFundo', ab > .05 ? 1 : 0); op('czGavN', t > gv && ab > .3 ? 1 : 0);
  pop('czPensa', t, fi(109) - .05, 1200, 300, 1, ff(109) + .1); $('czq_t').textContent = 'ERRO';
  // o fiscal que não vem: abre a porta, balança a cabeça e vai embora
  const pt = p(t, wt(110, 'obrigar') - .3, wt(110, 'obrigar')) * (1 - p(t, wt(110, 'gaveta') + .6, wt(110, 'gaveta') + .9));
  op('czPorta', 1 - pt); op('czMac', 1 - pt); op('czPortaA', pt);
  const fc = p(t, wt(110, 'obrigar'), wt(110, 'ninguém')), fs = p(t, wt(110, 'gaveta') + .1, wt(110, 'gaveta') + .6), af = andar(t, 1, 3);
  pose('fis', { x: lerp(320, 430, eio(fc)) - lerp(0, 110, eio(fs)), y: 880, s: .9, vira: fs > 0 ? -1 : 1, ...((fc > 0 && fc < 1) || (fs > 0 && fs < 1) ? { pE: af.pE, pD: af.pD, sob: af.sob } : { sob: resp(t, 3) }),
    bD: [-24, 70], bE: [-6, -30], pisca: pisca(t, 3), olhar: 6, h: t > wt(110, 'nem') && t < wt(110, 'gaveta') + .3 ? Math.sin(t * 14) * 9 : 0, boca: 'reta', op: pt > .3 && fs < 1 ? 1 : 0 });
  op('czGel', t > wt(111, 'recado') ? 1 : 0); tr('czGel', `translate(-10 ${600 + (1 - eo(p(t, wt(111, 'recado'), wt(111, 'recado') + .25))) * -30})`);
}
ANIMA.cozinha = animaCozinha;
TIT.push([wt(105, 'crise') - .1, ff(105) + .1, 'crise ou guerra', 'o que fazer, segundo o folheto']);
TIT.push([wt(107, 'mil') - .1, ff(107) + .2, '1.000 coroas', 'em dinheiro vivo, em casa']);
TIT.push([wt(108, '5') - .1, wt(108, 'pedindo') - .1, '5%', 'ainda pagam em nota']);
TIT.push([wt(110, 'sem') - .1, ff(110) + .1, 'sem obrigar', 'e sem fiscalizar a gaveta']);
som(wt(105, 'folheto') - .05, 'papel', .3); som(fi(106) - .05, 'papel', .25); som(wt(106, 'orientações'), 'clique', .16);
som(wt(106, 'recomendação') + .1, 'ding', .3); som(wt(107, 'mil'), 'papel', .25); som(wt(107, 'mil') + .8, 'papel', .2);
som(wt(108, 'nota') + .35, 'clique', .3); som(fi(109) - .05, 'pop', .3); som(wt(110, 'obrigar') - .3, 'porta', .3); som(wt(111, 'recado'), 'clique', .35);

/* 36. FIO: o país inteiro pendurado num fio só (112) */
{
  const fios = [0, 1, 2].map((k) => `<path id="foS${k}" d="M${955 + k * 5} -1400 ${[...Array(14)].map((_, j) => `Q${940 + ((j + k) % 2) * 30} ${-1350 + j * 120} ${955 + k * 5} ${-1290 + j * 120}`).join(' ')}" fill="none" stroke="${[AM2, '#c9a24a', AMm][k]}" stroke-width="10" stroke-linecap="round"/>`).join('');
  cena('fio', fi(112) - .15, fi(113) + .1, [
    [0, `<rect x="-3000" y="-3000" width="12000" height="6000" fill="#bcd3f0"/>${nuvem('fo1n', 200, 300, 1.3)}${nuvem('fo2n', 1700, 520, 1.1)}${nuvem('fo3n', 600, -300, 1)}${nuvem('fo4n', 1500, -100, 1.2)}`],
    [1, `<g id="foTudo"><g id="foFios">${fios}</g><g id="foQ" opacity="0"><path d="M950 40 q-30 20 -20 60 M965 40 q30 20 22 64" stroke="${AM2}" stroke-width="10" fill="none" stroke-linecap="round"/></g>
      <path d="M960 300 L470 690 M960 300 L1450 690 M960 300 L700 690 M960 300 L1220 690" stroke="${TN}" stroke-width="5"/><circle cx="960" cy="300" r="22" fill="none" stroke="${TN}" stroke-width="9"/>
      <path d="M400 700 H1520 L1400 820 Q1200 920 960 940 Q720 920 520 820 Z" fill="#9a8a6a" ${S4}/><path d="M520 820 Q960 880 1400 820" fill="none" stroke="#7d6e52" stroke-width="6"/><rect x="400" y="680" width="1120" height="30" fill="${VDm}" ${S4}/>
      ${[...Array(8)].map((_, i) => predio(430 + i * 135, 690, 110, 140 + rnd(i + 900) * 190, [AZc, '#fff', AMc, VDc][i % 4], AZm, i + 900, .3)).join('')}
      <g transform="translate(960 690)"><rect x="-150" y="-150" width="300" height="150" fill="#fff" ${S4}/><path d="M-170 -150 L0 -230 L170 -150 Z" fill="${AZ2}" ${S4}/>${[0, 1, 2, 3, 4].map((k) => `<rect x="${-120 + k * 55}" y="-130" width="22" height="130" fill="#e3e7ee" ${S4}/>`).join('')}
        <path d="M0 -230 V-320" stroke="${TN}" stroke-width="6"/><g id="foFlag" transform="translate(2 -320) scale(.45)">${bandeiraSE('foSE')}</g></g>
      ${[0, 1, 2].map((k) => `<g transform="translate(${560 + k * 420} 690) scale(.25)">${maquininha('foq' + k)}</g>`).join('')}</g>`],
  ], [[fi(112) - .15, 960, 650, 1.25], [wt(112, 'percebeu'), 960, 520, .95], [wt(112, 'pendurado'), 960, 200, 1.2], [wt(112, 'fio') + .2, 960, 20, 1.5], [wt(112, 'risco') + .1, 960, 420, .8], [fi(113) + .1, 960, 440, .8]]);
}
function animaFio(t) {
  [['fo1n', 200, 300, 1.3], ['fo2n', 1700, 520, 1.1], ['fo3n', 600, -300, 1], ['fo4n', 1500, -100, 1.2]].forEach(([id, x, y, s], k) => tr(id, `translate(${x + t * (10 + k * 4)} ${y}) scale(${s})`));
  const f = wt(112, 'fio'), quebra = [f + .1, f + .45];
  op('foS0', t < quebra[0] ? 1 : 0); op('foS1', t < quebra[1] ? 1 : 0); op('foQ', t > quebra[0] ? 1 : 0);
  const balanco = Math.sin(t * 1.6) * (t > wt(112, 'pendurado') ? 1.4 : .6), cai = eo(p(t, wt(112, 'risco') - .1, wt(112, 'risco') + .2)) * 26 - Math.sin(p(t, wt(112, 'risco') + .2, wt(112, 'risco') + .8) * Math.PI) * 8;
  tr('foTudo', `translate(0 ${cai}) rotate(${balanco} 960 -1400)`);
  tr('foFlag', `translate(2 -320) scale(.45) skewY(${Math.sin(t * 3.5) * 4})`);
  [0, 1, 2].forEach((k) => { $('foq' + k + '_t').textContent = t > wt(112, 'risco') ? 'ERRO' : 'APROXIME'; });
}
ANIMA.fio = animaFio;
TIT.push([wt(112, 'fio') - .1, ff(112) + .2, 'um fio só', 'o sistema inteiro pendurado nele']);
som(wt(112, 'fio') + .1, 'clique', .25); som(wt(112, 'risco'), 'erro', .3);
