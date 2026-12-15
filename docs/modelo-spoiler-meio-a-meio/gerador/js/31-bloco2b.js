/* 25. PLACA: modernidade, "aqui não aceitamos dinheiro", quem passa e quem fica */
const notaRiscada = (s = 1) => `<g transform="scale(${s})">${cedula('', VDc, 120, 62)}<circle r="56" fill="none" stroke="${AZ}" stroke-width="12"/><path d="M-40 -40 L40 40" stroke="${AZ}" stroke-width="12"/></g>`;
{
  cena('placa', fi(71) - .15, fi(75) + .1, [
    [0, `${ceu('#d7e3f4')}${nuvem('plc1', 200, 60, 1)}${nuvem('plc2', 1500, 100, 1.2)}`],
    [.45, `${[...Array(12)].map((_, i) => { const x = -800 + i * 340, h = 560 + rnd(i * 9) * 200; return `<rect x="${x}" y="${900 - h}" width="330" height="${h}" fill="${[AZc, AMc, VDc, '#fff'][i % 4]}" ${S4}/>${[0, 1, 2, 3].map((j) => [0, 1, 2].map((q) => `<rect x="${x + 40 + q * 95}" y="${940 - h + j * 120}" width="56" height="76" fill="${AZ2}" opacity=".75"/>`).join('')).join('')}`; }).join('')}`],
    [1, `${chao(940, '#e6eaf1')}<rect x="-3000" y="940" width="9000" height="30" fill="#fff"/>
      <g transform="translate(560 0)"><rect x="-380" y="120" width="760" height="460" rx="12" fill="#fff" ${S4}/><rect x="-360" y="140" width="720" height="420" fill="${VDc}"/>
        <g transform="translate(-170 560)">${pessoa('modelo', { pele: PELES[2], roupa: AM, casaco: AZ2, calca: TN, estilo: 'longo', cabelo: '#e0b860', itemD: CEL_PIX })}</g>
        ${txt(110, 270, 76, AM, 'MODERNO!')}${[0, 1, 2].map((k) => `<path id="brilho${k}" d="M${60 + k * 90} ${360 + (k % 2) * 60} l12 -30 l12 30 l30 12 l-30 12 l-12 30 l-12 -30 l-30 -12 Z" fill="${AM}" ${S4}/>`).join('')}
        <path d="M-300 580 V940 M300 580 V940" stroke="${AZ2}" stroke-width="22"/></g>
      <g transform="translate(1500 0)"><rect x="-300" y="340" width="900" height="600" fill="${AZc}" ${S4}/><rect x="-300" y="300" width="900" height="70" fill="${AZ}" ${S4}/>${txt(150, 350, 44, AM, 'BUTIK', 'stroke-width="0"')}
        <rect x="260" y="440" width="300" height="300" fill="#fff" ${S4}/>${[0, 1, 2].map((k) => `<rect x="${290 + k * 90}" y="${560 - k * 30}" width="60" height="${180 + k * 30}" rx="8" fill="${[VD, AM, AZ2][k]}" ${S4}/>`).join('')}
        <rect x="-120" y="480" width="240" height="460" fill="${AZ2}" ${S4}/><g id="portaE"><rect x="-114" y="486" width="114" height="454" fill="#cfe6fb" opacity=".9" ${S4}/></g><g id="portaD"><rect x="0" y="486" width="114" height="454" fill="#cfe6fb" opacity=".9" ${S4}/></g>
        <g id="placaPorta"><rect x="-100" y="560" width="200" height="190" rx="10" fill="#fff" ${S4}/><g transform="translate(0 630)">${notaRiscada(.8)}</g>
          <text x="0" y="714" text-anchor="middle" font-family="Mont" font-weight="900" font-size="17" fill="${AZ}">INGA KONTANTER</text><text x="0" y="738" text-anchor="middle" font-family="Mont" font-weight="800" font-size="13" fill="${AZ2}">não aceitamos dinheiro</text></g></g>
      ${pessoa('pl1', { pele: PELES[4], roupa: VD, casaco: AZ, calca: TN, estilo: 'curto', cabelo: CAB[3], cachecol: AM, itemD: CEL_PIX })}
      ${pessoa('pl2', { pele: PELES[2], roupa: AMm, casaco: VD2, calca: TN, saia: AZ2, velho: true, estilo: 'coque', oculos: true, bolsa: AM2, itemD: `<g transform="rotate(180) translate(-30 -6)"><rect width="60" height="40" rx="6" fill="${AZm}" ${S4}/><path d="M10 0 Q30 -20 50 0" fill="none" ${S4}/></g>` })}
      <g id="velo" opacity="0">${[0, 1, 2].map((k) => `<path d="M${-140 - k * 30} ${-260 + k * 80} H${-40 - k * 30}" stroke="${AZ2}" stroke-width="8" stroke-linecap="round"/>`).join('')}</g>`],
  ], [[fi(71) - .15, 560, 420, 1.15], [ff(71), 600, 440, 1.1], [fi(72) + .1, 1500, 450, 1.3], [ff(72), 1500, 470, 1.25], [fi(73) + .2, 1360, 640, 1.0], [fi(74) + .2, 1420, 660, 1.2], [fi(75) + .1, 1440, 660, 1.26]]);
}
function animaPlaca(t) {
  tr('plc1', `translate(${200 + t * 10} 60)`); tr('plc2', `translate(${1500 + t * 12} 100) scale(1.2)`);
  [0, 1, 2].forEach((k) => tr('brilho' + k, `translate(${60 + k * 90} ${360 + (k % 2) * 60}) scale(${.6 + .4 * Math.abs(Math.sin(t * 3 + k))}) translate(${-(60 + k * 90)} ${-(360 + (k % 2) * 60)})`));
  pose('modelo', { x: 0, y: 0, s: .7, bE: [4, 0], bD: [-36 + Math.sin(t * 2) * 4, 128], sob: resp(t, 1), pisca: pisca(t, 1), olhar: 6, h: 6, boca: 'sorri' });
  // jovem com celular passa rápido; a porta abre sozinha
  const v1 = p(t, fi(73) + .1, wt(73, 'rápida') + .3), a1 = andar(t, 1.6, 2), m1 = v1 > 0 && v1 < 1;
  pose('pl1', { x: lerp(400, 2200, v1), y: 960, s: .82, vira: 1, ...(m1 ? { pE: a1.pE * 1.4, pD: a1.pD * 1.4, sob: a1.sob, bE: a1.bE, t: 6 } : { sob: resp(t, 2) }), bD: [-40, 120], pisca: pisca(t, 2), olhar: 6, boca: 'sorri', op: v1 > 0 && v1 < .98 ? 1 : 0 });
  op('velo', m1 ? 1 : 0); tr('velo', `translate(${lerp(400, 2200, v1)} 960) scale(.82)`);
  const abre = Math.max(eo(p(t, wt(73, 'cartão') - .2, wt(73, 'cartão') + .2)) * (1 - p(t, wt(73, 'rápida') + .3, wt(73, 'rápida') + .7)), 0);
  tr('portaE', `translate(${-abre * 100} 0)`); tr('portaD', `translate(${abre * 100} 0)`);
  // senhora sem celular para na porta e não entra
  const v2 = p(t, fi(74) - .6, fi(74) + .6), a2 = andar(t, .8, 5), m2 = v2 > 0 && v2 < 1, para = p(t, wt(74, 'não') - .2, wt(74, 'não') + .3);
  pose('pl2', { x: lerp(700, 1310, eio(v2)), y: 960, s: .82, vira: 1, ...(m2 ? { pE: a2.pE, pD: a2.pD, sob: a2.sob, bE: a2.bE } : { sob: resp(t, 3) }), bD: [-14, 30], pisca: pisca(t, 3), olhar: 6, h: lerp(6, -8, para), boca: para > .5 ? 'triste' : 'neutra', sobr: para * -.4, op: v2 > 0 ? 1 : 0 });
  tr('placaPorta', `translate(0 ${-Math.abs(Math.sin(t * 20)) * 6 * p(t, wt(72, 'placa') - .1, wt(72, 'placa') + .1) * (1 - p(t, wt(72, 'placa') + .2, wt(72, 'placa') + .5))})`);
}
ANIMA.placa = animaPlaca;
TIT.push([wt(72, 'aqui') - .1, ff(72) + .1, '"não aceitamos"', 'dinheiro, diz a placa na porta']);
som(wt(72, 'placa'), 'clique', .4); som(wt(73, 'cartão') - .2, 'whoosh', .35); som(wt(74, 'não'), 'porta', .3);

/* 26. OPINIÃO: seis suecos no palco da pesquisa; metade negativa; 1 em 3 recusado */
const placaVoto = (id, rosto) => `<g id="${id}" opacity="0"><path d="M0 0 V170" stroke="#7a5a3a" stroke-width="8"/><g transform="translate(0 220) rotate(180)"><circle r="56" fill="${rosto === 'triste' ? AMm : VDm}" ${S4}/>
  <circle cx="-18" cy="-10" r="6" fill="${TN}"/><circle cx="18" cy="-10" r="6" fill="${TN}"/><path d="${rosto === 'triste' ? 'M-20 26 Q0 10 20 26' : 'M-20 14 Q0 30 20 14'}" stroke="${TN}" stroke-width="6" fill="none" stroke-linecap="round"/></g></g>`;
const NEG = [0, 2, 4], RECUSA = [1, 4];
{
  const g = [...Array(6)].map((_, k) => pessoa('op' + k, { pele: PELES[(k * 2 + 1) % 6], roupa: [AZ2, VD, AMm, '#fff', VD2, AZm][k], casaco: k % 2 ? AZ : null, calca: [TN, AZ2][k % 2], estilo: ['curto', 'longo', 'grisalho', 'coque', 'gorro', 'careca'][k],
    cabelo: ['#e0b860', '#c79a4a', CAB[2], '#e0b860', CAB[1], CAB[3]][k], velho: k === 2, oculos: k === 2 || k === 5, barba: k === 5, gorroCor: AM, cachecol: [AM, null, VDm, AZm, null, AMm][k],
    itemD: placaVoto('vt' + k, NEG.includes(k) ? 'triste' : 'feliz') })).join('');
  cena('opiniao', fi(75) - .15, fi(81) + .1, [
    [0, `<rect x="-2000" y="-1000" width="7000" height="3000" fill="${AZ}"/>${[...Array(16)].map((_, k) => `<path d="M${-400 + k * 180} -1000 L${-200 + k * 180} 900" stroke="${AZ2}" stroke-width="60" opacity=".5"/>`).join('')}
      ${[0, 1, 2, 3].map((k) => `<g transform="translate(${200 + k * 500} 60)"><path d="M0 0 L-80 120 H80 Z" fill="${AMm}" ${S4}/><path id="luz${k}" d="M-60 120 L-260 960 H260 L60 120 Z" fill="${AMc}" opacity=".18"/></g>`).join('')}`],
    [1, `<rect x="-2000" y="900" width="7000" height="600" fill="#8a6a44"/><rect x="-200" y="860" width="2320" height="60" fill="#b88d5e" ${S4}/>
      ${g}
      ${[...Array(6)].map((_, k) => `<g id="xr${k}" opacity="0"><circle r="40" fill="#fff" ${S4}/><g transform="scale(.42)">${notaRiscada()}</g></g>`).join('')}
      <g id="pergOp" opacity="0">${txt(0, 0, 200, AM, '?')}</g>
      <g id="balanca" opacity="0"><path d="M0 0 V-300 M-90 0 H90" stroke="${AM2}" stroke-width="14"/><g id="trave" transform="translate(0 -300)"><path d="M-320 0 H320" stroke="${AM2}" stroke-width="14"/>
        <g id="pratoE" transform="translate(-320 0)"><path d="M0 0 V120 M-100 120 H100 L70 160 H-70 Z" stroke="${TN}" stroke-width="5" fill="${AMc}"/><g transform="translate(0 92) scale(.5)">${coroa('', 130, 66)}</g>${txt(0, 220, 60, '#fff', '5%')}<text x="0" y="262" text-anchor="middle" font-family="Mont" font-weight="800" font-size="28" fill="#fff">pagam em nota</text></g>
        <g id="pratoD" transform="translate(320 0)"><path d="M0 0 V120 M-100 120 H100 L70 160 H-70 Z" stroke="${TN}" stroke-width="5" fill="${AMc}"/>${[-50, 0, 50].map((x) => `<g transform="translate(${x} 86) scale(.5)"><circle r="40" fill="${AMm}" ${S4}/><path d="M-16 20 Q0 8 16 20" stroke="${TN}" stroke-width="6" fill="none"/></g>`).join('')}${txt(0, 220, 60, '#fff', 'metade')}<text x="0" y="262" text-anchor="middle" font-family="Mont" font-weight="800" font-size="28" fill="#fff">se preocupa</text></g></g></g>`],
  ], [[fi(75) - .15, 960, 600, 1.2], [fi(77), 960, 640, 1.32], [fi(78), 960, 640, 1.34], [fi(79), 1080, 640, 1.4], [fi(80) + .2, 960, 560, 1.0], [fi(81) + .1, 960, 560, 1.02]]);
}
function animaOpiniao(t) {
  [0, 1, 2, 3].forEach((k) => op('luz' + k, .12 + .08 * Math.sin(t * 2 + k)));
  const somem = p(t, fi(80) - .2, fi(80) + .3);
  for (let k = 0; k < 6; k++) { const x = 380 + k * 232, vota = NEG.includes(k) ? eo(p(t, wt(77, 'metade') + k * .08, wt(77, 'metade') + .35 + k * .08)) * (1 - p(t, fi(78) - .1, fi(78) + .2)) : 0;
    const maisMenos = t > fi(76) - .1 && t < ff(76) + .2, daiK = k === 3 && t > fi(79) - .1 && t < ff(79) + .3;
    pose('op' + k, { x, y: 880, s: .74, vira: k < 3 ? 1 : -1, bE: daiK ? [60, -80] : [4, 0], bD: vota ? [lerp(-6, -165, vota), 10] : maisMenos ? [-60, 70 + Math.sin(t * 12 + k) * 25] : daiK ? [-60, 80] : [-8, 20],
      sob: resp(t, k), pisca: pisca(t, k), olhar: k < 3 ? 6 : 6, h: maisMenos ? Math.sin(t * 6 + k) * 6 : 0, boca: vota ? 'triste' : maisMenos ? 'reta' : 'neutra', sobr: daiK ? .8 : 0, op: 1 - somem * .85 });
    op('vt' + k, vota > 0 ? 1 : 0);
    const rc = RECUSA.includes(k) ? p(t, wt(78, 'recusado') - .6 + RECUSA.indexOf(k) * .2, wt(78, 'recusado') - .3 + RECUSA.indexOf(k) * .2) * (1 - p(t, ff(78) + .3, ff(78) + .6)) : 0;
    op('xr' + k, rc > 0 ? 1 : 0); tr('xr' + k, `translate(${x + 60 * (k < 3 ? 1 : -1)} 460) scale(${rc ? back(rc) : 0})`); }
  pop('pergOp', t, fi(75) + .1, 960, 300, 1, fi(76) - .1);
  const bl = p(t, fi(80) + .1, fi(80) + .5); op('balanca', ss(bl)); tr('balanca', `translate(960 900) scale(${.9 + .5 * eo(bl)})`);
  const ang = lerp(0, -9, eo(p(t, wt(80, 'metade') - .2, wt(80, 'metade') + .4))) + Math.sin(t * 3) * .8;
  tr('trave', `translate(0 -300) rotate(${-ang})`); tr('pratoE', `translate(-320 0) rotate(${ang})`); tr('pratoD', `translate(320 0) rotate(${ang})`);
}
ANIMA.opiniao = animaOpiniao;
TIT.push([wt(77, 'metade') - .1, ff(77) + .1, 'metade', 'vê a queda do dinheiro como negativa'], [fi(78) + .1, ff(78) + .1, '1 em 3', 'já teve o dinheiro recusado']);
som(fi(75) + .1, 'pop', .4);  RECUSA.forEach((k, i) => som(wt(78, 'recusado') - .6 + i * .2, 'pop', .35)); som(wt(80, 'metade'), 'clique', .4);

/* 27. RECUSA: "não aceitamos" no balcão, e a lembrança fica */
{
  cena('recusa', fi(81) - .15, fi(82) + .1, [
    [0, `<rect x="-2000" y="-1000" width="7000" height="3000" fill="#f4efe4"/>${[...Array(20)].map((_, k) => `<rect x="${-600 + k * 160}" y="-1000" width="6" height="3000" fill="#e6dcc8"/>`).join('')}
      <g transform="translate(1200 380)"><rect x="-200" y="-180" width="400" height="260" fill="#fff" ${S4}/>${[0, 1, 2, 3].map((k) => `<rect x="${-170 + k * 90}" y="${-60 - k * 20}" width="60" height="${120 + k * 20}" rx="8" fill="${[AM, VD, AZm, AMm][k]}" ${S4}/>`).join('')}</g>`],
    [1, `${chao(940, '#d8c3a0')}<rect x="900" y="660" width="900" height="280" fill="${AZ}" ${S4}/><rect x="890" y="640" width="920" height="30" fill="#e6dcc8" ${S4}/>
      <g transform="translate(1180 600)">${maquininha('mq4', .8)}</g>
      ${pessoa('rcx', { pele: PELES[2], roupa: VD, calca: TN, estilo: 'coque', cabelo: '#e0b860', cracha: AM })}
      ${pessoa('rcl', { pele: PELES[0], roupa: AMm, casaco: AZ2, calca: TN, estilo: 'curto', cabelo: CAB[0], bigode: true })}
      <g id="notaRec">${coroa('100', 130, 66)}</g>
      <g id="falaRec" opacity="0"><path d="M-190 -70 H190 Q220 -70 220 -40 V40 Q220 70 190 70 H40 L70 120 L-10 70 H-190 Q-220 70 -220 40 V-40 Q-220 -70 -190 -70 Z" fill="#fff" ${S4}/>${txt(0, 16, 44, AZ, '"Não aceitamos."', 'stroke-width="0"')}</g>
      ${balaoPensa('lembra', `<g transform="scale(.8)"><rect x="-90" y="-50" width="180" height="100" rx="8" fill="${AMc}" ${S4}/><g transform="translate(-30 0) scale(.5)">${coroa('100', 130, 66)}</g><path d="M30 -20 L70 20 M70 -20 L30 20" stroke="${AZ}" stroke-width="10" stroke-linecap="round"/></g>`, 220, 150)}`],
  ], [[fi(81) - .15, 1150, 600, 1.2], [wt(81, 'ouviu'), 1180, 600, 1.35], [fi(82) + .1, 1120, 560, 1.4]]);
}
function animaRecusa(t) {
  const da = p(t, fi(81) + .2, fi(81) + .7), volta = p(t, wt(81, 'ouviu') - .1, wt(81, 'ouviu') + .5);
  pose('rcl', { x: 800, y: 1000, s: .9, bE: [4, 0], bD: [lerp(-10, -90, eo(da)) + volta * 40, lerp(30, 40, da)], sob: resp(t, 1), pisca: pisca(t, 1), olhar: 6, h: lerp(4, -6, volta), boca: volta > .5 ? 'triste' : 'neutra', sobr: -volta * .6 });
  pose('rcx', { x: 1500, y: 700, s: .7, vira: -1, bE: [10, -30], bD: [lerp(-10, -85, eo(volta)), 20], sob: resp(t, 2), pisca: pisca(t, 2), olhar: -6, h: -4, boca: volta > 0 && volta < 1 ? 'fala' : 'reta' });
  const nx = lerp(lerp(860, 1060, eo(da)), 880, eo(volta)); tr('notaRec', `translate(${nx} ${lerp(720, 620, eo(da)) + volta * 80}) rotate(${-10 + volta * 20}) scale(.8)`);
  pop('falaRec', t, wt(81, 'ouviu') - .05, 1440, 340, .9, ff(81) - .2);
  pop('lembra', t, wt(81, 'esquece') - .2, 700, 360, 1, fi(82) + .2);
}
ANIMA.recusa = animaRecusa;
som(wt(81, 'ouviu') + .1, 'erro', .3); som(wt(81, 'esquece') - .2, 'pop', .4);

/* 28. O SENHOR DE SETENTA ANOS no caixa de Estocolmo */
{
  const fila = [0, 1, 2].map((k) => pessoa('sf' + k, { pele: PELES[(k * 3 + 1) % 6], roupa: [AZm, VD, AMm][k], casaco: [AZ, null, VD2][k], calca: TN, estilo: ['gorro', 'longo', 'curto'][k], cabelo: ['#e0b860', CAB[1], '#c79a4a'][k], gorroCor: VD, cachecol: [AM, AZm, null][k], itemD: k === 1 ? CEL(AZ) : CARTAO_MAO })).join('');
  const prateleira = [...Array(3)].map((_, r) => `<rect x="-800" y="${340 + r * 130}" width="1400" height="12" fill="${AZ2}" ${S4}/>` + [...Array(24)].map((_, i) => `<rect x="${-790 + i * 58}" y="${340 + r * 130 - 50 - rnd(i * 3 + r) * 20}" width="44" height="${50 + rnd(i * 3 + r) * 20}" rx="5" fill="${[VD, AM, '#fff', AZm, VDm, AMm][(i + r * 2) % 6]}" stroke="${TN}" stroke-width="3"/>`).join('')).join('');
  cena('senhor', fi(82) - .15, fi(87) + .1, [
    [0, `<rect x="-2000" y="-1000" width="7000" height="3000" fill="#eef3fb"/>${prateleira}<rect x="-2000" y="-1000" width="7000" height="1100" fill="${VD}"/>${txt(-100, 70, 60, '#fff', 'LIVS', 'stroke-width="0"')}`],
    [1, `${chao(1000, '#d6dde9')}<rect x="900" y="740" width="700" height="260" fill="${AZ}" ${S4}/><rect x="890" y="724" width="720" height="24" fill="${AZ2}" ${S4}/>
      <g id="esteira2">${[...Array(16)].map((_, k) => `<rect x="${910 + k * 42}" y="730" width="24" height="10" rx="4" fill="${AZm}"/>`).join('')}</g>
      <g transform="translate(1000 690)"><rect x="-40" y="-30" width="80" height="44" rx="6" fill="${AM}" ${S4}/><path d="M60 14 V-60 Q80 -80 100 -60 V14 Z" fill="${VDm}" ${S4}/></g>
      <g transform="translate(1180 680)">${maquininha('mq5', .8)}</g>
      ${pessoa('sc', { pele: PELES[2], roupa: VD, calca: TN, estilo: 'longo', cabelo: '#e0b860', cracha: AM })}
      <g transform="translate(1520 330)"><path d="M0 -330 V-60" stroke="${TN}" stroke-width="5"/><g id="soCartao"><rect x="-170" y="-70" width="340" height="150" rx="14" fill="#fff" ${S4}/><g transform="translate(-100 4)">${cartao(AZ2, 90, 58)}</g>
        <text x="40" y="-6" text-anchor="middle" font-family="Mont" font-weight="900" font-size="34" fill="${AZ}">ENDAST</text><text x="40" y="36" text-anchor="middle" font-family="Mont" font-weight="900" font-size="34" fill="${AZ}">KORT</text>
        <text x="0" y="66" text-anchor="middle" font-family="Mont" font-weight="800" font-size="20" fill="${AZ2}">só cartão</text></g></g>
      ${fila}
      ${pessoa('sr', { pele: PELES[2], roupa: '#fff', casaco: AZ2, calca: TN, velho: true, estilo: 'careca', bigode: true, oculos: true, cachecol: VD, sapato: '#3a2a1e',
        itemD: `<g id="srNota">${COROA_MAO}</g><g id="srCart" opacity="0">${CARTAO_MAO}</g>` })}
      <g id="pinpad" opacity="0"><rect x="-200" y="-260" width="400" height="520" rx="40" fill="${TN}" ${S4}/><rect x="-160" y="-220" width="320" height="120" rx="12" fill="${VDc}"/>
        <text x="0" y="-180" text-anchor="middle" font-family="Mont" font-weight="900" font-size="28" fill="${VD2}">SENHA (PIN)</text><text id="pinTxt" x="0" y="-122" text-anchor="middle" font-family="Mont" font-weight="900" font-size="54" fill="${AZ}">_ _ _ _</text>
        ${[0, 1, 2].map((j) => [0, 1, 2].map((i) => `<rect x="${-140 + i * 100}" y="${-70 + j * 90}" width="80" height="70" rx="12" fill="${AZm}"/><text x="${-100 + i * 100}" y="${-22 + j * 90}" text-anchor="middle" font-family="Mont" font-weight="900" font-size="34" fill="${TN}">${j * 3 + i + 1}</text>`).join('')).join('')}</g>
      <g id="duvidaSr" opacity="0">${txt(0, 0, 150, AM, '?')}</g>`],
  ], [[fi(82) - .15, 700, 560, .95], [fi(83) - .1, 820, 640, 1.2], [ff(83) - .3, 880, 600, 1.35], [fi(84) + .1, 1180, 560, 1.1], [ff(84), 1260, 520, 1.15], [fi(85) + .1, 900, 600, 1.25], [fi(87) + .1, 880, 600, 1.3]]);
}
function animaSenhor(t) {
  const chegaS = p(t, fi(82) + .1, fi(83) - .1), a = andar(t, .7, 1), m = chegaS > 0 && chegaS < 1;
  const mostra = eo(p(t, wt(83, 'nota') - .3, wt(83, 'nota') + .2)), tiraCartao = p(t, fi(85) - .1, fi(85) + .3);
  pose('sr', { x: lerp(300, 820, eio(chegaS)), y: 1010, s: .92, vira: 1, ...(m ? { pE: a.pE * .7, pD: a.pD * .7, sob: a.sob * .6, bE: a.bE } : { sob: resp(t, 1) * .7 }),
    bD: tiraCartao > 0 ? [lerp(-80, -96, tiraCartao), 60] : [lerp(-10, -80, mostra), lerp(20, 50, mostra)], t: 6, h: t > fi(85) + .6 && t < ff(86) + .2 ? -10 + Math.sin(t * 5) * 4 : 4, pisca: pisca(t, 1), olhar: t > fi(84) + .3 && t < ff(84) ? 2 : 6,
    boca: t > fi(85) + .5 ? 'triste' : 'neutra', sobr: t > fi(84) + .3 && t < ff(84) ? .7 : 0 });
  op('srNota', 1 - tiraCartao); op('srCart', tiraCartao);
  [0, 1, 2].forEach((k) => pose('sf' + k, { x: lerp(160, 560, eio(chegaS)) - k * 180, y: 1010, s: .86, vira: 1, ...(m ? { pE: a.pE, pD: a.pD, sob: a.sob } : { sob: resp(t, k + 2) }), bE: [4, 0], bD: [-14, 50], pisca: pisca(t, k + 2), olhar: 6, h: t > fi(85) ? 4 + Math.sin(t + k) * 3 : 0 }));
  const aponta = eo(p(t, wt(84, 'aponta') - .2, wt(84, 'aponta') + .2)) * (1 - p(t, fi(85), fi(85) + .3));
  pose('sc', { x: 1380, y: 760, s: .72, vira: -1, bE: [10, -30], bD: [lerp(-10, -150, aponta), lerp(30, 10, aponta)], sob: resp(t, 9), pisca: pisca(t, 9), olhar: lerp(-6, 6, aponta), h: aponta * -8, boca: aponta > .3 && aponta < .99 ? 'fala' : 'neutra' });
  tr('soCartao', `rotate(${Math.sin(t * 2.3) * 2 + Math.sin(t * 9) * 6 * p(t, wt(84, 'placa') - .1, wt(84, 'placa') + .1) * (1 - p(t, wt(84, 'placa') + .2, wt(84, 'placa') + .6))})`);
  tr('esteira2', `translate(${-((Math.min(t, fi(84)) * 50) % 42)} 0)`);
  const pin = p(t, fi(85) + .3, fi(85) + .7), pinS = p(t, ff(86), ff(86) + .3);
  op('pinpad', ss(pin) * (1 - pinS)); tr('pinpad', `translate(1450 520) scale(${pin ? .8 * back(pin) : 0})`);
  const dig = Math.floor(p(t, fi(85) + .8, wt(85, 'lembra')) * 2.99); $('pinTxt').textContent = ['* _ _ _', '* * _ _', '* * ? _'][Math.max(0, dig)];
  pop('duvidaSr', t, wt(85, 'lembra') - .1, 960, 300, .9, ff(86) + .1);
}
ANIMA.senhor = animaSenhor;
TIT.push([wt(84, 'só') - .2, ff(84) + .2, 'só cartão']);
som(wt(83, 'nota') - .1, 'papel', .4);  som(fi(85) + .3, 'pop', .35); [0, 1].forEach((k) => som(fi(85) + .9 + k * .5, 'clique', .35)); som(wt(85, 'lembra'), 'erro', .3);
