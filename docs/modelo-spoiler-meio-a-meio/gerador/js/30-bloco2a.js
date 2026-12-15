/* =========================================================
   BLOCO 2 (3:13 – 6:33): a queda do dinheiro na Suécia e quem ficou para trás
   ========================================================= */
const janelaSE = (x, y, w, h) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="#d9e6f6" ${S4}/><path d="M${w / 2} 0 V${h} M0 ${h / 2} H${w}" stroke="${TN}" stroke-width="5"/>
  ${[0, 1, 2].map((k) => `<path d="M${10 + k * w / 3} ${h} V${h - 40 - k * 20} H${w / 3 - 10 + k * w / 3} V${h}" fill="${[AZm, VDm, AMm][k]}" opacity=".6"/>`).join('')}<path d="M0 ${h - 8} Q${w / 2} ${h - 30} ${w} ${h - 8} V${h} H0 Z" fill="#fff"/></g>`;
const vaso = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0 L-24 -60 H24 L30 0 Z" fill="${AM2}" ${S4}/><path d="M0 -60 Q-50 -130 -20 -170 M0 -60 Q40 -140 60 -150 M0 -60 Q10 -130 0 -200 M0 -60 Q-30 -100 -60 -110" stroke="${VD}" stroke-width="16" fill="none" stroke-linecap="round"/></g>`;

/* 21. GRÁFICO: 40% → 10% → 5% */
{
  const X = { 2010: 420, 2023: 1260, 2025: 1540 }, Y = (v) => 800 - v * 14;
  cena('linha', fi(57) - .15, fi(60) + .1, [
    [0, `<rect x="-2000" y="-1000" width="7000" height="3000" fill="${AZc}"/>${janelaSE(1880, 220, 300, 360)}${vaso(2280, 940, 1.1)}
      <rect x="-2000" y="940" width="7000" height="400" fill="#b88d5e"/><path d="M-2000 940 H5000" stroke="${TN}" stroke-width="5"/>`],
    [1, `<rect x="240" y="140" width="1480" height="760" rx="16" fill="#fff" ${S4}/><path d="M320 800 H1660 M320 800 V200" stroke="${AZ}" stroke-width="6"/>
      ${[10, 20, 30, 40].map((v) => `<path d="M320 ${Y(v)} H1660" stroke="${AZc}" stroke-width="3"/><text x="300" y="${Y(v) + 10}" text-anchor="end" font-family="Mont" font-weight="800" font-size="28" fill="${AZ2}">${v}%</text>`).join('')}
      ${Object.entries(X).map(([a, x]) => `<g id="ano${a}" opacity="0"><text x="${x}" y="850" text-anchor="middle" font-family="Mont" font-weight="900" font-size="34" fill="${AZ}">${a == 2010 ? '~2010' : a}</text></g>`).join('')}
      <path id="ln1" d="M${X[2010]} ${Y(40)} C${X[2010] + 300} ${Y(36)} ${X[2023] - 300} ${Y(14)} ${X[2023]} ${Y(10)}" fill="none" stroke="${AM2}" stroke-width="12" stroke-linecap="round"/>
      <path id="ln2" d="M${X[2023]} ${Y(10)} L${X[2025]} ${Y(5)}" fill="none" stroke="${AM2}" stroke-width="12" stroke-linecap="round"/>
      ${[[2010, 40], [2023, 10], [2025, 5]].map(([a, v]) => `<g id="pt${a}" opacity="0"><circle cx="${X[a]}" cy="${Y(v)}" r="20" fill="${VD}" stroke="#fff" stroke-width="6"/></g>`).join('')}
      <g id="metade" opacity="0"><path d="M${X[2023] + 30} ${Y(10) - 70} Q${(X[2023] + X[2025]) / 2} ${Y(10) - 140} ${X[2025] - 10} ${Y(5) - 60}" fill="none" stroke="${AZ}" stroke-width="7" stroke-dasharray="14 10"/>
        ${txt((X[2023] + X[2025]) / 2, Y(10) - 150, 56, AM, '÷2')}</g>
      <rect x="1780" y="760" width="420" height="24" fill="#8a6a44" ${S4}/><path d="M1810 784 V940 M2170 784 V940" stroke="#8a6a44" stroke-width="14"/><g transform="translate(2100 740)"><rect x="-22" y="-34" width="44" height="34" rx="6" fill="#fff" ${S4}/><path d="M22 -26 q16 4 0 18" stroke="${TN}" stroke-width="4" fill="none"/></g>
      ${pessoa('an', { pele: PELES[2], roupa: '#fff', casaco: AZ2, calca: TN, estilo: 'curto', cabelo: '#e0b860', oculos: true, cracha: AM, itemE: `<path d="M0 0 V180" stroke="${TN}" stroke-width="6"/><circle cy="182" r="7" fill="${AM}"/>` })}`],
  ], [[fi(57) - .15, 1300, 520, 1.25], [ff(57), 1380, 540, 1.2], [fi(59) + .2, 880, 520, 1.0], [fi(60) + .1, 900, 520, 1.02]]);
}
function animaLinha(t) {
  const L = (id, u) => { const e = $(id), n = e.getTotalLength(); e.setAttribute('stroke-dasharray', `${n * u} ${n}`); };
  const p23 = p(t, fi(57) + .1, fi(57) + .4), p25 = p(t, fi(58) - .1, fi(58) + .5), p10 = p(t, fi(59) + .2, ff(59));
  op('pt2023', p23); op('ano2023', p23); L('ln2', eo(p25)); op('pt2025', p(p25, .8, 1)); op('ano2025', p(p25, .8, 1));
  pop('metade', t, wt(58, 'metade') - .1, 0, 0, 1, ff(58) + .3);
  L('ln1', p10 > 0 ? eo(p10) : 0); op('pt2010', p(p10, 0, .1)); op('ano2010', p(p10, 0, .1));
  const alvo = t < fi(58) ? [1260, 660] : t < fi(59) ? [1540, 730] : [lerp(1260, 420, eo(p10)), lerp(660, 240, eo(p10))];
  const ang = Math.atan2(alvo[0] - 1880, -(alvo[1] - 560)) * 180 / Math.PI;
  pose('an', { x: 1900, y: 940, s: .78, vira: -1, bE: [cl(180 - ang, 60, 170), 0], bD: [-8, 20], sob: resp(t, 1), pisca: pisca(t, 1), olhar: -6, h: -6 });
}
ANIMA.linha = animaLinha;
TIT.push([fi(57) + .1, ff(57) + .1, '10%', 'em 2023'], [fi(59) + .3, ff(59) + .1, '40%', 'uns 15 anos antes']);
som(fi(57) + .1, 'pop', .4); som(wt(58, 'metade'), 'pop', .4); som(fi(59) + .2, 'whoosh', .3);

/* 22. FILA DE CEM no mercado de Estocolmo: 40 com nota antes, 5 hoje */
const COM_NOTA_ANTES = [0, 3, 5, 8, 11, 13, 16, 18], COM_NOTA_HOJE = [11];
{
  const gente = [...Array(20)].map((_, k) => pessoa('fq' + k, { pele: PELES[(k * 7) % 6], roupa: [VD, AM, AZ2, '#fff', VDm, AMm, AZ, AZm, VD2, AM2][k % 10], casaco: k % 3 === 0 ? AZ : null, calca: [TN, AZ2, VD2][k % 3],
    estilo: ['curto', 'coque', 'gorro', 'longo', 'careca', 'cacheado', 'bone', 'curto', 'longo', 'grisalho'][k % 10], cabelo: [CAB[k % 5], '#e0b860', '#c79a4a'][k % 3], velho: k === 9 || k === 14, oculos: k % 4 === 1,
    gorroCor: [VD, AM, AZ2][k % 3], bone: AM, cachecol: k % 2 ? [AMm, VDm, AZm][k % 3] : null, barba: k % 5 === 2, itemD: `<g id="fqn${k}" opacity="0">${COROA_MAO}</g><g id="fqc${k}">${k % 2 ? CARTAO_MAO : CEL(AZ)}</g>` })).join('');
  const prod = [...Array(3)].map((_, r) => `<rect x="-600" y="${360 + r * 120}" width="2200" height="12" fill="${AZ2}" ${S4}/>` + [...Array(40)].map((_, i) => `<rect x="${-590 + i * 55}" y="${360 + r * 120 - 44 - rnd(i + r * 40) * 20}" width="42" height="${44 + rnd(i + r * 40) * 20}" rx="5" fill="${[VD, AM, '#fff', AZm, VDm, AMm][(i + r) % 6]}" stroke="${TN}" stroke-width="3"/>`).join('')).join('');
  cena('fila', fi(60) - .15, fi(64) + .1, [
    [0, `<rect x="-2000" y="-1000" width="7000" height="3000" fill="#eef3fb"/>${prod}<rect x="-2000" y="-1000" width="7000" height="1140" fill="${AZ}"/>
      ${[0, 1, 2, 3, 4].map((k) => `<rect x="${-300 + k * 520}" y="160" width="200" height="16" rx="6" fill="#fff"/>`).join('')}`],
    [1, `${chao(1000, '#d6dde9')}${[...Array(30)].map((_, k) => `<path d="M${-1000 + k * 120} 1000 L${-1100 + k * 120} 1400" stroke="#c3cbd9" stroke-width="4"/>`).join('')}
      <rect x="1560" y="760" width="560" height="240" fill="${AZ}" ${S4}/><rect x="1550" y="744" width="580" height="22" fill="${AZ2}" ${S4}/><g transform="translate(1600 700)">${maquininha('mq3', .8)}</g>
      ${pessoa('cx3', { pele: PELES[2], roupa: VD, calca: TN, estilo: 'longo', cabelo: '#e0b860', cracha: AM })}
      <g transform="translate(900 440)"><path d="M-80 -440 V-80 M80 -440 V-80" stroke="${TN}" stroke-width="5"/><rect x="-180" y="-90" width="360" height="110" rx="14" fill="#fff" ${S4}/><text id="anoFila" x="0" y="0" text-anchor="middle" font-family="Mont" font-weight="900" font-size="64" fill="${AZ}">2010</text></g>
      <g transform="translate(1840 340)"><rect x="-150" y="-60" width="300" height="100" rx="14" fill="${VD}" ${S4}/>${txt(0, 6, 40, '#fff', 'KASSA 1', 'stroke-width="0"')}</g>
      ${gente}
      <g id="contaFila" opacity="0"><rect x="-200" y="-56" width="400" height="96" rx="20" fill="#fff" ${S4}/><text id="contaFilaT" x="0" y="20" text-anchor="middle" font-family="Mont" font-weight="900" font-size="56" fill="${AZ}">100</text></g>`],
  ], [[fi(60) - .15, 1100, 640, 1.0], [fi(60) + 1.6, 620, 600, .76], [fi(61) + .2, 640, 610, .78], [fi(63) - .1, 1100, 640, .95], [ff(63), 1300, 650, 1.05], [fi(64) + .1, 1320, 650, 1.06]]);
}
function animaFila(t) {
  const slot = (q) => q < 0 ? [1480 + (-q) * 260, 1010, .64] : [1450 - q * 98, 1010, .64];
  const desloca = 4 * eio(p(t, fi(63) + .2, ff(63))), anda = desloca > 0 && desloca < 4;
  const antes = t >= fi(61) - .2 && t < fi(62) - .1, hoje = t >= fi(62) - .1;
  for (let k = 0; k < 20; k++) { const q = k - desloca, a0 = slot(Math.floor(q)), a1 = slot(Math.floor(q) + 1), f = q - Math.floor(q);
    const [x, y, s] = [0, 1, 2].map((i) => lerp(a0[i], a1[i], f)), vira = 1, ag = andar(t, 1.1, k);
    const nota = (antes && COM_NOTA_ANTES.includes(k)) || (hoje && COM_NOTA_HOJE.includes(k));
    const levanta = !nota ? 0 : antes ? eo(p(t, fi(61) + .1 + COM_NOTA_ANTES.indexOf(k) * .08, fi(61) + .4 + COM_NOTA_ANTES.indexOf(k) * .08)) : eo(p(t, fi(62) + .05, fi(62) + .35));
    const tt = fi(63) + .2 + k * .65, tap = k < 4 ? eo(p(t, tt - .3, tt)) * (1 - p(t, tt + .1, tt + .4)) : 0;
    pose('fq' + k, { x, y, s, vira: q < 0 ? 1 : vira, bE: anda ? ag.bE : [4, 0], bD: nota ? [lerp(-6, -158, levanta), lerp(0, 18, levanta)] : tap ? [lerp(-10, -90, tap), 70] : anda ? ag.bD : [-14, 60],
      ...(anda ? { pE: ag.pE, pD: ag.pD, sob: ag.sob } : { sob: resp(t, k) }), pisca: pisca(t, k), olhar: 6, h: Math.sin(t + k) * 3, op: 1 - p(-q, 1.2, 2) });
    op('fqn' + k, nota ? levanta : 0); op('fqc' + k, nota ? 0 : 1); }
  pose('cx3', { x: 1780, y: 790, s: .68, vira: -1, bE: [10, -40], bD: [-20, 50], sob: resp(t, 30), pisca: pisca(t, 30), olhar: -6, boca: 'sorri' });
  $('anoFila').textContent = t < fi(62) - .1 ? '2010' : 'HOJE';
  const ok = [0, 1, 2, 3].some((k) => Math.abs(t - (fi(63) + .2 + k * .65)) < .25); op('mq3_ok', ok ? 1 : 0); $('mq3_t').textContent = ok ? 'APROVADO' : 'APROXIME';
}
ANIMA.fila = animaFila;
TIT.push([fi(60) + .5, ff(60) + .1, '100 pessoas', 'na fila do caixa'], [fi(61) + .1, ff(61) + .1, '40 em 100', 'tiravam uma nota da carteira'], [fi(62) - .05, ff(62) + .2, '5 em 100', 'pagam em nota']);
som(fi(61) + .2, 'papel', .4); som(fi(61) + .6, 'papel', .4); [0, 1, 2, 3].forEach((k) => som(fi(63) + .2 + k * .65, 'bip', .4)); som(fi(62) - .1, 'clique', .5);

/* 23. SWISH NA PRAÇA: 2% no caixa, 91% no mês */
{
  const pessoinha = (k) => { const x = (k % 10) * 120, y = Math.floor(k / 10) * 86;
    return `<g transform="translate(${x} ${y})"><path d="M-30 50 Q-30 10 0 10 Q30 10 30 50 Z" fill="${[AZ2, VD, AMm, AZm, '#fff', VD2][(k * 7) % 6]}" stroke="${TN}" stroke-width="3"/><circle cy="-10" r="20" fill="${PELES[(k * 5) % 6]}" stroke="${TN}" stroke-width="3"/>
      <path d="M-20 -18 Q0 -42 20 -18" fill="${[CAB[k % 5], '#e0b860', '#c79a4a'][k % 3]}"/><g id="ps${k}" opacity="0" transform="translate(30 -40)">${swishLogo(.6)}</g></g>`; };
  cena('swish91', fi(64) - .15, fi(67) + .1, [
    [0, `${ceu('#d7e3f4')}${nuvem('sq1', 300, 80, 1.1)}${nuvem('sq2', 1600, 50, 1)}`],
    [.4, `${[...Array(14)].map((_, i) => { const x = -700 + i * 300, h = 420 + rnd(i * 3) * 200; return `<rect x="${x}" y="${720 - h}" width="290" height="${h}" fill="${[AMm, VDc, '#fff', AMc, AZc][i % 5]}" ${S4}/><path d="M${x} ${720 - h} L${x + 145} ${660 - h} L${x + 290} ${720 - h} Z" fill="${[AZ2, VD2, AM2][i % 3]}" ${S4}/>${[0, 1, 2].map((j) => [0, 1, 2].map((q) => `<rect x="${x + 36 + q * 84}" y="${760 - h + j * 110}" width="46" height="70" rx="22" fill="${AZ2}" opacity=".8"/>`).join('')).join('')}`; }).join('')}`],
    [1, `${chao(720, '#e9edf3')}${[...Array(20)].map((_, k) => `<path d="M${-800 + k * 200} 720 L${-1000 + k * 200} 1400" stroke="#d4dae4" stroke-width="5"/>`).join('')}
      <g transform="translate(420 330)">${[...Array(100)].map((_, k) => pessoinha(k)).join('')}</g>`],
    [-1, `<g id="swGrande" opacity="0">${swishLogo(2.4)}${txt(0, 170, 64, '#fff', 'Swish')}</g>`],
  ], [[fi(64) - .15, 960, 600, .9], [fi(65), 960, 640, 1.0], [fi(66), 960, 660, .96], [fi(67) + .1, 960, 670, 1.0]]);
}
function animaSwish91(t) {
  tr('sq1', `translate(${300 + t * 10} 80) scale(1.1)`); tr('sq2', `translate(${1600 + t * 12} 50)`);
  const g = p(t, fi(64) - .05, fi(64) + .3), gS = p(t, fi(65) - .2, fi(65) + .1); op('swGrande', ss(g) * (1 - gS)); tr('swGrande', `translate(960 460) scale(${g ? back(g) * (1 - gS * .5) : 0}) rotate(${(1 - eo(g)) * -90})`);
  const dois = [34, 77], noventa = p(t, fi(66) + .2, fi(66) + 2.4);
  for (let k = 0; k < 100; k++) { const ord = (k * 37) % 100, liga91 = ord < 91 && noventa > 0 && noventa >= ord / 91, liga2 = dois.includes(k) && t > fi(65) + .4;
    const u = liga91 || liga2 ? 1 : 0; op('ps' + k, u); tr('ps' + k, `translate(30 ${-40 - u * Math.abs(Math.sin(t * 3 + k)) * 6}) scale(${u})`); }
}
ANIMA.swish91 = animaSwish91;
TIT.push([fi(65) + .3, ff(65) + .1, '2%', 'no caixa da loja'], [fi(66) + .2, ff(66) + .1, '91%', 'usaram o Swish no último mês']);
som(fi(64) - .05, 'whoosh', .4); som(fi(65) + .4, 'pop', .4); [0, 2].forEach((k) => som(fi(66) + .3 + k * .5, 'pop', .25));

/* 24. CUNHADO, o cartão manda e a cédula espremida */
{
  cena('cunhado', fi(67) - .15, fi(71) + .1, [
    [0, `<rect x="-2000" y="-1000" width="8000" height="3000" fill="${AMc}"/>${[...Array(40)].map((_, k) => `<rect x="${-1000 + k * 160}" y="-1000" width="70" height="3000" fill="#fff" opacity=".4"/>`).join('')}${janelaSE(160, 200, 360, 300)}
      <g transform="translate(900 250)"><rect x="-120" y="-90" width="240" height="180" fill="#c9a050" ${S4}/><rect x="-104" y="-74" width="208" height="148" fill="${VDc}"/><circle cx="-30" cy="0" r="36" fill="${AM}"/><path d="M-90 60 L-20 -10 L40 50 L70 20 L100 60 Z" fill="${VD}"/></g>
      <rect x="2300" y="-1000" width="4000" height="3000" fill="#eef3fb"/>`],
    [1, `${chao(960, '#b88d5e')}<rect x="2300" y="960" width="4000" height="600" fill="#d6dde9"/>
      <g transform="translate(700 960)"><rect x="-300" y="-200" width="600" height="24" fill="#8a6a44" ${S4}/>${[...Array(15)].map((_, k) => `<rect x="${-300 + k * 40}" y="-206" width="40" height="18" fill="${k % 2 ? AZm : '#fff'}"/>`).join('')}
        <path d="M-260 -176 V0 M260 -176 V0" stroke="#8a6a44" stroke-width="16"/><g transform="translate(-120 -230)"><ellipse rx="60" ry="14" fill="#fff" ${S4}/><path d="M-30 -10 Q0 -40 30 -10" fill="${AM2}" ${S4}/></g>
        <g transform="translate(100 -226)"><path d="M-14 0 H14 L10 -40 H-10 Z" fill="#fff" ${S4}/></g><g transform="translate(200 -236)"><rect x="-10" y="-50" width="20" height="50" rx="4" fill="${VD}" ${S4}/></g></g>
      ${pessoa('cu1', { pele: PELES[2], roupa: AZ2, calca: TN, estilo: 'curto', cabelo: '#e0b860', barba: true, itemD: CEL(AZ) })}
      ${pessoa('cu2', { pele: PELES[4], roupa: VD, calca: AZ2, estilo: 'careca', cabelo: CAB[3], bigode: true, itemD: CEL(AZ) })}
      <g id="cuSw1" opacity="0">${swishLogo(1.3)}</g><g id="cuSw2" opacity="0">${swishLogo(1.3)}</g><g id="krC" opacity="0"><circle r="26" fill="${AM}" ${S4}/><text y="9" text-anchor="middle" font-family="Mont" font-weight="900" font-size="22" fill="${AZ}">kr</text></g>
      <g transform="translate(3200 0)"><rect x="-300" y="700" width="600" height="260" fill="${AZ}" ${S4}/><rect x="-310" y="684" width="620" height="24" fill="${AZ2}" ${S4}/>
        <rect x="-120" y="580" width="240" height="110" fill="#fff" ${S4}/><g id="cartaoRei" transform="translate(0 500)"><g transform="scale(2)">${cartao(AZ2)}</g>
          <g id="coroaRei" transform="translate(0 -96)" opacity="0"><path d="M-60 30 L-60 -20 L-30 10 L0 -36 L30 10 L60 -20 L60 30 Z" fill="${AM}" ${S4}/><circle cx="0" cy="-36" r="8" fill="${VD}"/></g></g></g>
      <g transform="translate(4600 0)"><g id="paredeE"><rect x="-700" y="200" width="300" height="760" fill="${AZ2}" ${S4}/><g transform="translate(-550 580) scale(2.2)">${cartao(AZ, 110, 70)}</g></g>
        <g id="paredeD"><rect x="400" y="200" width="300" height="760" fill="${TN}" ${S4}/><g transform="translate(550 580) scale(3)">${celIcone(1, VD)}</g></g>
        <g id="notaViva"><g>${cedula('20', VDc, 300, 150)}</g><circle cx="-40" cy="-6" r="8" fill="${TN}"/><circle cx="40" cy="-6" r="8" fill="${TN}"/><path id="notaBoca" d="M-20 30 Q0 20 20 30" stroke="${TN}" stroke-width="6" fill="none" stroke-linecap="round"/>
          <path d="M-56 -30 L-26 -22 M56 -30 L26 -22" stroke="${TN}" stroke-width="5" stroke-linecap="round"/>
          <path d="M-150 20 L-200 60 M150 20 L200 60" stroke="${TN}" stroke-width="8" stroke-linecap="round"/><path d="M-60 75 V160 M60 75 V160" stroke="${TN}" stroke-width="8"/></g></g>`],
  ], [[fi(67) - .15, 700, 600, 1.15], [ff(68), 760, 620, 1.2], [fi(69) + .1, 3200, 560, 1.12], [ff(69), 3220, 560, 1.18], [fi(70) + .1, 4600, 560, 1.0], [fi(71) + .1, 4600, 560, 1.12]]);
}
function animaCunhado(t) {
  const manda = p(t, fi(68) - .4, fi(68) - .1);
  pose('cu1', { x: 380, y: 960, s: .82, bE: [4, 0], bD: [lerp(-36, -60, manda), lerp(128, 110, manda)], sob: resp(t, 1), pisca: pisca(t, 1), olhar: 6, h: 8, boca: t > fi(67) && t < ff(67) ? 'fala' : 'sorri' });
  const recebe = p(t, fi(68) + .3, fi(68) + .6);
  pose('cu2', { x: 1060, y: 960, s: .82, vira: -1, bE: [4, 0], bD: [-36, 128], sob: resp(t, 2) - recebe * 4, pisca: pisca(t, 2), olhar: 6, h: lerp(8, -4, recebe), boca: recebe > .5 ? 'sorri' : 'neutra', sobr: recebe * .7 });
  pop('cuSw1', t, fi(68) - .35, 470, 470, 1, ff(68) + .5); pop('cuSw2', t, fi(68) + .45, 980, 470, 1, ff(68) + .5);
  const v = p(t, fi(68) - .1, fi(68) + .5); op('krC', v > 0 && v < 1 ? 1 : 0); tr('krC', `translate(${lerp(500, 940, ss(v))} ${600 - Math.sin(v * Math.PI) * 220})`);
  const sobe = p(t, fi(69) + .2, fi(69) + .6), cr = p(t, wt(69, 'manda') - .1, wt(69, 'manda') + .25);
  tr('cartaoRei', `translate(0 ${500 - eo(sobe) * 40 + Math.sin(t * 2) * 6})`); tr('coroaRei', `translate(0 ${-96 - (1 - eo(cr)) * 200})`); op('coroaRei', cr > 0 ? 1 : 0);
  const aperta = eo(p(t, fi(70) + .4, ff(70) - .2));
  tr('paredeE', `translate(${aperta * 260} 0)`); tr('paredeD', `translate(${-aperta * 260} 0)`);
  tr('notaViva', `translate(0 ${620 + Math.sin(t * 6) * 4 * aperta}) scale(${1 - aperta * .55} ${1 + aperta * .15})`);
  $('notaBoca').setAttribute('d', aperta > .4 ? 'M-20 32 Q0 18 20 32' : 'M-20 26 Q0 36 20 26');
}
ANIMA.cunhado = animaCunhado;
som(fi(68) + .45, 'ding', .35); som(wt(69, 'manda'), 'pop', .35); som(fi(70) + .2, 'papel', .2); som(fi(70) + .5, 'whoosh', .3);
