/* 15. DOIS APARTAMENTOS no mesmo prédio: o digital e o papel */
const celIcone = (s = 1, cor = VD) => `<g transform="scale(${s})"><rect x="-16" y="-28" width="32" height="56" rx="6" fill="${TN}"/><rect x="-12" y="-22" width="24" height="40" fill="#fff"/><path d="M0 -10 L8 -2 L0 6 L-8 -2 Z" fill="${cor}"/></g>`;
const mapaMini = (cor, s = .16) => `<g transform="scale(${s}) translate(${-MAPA.ptBR[0]} ${-MAPA.ptBR[1] + 40})"><path d="${MAPA.brasil}" fill="${cor}" stroke="#fff" stroke-width="14"/></g>`;
{
  const janelas = [...Array(4)].map((_, j) => [...Array(8)].map((_, i) => `<rect x="${340 + i * 160}" y="${-260 + j * 150}" width="110" height="100" rx="6" fill="${rnd(i + j * 9) > .4 ? AMc : AZ2}" ${S4}/><path d="M${395 + i * 160} ${-260 + j * 150} V${-160 + j * 150}" stroke="${TN}" stroke-width="3"/>`).join('')).join('');
  cena('dois', fi(34) - .15, fi(37) + .1, [
    [0, `${ceu('#cfe0f6')}${nuvem('dn1', 200, -260, 1.2)}${nuvem('dn2', 1700, -340, 1)}`],
    [.4, `${predios(10, -900, 1000, 420, 80)}`],
    [1, `${chao(960, '#b9c4d6')}<rect x="300" y="-320" width="1320" height="1280" fill="${VDc}" ${S4}/>${janelas}<rect x="280" y="-344" width="1360" height="30" fill="${AZ}" ${S4}/>
      <g transform="translate(960 -344)"><path d="M0 0 V-200" stroke="${TN}" stroke-width="8"/><g id="dFlag" transform="translate(0 -200)">${bandeiraBR('dBR')}</g></g>
      <rect x="320" y="420" width="640" height="540" fill="#eef3fb" ${S4}/><rect x="960" y="420" width="640" height="540" fill="${AMc}" ${S4}/>
      <rect x="320" y="880" width="640" height="80" fill="#c9b08a"/><rect x="960" y="880" width="640" height="80" fill="#b88d5e"/>
      <g transform="translate(420 520)"><rect x="0" y="0" width="210" height="130" rx="8" fill="${TN}" ${S4}/><rect x="10" y="10" width="190" height="104" fill="${AZ2}"/><path d="M70 40 L120 62 L70 84 Z" fill="#fff"/></g>
      <g transform="translate(880 880)"><path d="M-30 0 L-20 -60 H20 L30 0 Z" fill="#fff" ${S4}/><path d="M0 -60 Q-40 -120 -10 -170 M0 -60 Q30 -130 50 -150 M0 -60 Q-10 -110 20 -190" stroke="${VD}" stroke-width="14" fill="none" stroke-linecap="round"/></g>
      <g transform="translate(560 880)"><rect x="-150" y="-110" width="300" height="70" rx="20" fill="${AZ}" ${S4}/><rect x="-170" y="-60" width="340" height="60" rx="16" fill="${AZ2}" ${S4}/></g>
      <g transform="translate(400 760)"><rect x="-40" y="-60" width="70" height="40" rx="6" fill="${AM2}" ${S4}/><path d="M-36 -60 h62" stroke="#fff" stroke-width="2"/><g opacity=".7"><path d="M-46 -66 q10 -10 20 0 M0 -70 q12 -12 24 0" stroke="#999" stroke-width="2" fill="none"/></g></g>
      <g transform="translate(1100 500)"><rect x="0" y="0" width="160" height="200" fill="#fff" ${S4}/><rect x="0" y="0" width="160" height="40" fill="${VD}"/>${[...Array(12)].map((_, k) => `<rect x="${14 + (k % 4) * 36}" y="${56 + Math.floor(k / 4) * 44}" width="26" height="30" fill="${k < 5 ? VDc : AZc}"/>`).join('')}</g>
      <g transform="translate(1300 880)"><rect x="-140" y="-150" width="280" height="22" fill="#8a6a44" ${S4}/><path d="M-120 -128 V0 M120 -128 V0" stroke="#8a6a44" stroke-width="14"/>
        <g transform="translate(60 -186)"><rect x="-34" y="-36" width="68" height="72" rx="8" fill="${AZm}" ${S4}/><path d="M-34 -20 H34" stroke="${TN}" stroke-width="3"/></g>
        <g id="ppNotas">${[0, 1, 2, 3].map((k) => `<g transform="translate(${-70 + k * 10} ${-166 - k * 4}) rotate(${-6 + k * 5})"><g transform="scale(.6)">${cedula(['5', '10', '20', '2'][k], [VDc, AMc, AZc, VDc][k], 130, 66)}</g></g>`).join('')}</g></g>
      ${pessoa('dg', { pele: PELES[4], roupa: AZ2, calca: TN, estilo: 'curto', cabelo: CAB[3], barba: true, itemD: CEL_PIX })}
      ${pessoa('pp', { pele: PELES[0], roupa: VD, calca: AZ2, saia: AM, estilo: 'coque', cabelo: CAB[4], avental: '#fff', itemD: `<g id="ppNota">${CEDULA_MAO}</g>` })}
      ${[0, 1, 2].map((k) => `<g id="ntf${k}" opacity="0"><rect x="-120" y="-30" width="240" height="60" rx="16" fill="#fff" ${S4}/><path d="M-90 0 L-80 -10 L-70 0 L-80 10 Z" fill="${VD}"/>${txt(20, 11, 26, AZ, ['PIX recebido', 'PIX enviado', 'Pago'][k], 'stroke-width="0"')}</g>`).join('')}
      ${balaoPensa('bpD', `<g id="bpD1"><g transform="translate(0 -6)">${cedula('', VDc, 110, 56)}</g><path d="M-50 -46 L50 34 M50 -46 L-50 34" stroke="${AZ}" stroke-width="12" stroke-linecap="round"/></g><g id="bpD2" opacity="0">${mapaMini(AZ2)}${celIcone(1.1, AM)}</g>`)}
      ${balaoPensa('bpP', `<g id="bpP1"><g transform="translate(-30 -6)">${cedula('', VDc, 110, 56)}</g>${check('bpPok', 60, 0, .7).replace('opacity="0"', '')}</g><g id="bpP2" opacity="0">${mapaMini(VD)}<g transform="scale(.6)">${cedula('', AMc)}</g></g>`)}`],
  ], [[fi(34) - .15, 640, 700, 1.4], [ff(34) - .2, 660, 690, 1.45], [fi(35) - .05, 1280, 700, 1.4], [ff(35) - .2, 1260, 690, 1.45], [fi(36) + .4, 960, 330, .68], [fi(37) + .1, 960, 320, .66]]);
}
function animaDois(t) {
  tr('dn1', `translate(${200 + t * 10} -260) scale(1.2)`); tr('dn2', `translate(${1700 + t * 13} -340)`);
  tr('dFlag', `translate(0 -200) skewY(${Math.sin(t * 4) * 5})`);
  pose('dg', { x: 700, y: 950, s: .72, bE: [4, 0], bD: [-36 + Math.sin(t * 2) * 4, 128], sob: resp(t, 1), pisca: pisca(t, 1), h: 10, olhar: 6, boca: 'sorri' });
  for (let k = 0; k < 3; k++) { const a = fi(34) + .4 + k * .7; pop('ntf' + k, t, a, 640 + (k % 2) * 140, 520 - k * 70, .8, a + 1.6); }
  pop('bpD', t, wt(34, 'acha') - .1, 520, 520, .8, fi(37) - .3);
  const tro = p(t, fi(36) + .2, fi(36) + .5); op('bpD1', 1 - tro); op('bpD2', tro); op('bpP1', 1 - tro); op('bpP2', tro);
  const conta = Math.sin(t * 6) > 0 ? 1 : 0, dentro = p(t, fi(35) + .2, ff(35));
  pose('pp', { x: 1180, y: 950, s: .72, vira: 1, bE: [4, 0], bD: [-40 - conta * 18 * (dentro > 0 && dentro < 1 ? 1 : 0), 70], sob: resp(t, 2), pisca: pisca(t, 2), h: 10, olhar: 6, boca: 'neutra' });
  pop('bpP', t, wt(35, 'sabe') - .1, 1440, 520, .8, fi(37) - .3);
}
ANIMA.dois = animaDois;
som(fi(34) + .4, 'ding', .35);
som(wt(34, 'acha') - .1, 'pop', .5); som(wt(35, 'sabe') - .1, 'pop', .5); som(fi(36) + .2, 'whoosh', .4);

/* 16. GALERIA: conclusão rápida demais, todo mundo exagerando */
const cartaz = (id, linhas, cor = AM, flip = 1) => `<g id="${id}"><path d="M0 0 V200" stroke="#7a5a3a" stroke-width="10"/><g transform="translate(0 300) rotate(180) scale(${flip} 1)"><g id="${id}_b"><rect x="-170" y="-100" width="340" height="${linhas.length > 1 ? 170 : 110}" rx="10" fill="${cor}" ${S4}/>
  ${linhas.map((l, k) => `<text x="0" y="${-36 + k * 54}" text-anchor="middle" font-family="Mont" font-weight="900" font-size="40" fill="${AZ}">${l}</text>`).join('')}</g></g></g>`;
{
  const quadrinho = (x, y, w, h, k) => `<g transform="translate(${x} ${y})"><rect x="0" y="0" width="${w}" height="${h}" fill="#c9a050" ${S4}/><rect x="14" y="14" width="${w - 28}" height="${h - 28}" fill="${[AZc, VDc, AMc][k % 3]}"/>
    <circle cx="${w * .4}" cy="${h * .45}" r="${h * .2}" fill="${[AM, VD, AZ2][k % 3]}"/><rect x="${w * .5}" y="${h * .3}" width="${w * .3}" height="${h * .4}" fill="${[VD, AZ2, AM][k % 3]}" opacity=".85"/></g>`;
  cena('galeria', fi(37) - .15, fi(41) + .1, [
    [0, `<rect x="-2000" y="-1000" width="7000" height="3000" fill="#f3ecd6"/><path d="M-2000 140 H5000" stroke="#c9a050" stroke-width="10"/><path d="M-2000 760 H5000" stroke="#c9a050" stroke-width="8"/>
      ${quadrinho(-300, 300, 260, 320, 0)}${quadrinho(1660, 280, 300, 360, 1)}${quadrinho(2100, 320, 220, 280, 2)}${[0, 1, 2, 3].map((k) => `<path d="M${-200 + k * 760} 140 V40" stroke="${TN}" stroke-width="4"/><path d="M${-240 + k * 760} 40 H${-160 + k * 760} L${-180 + k * 760} 80 H${-220 + k * 760} Z" fill="${AMm}" ${S4}/>`).join('')}`],
    [1, `<rect x="-2000" y="900" width="7000" height="600" fill="#b88d5e"/>${[...Array(40)].map((_, k) => `<path d="M${-2000 + k * 180} 900 L${-2200 + k * 180} 1500" stroke="#a0784e" stroke-width="5"/>`).join('')}
      <g transform="translate(260 0)"><rect x="160" y="160" width="680" height="520" rx="10" fill="#c9a050" ${S4}/><rect x="190" y="190" width="620" height="460" fill="${AZc}" ${S4}/>
        <g transform="translate(500 420) scale(.5) translate(${-MAPA.ptBR[0]} ${-MAPA.ptBR[1] + 40})"><path d="${MAPA.brasil}" fill="${VD}" stroke="#fff" stroke-width="8"/></g>
        ${[...Array(20)].map((_, k) => `<g transform="translate(${250 + rnd(k) * 500} ${230 + rnd(k + 40) * 360})">${k % 2 ? `<g transform="scale(.36)">${cedula('', VDc)}</g>` : celIcone(.5)}</g>`).join('')}
        <rect x="380" y="700" width="240" height="44" rx="6" fill="#fff" ${S4}/><text x="500" y="731" text-anchor="middle" font-family="Mont" font-weight="900" font-size="22" fill="${AZ}">BRASIL · 2024</text></g>
      ${[200, 700, 1300, 1800].map((x) => `<g transform="translate(${x} 900)"><rect x="-10" y="-120" width="20" height="120" fill="${AM2}" ${S4}/><circle cy="-126" r="14" fill="${AM2}" ${S4}/></g>`).join('')}
      <path d="M200 790 Q450 840 700 790 M1300 790 Q1550 840 1800 790" stroke="${VD2}" stroke-width="10" fill="none"/>
      <g transform="translate(960 900)"><rect x="-200" y="-90" width="400" height="34" rx="6" fill="${AZ2}" ${S4}/><path d="M-170 -56 V0 M170 -56 V0" stroke="${AZ2}" stroke-width="16"/></g>
      ${pessoa('g1', { pele: PELES[1], roupa: AM2, casaco: AZ, calca: TN, estilo: 'grisalho', oculos: true, bigode: true, itemD: `<g id="g1c" opacity="0">${cartaz('cz1', ['O DINHEIRO', 'ACABA JÁ!'], AM)}</g>` })}
      ${pessoa('g2', { pele: PELES[5], roupa: VD, calca: AZ2, estilo: 'longo', cabelo: CAB[1], bolsa: AZ2, itemD: `<g id="g2c" opacity="0">${cartaz('cz2', ['O PIX FAZ', 'TUDO SOZINHO!'], '#fff', -1)}</g>` })}
      ${pessoa('g3', { pele: PELES[3], roupa: '#fff', calca: VD2, estilo: 'cacheado', cabelo: CAB[0] })}
      <g id="exag" opacity="0"><rect x="-150" y="-110" width="300" height="190" rx="20" fill="#fff" ${S4}/><path d="M-110 40 A110 110 0 0 1 110 40" fill="none" stroke="${AZc}" stroke-width="26"/><path d="M-110 40 A110 110 0 0 1 110 40" fill="none" stroke="${AM}" stroke-width="26" stroke-dasharray="120 400"/>
        <path d="M40 40 A110 110 0 0 1 110 40" fill="none" stroke="${VD}" stroke-width="26" opacity=".001"/><g id="agulha" transform="translate(0 40)"><path d="M-6 0 L0 -96 L6 0 Z" fill="${AZ}"/><circle r="12" fill="${AZ}"/></g>${txt(0, 66, 24, AZ, 'EXAGERO', 'stroke-width="0"')}</g>`],
  ], [[fi(37) - .15, 760, 420, 1.2], [fi(37) + 2.4, 800, 520, .98], [fi(38) + .1, 600, 620, 1.35], [fi(39) + .1, 1300, 620, 1.35], [fi(40) + .1, 960, 560, .98], [fi(41) + .1, 960, 540, 1.02]]);
}
function animaGaleria(t) {
  const l1 = p(t, fi(38) + .2, fi(38) + .55), l2 = p(t, fi(39) + .2, fi(39) + .55), ex = p(t, fi(40) + .1, fi(40) + .6);
  const infla = (u) => 1 + ex * .35 + Math.sin(t * 9) * .03 * ex;
  pose('g1', { x: 520, y: 1000, s: .82, bE: [6, 0], bD: [lerp(-10, -172, eo(l1)), lerp(20, 4, eo(l1))], sob: resp(t, 1) - l1 * 6, pisca: pisca(t, 1), h: lerp(-8, 6, l1), olhar: lerp(-5, 6, l1), boca: l1 > .5 ? 'fala' : 'neutra', sobr: -l1 * .6 });
  op('g1c', l1 > 0 ? 1 : 0); tr('cz1_b', `scale(${infla()})`);
  pose('g2', { x: 1400, y: 1000, s: .82, vira: -1, bE: [6, 0], bD: [lerp(-10, -172, eo(l2)), lerp(20, 4, eo(l2))], sob: resp(t, 2) - l2 * 6, pisca: pisca(t, 2), h: lerp(-10, 6, l2), olhar: lerp(-5, 6, l2), boca: l2 > .5 ? 'sorri' : 'neutra', sobr: l2 * .6 });
  op('g2c', l2 > 0 ? 1 : 0); tr('cz2_b', `scale(${infla()})`);
  const nao = ex > 0 ? Math.sin(t * 8) * 12 * (1 - p(t, fi(40) + 1.4, fi(40) + 1.8)) : 0;
  pose('g3', { x: 960, y: 1030, s: .86, bE: [-10, -110], bD: [10, 110], sob: resp(t, 3), pisca: pisca(t, 3), h: nao + (ex ? 0 : -8), olhar: ex ? 0 : -6, boca: ex > .5 ? 'reta' : 'neutra', t: ex * -3 });
  pop('exag', t, fi(40) + .1, 960, 190, .8, fi(41) - .2); tr('agulha', `translate(0 40) rotate(${lerp(-80, 62, eo(ex)) + Math.sin(t * 14) * 4 * ex})`);
}
ANIMA.galeria = animaGaleria;
som(fi(38) + .3, 'whoosh', .4); som(fi(39) + .3, 'whoosh', .4); som(fi(40) + .15, 'pop', .5);

/* 17. VIAGEM: do Brasil para a Suécia; "lá não tem PIX" */
{
  const casasSE = [...Array(9)].map((_, i) => { const x = 3960 + i * 170, h = 220 + rnd(i * 4) * 140, c = [AMm, VDm, '#fff', AMc, AZm][i % 5];
    return `<path d="M${x} 900 V${900 - h} L${x + 80} ${860 - h - 40} L${x + 160} ${900 - h} V900 Z" fill="${c}" ${S4}/>${[0, 1, 2].map((j) => `<rect x="${x + 28 + (j % 2) * 64}" y="${930 - h + j * 60}" width="38" height="40" fill="${AZ2}" opacity=".85"/>`).join('')}`; }).join('');
  cena('viagem', fi(41) - .15, fi(43) + .1, [
    [0, `${ceu('#bcd6f5')}<rect x="2600" y="-2000" width="9000" height="5000" fill="#d7e3f4"/>${[...Array(14)].map((_, k) => nuvem('vn' + k, -200 + k * 420, -100 + rnd(k) * 400, .8 + rnd(k + 1) * .8)).join('')}`],
    [.5, `<path d="M-2000 900 Q0 820 1400 900 Q2000 940 2400 1000 L2400 1600 H-2000 Z" fill="${VD}" ${S4}/>${palmeira(300, 900, .7)}${palmeira(700, 880, .8)}${palmeira(1200, 900, .7)}
      <rect x="2400" y="920" width="900" height="600" fill="${AZ2}"/>${[...Array(10)].map((_, k) => `<path d="M${2450 + k * 90} 960 q20 -12 40 0" stroke="#fff" stroke-width="5" fill="none"/>`).join('')}
      <path d="M3000 900 L3300 560 L3500 760 L3700 520 L4000 900 Z" fill="#fff" ${S4}/><path d="M3260 610 L3300 560 L3340 610 Z M3660 570 L3700 520 L3740 570 Z" fill="${AZc}"/>
      <rect x="3300" y="900" width="4000" height="700" fill="#e8eef7" ${S4}/>${casasSE}
      <g transform="translate(3620 0) scale(.8) translate(0 225)"><rect x="-500" y="560" width="1000" height="340" fill="#fff" ${S4}/><rect x="-500" y="560" width="1000" height="60" fill="${AZ}" ${S4}/>${txt(0, 606, 44, AM, 'ESTOCOLMO', 'stroke-width="0"')}
        ${[...Array(9)].map((_, k) => `<rect x="${-460 + k * 104}" y="650" width="84" height="200" fill="${AZc}" ${S4}/>`).join('')}
        <g transform="translate(380 480)"><path d="M0 80 V-120" stroke="${TN}" stroke-width="8"/><g id="vFlag" transform="translate(0 -120)">${bandeiraSE('vSE')}</g></g></g>`],
    [1, `<g id="aviao"><path d="M-200 -10 Q-210 -50 -160 -54 L170 -54 Q240 -50 250 -10 Q240 30 170 34 L-160 34 Q-210 30 -200 -10 Z" fill="#fff" ${S4}/><path d="M-160 4 H230" stroke="${VD}" stroke-width="12"/>
        ${[...Array(9)].map((_, k) => `<circle cx="${-110 + k * 34}" cy="-22" r="9" fill="${AZ2}"/>`).join('')}<path d="M200 -36 Q234 -34 240 -14 H200 Z" fill="${AZ2}"/>
        <path d="M-150 -50 L-210 -150 H-160 L-90 -50 Z" fill="${AM}" ${S4}/><path d="M-40 10 L-120 110 H-60 L60 10 Z" fill="${AZ}" ${S4}/><path d="M-30 -40 L-90 -110 H-50 L30 -40 Z" fill="${AZ}" ${S4}/></g>
      <g id="semPix" opacity="0"><circle r="150" fill="#fff" ${S4}/><path d="M0 -84 L84 0 L0 84 L-84 0 Z" fill="${VD}" ${S4}/><path d="M0 -36 L36 0 L0 36 L-36 0 Z" fill="#fff"/>
        <circle r="128" fill="none" stroke="${AZ}" stroke-width="26"/><path d="M-90 -90 L90 90" stroke="${AZ}" stroke-width="26"/></g>`],
  ], [...Array(9)].map((_, k) => { const tt = lerp(fi(41) - .15, fi(42) + .7, k / 8), u = p(tt, fi(41) - .3, fi(42) + .7); return [tt, lerp(400, 4300, eio(u)) + 60, k < 8 ? 600 : 640, k < 8 ? 1.05 : 1.0]; }).concat([[fi(43) + .1, 4400, 560, 1.06]]));
}
function animaViagem(t) {
  const u = p(t, fi(41) - .3, fi(42) + .7), x = lerp(400, 4300, eio(u)), y = 480 - Math.sin(u * Math.PI) * 220 + p(t, fi(42), fi(42) + .7) * 260;
  tr('aviao', `translate(${x} ${y + Math.sin(t * 3) * 6}) rotate(${Math.cos(u * Math.PI) * -6 + p(t, fi(42), fi(42) + .7) * 4}) scale(${lerp(.9, .6, p(t, fi(42), fi(42) + .7))})`);
  op('aviao', 1 - p(t, fi(42) + .6, fi(42) + .9));
  for (let k = 0; k < 14; k++) tr('vn' + k, `translate(${-200 + k * 420 - t * 30 * (1 + rnd(k))} ${-100 + rnd(k) * 400}) scale(${.8 + rnd(k + 1) * .8})`);
  tr('vFlag', `translate(0 -120) skewY(${Math.sin(t * 4) * 5})`);
  const sp = p(t, wt(42, 'não') - .15, wt(42, 'não') + .15); op('semPix', sp ? 1 : 0); tr('semPix', `translate(4560 300) scale(${sp ? lerp(1.8, 1, eo(sp)) : 0}) rotate(${(1 - eo(sp)) * -16})`);
}
ANIMA.viagem = animaViagem;
som(fi(41), 'aviao', .45); som(wt(42, 'não') + .1, 'carimbo', .7);

/* 18. LOJA em Estocolmo: encosta o cartão, encosta o celular */
{
  const prat = [...Array(3)].map((_, r) => `<rect x="80" y="${260 + r * 170}" width="700" height="14" fill="#c8a06a" ${S4}/>` + [...Array(7)].map((_, i) => { const x = 110 + i * 96, y = 260 + r * 170, k = r * 7 + i;
    return k % 3 === 0 ? `<rect x="${x}" y="${y - 70}" width="40" height="70" rx="6" fill="${[AMc, '#fff', VDc][k % 3]}" ${S4}/><path d="M${x + 20} ${y - 70} v-12" stroke="${TN}" stroke-width="3"/><path d="M${x + 20} ${y - 92} q-6 8 0 12 q6 -4 0 -12" fill="${AM}"/>`
      : k % 3 === 1 ? `<rect x="${x - 10}" y="${y - 60}" width="70" height="60" rx="14" fill="${[AZm, VDm, AMm][k % 3]}" ${S4}/>` : `<path d="M${x} ${y} L${x + 10} ${y - 80} H${x + 40} L${x + 50} ${y} Z" fill="${[VD, AZ2, AM][k % 3]}" ${S4}/>`; }).join('')).join('');
  cena('loja', fi(43) - .15, fi(45) + .1, [
    [0, `<rect x="-2000" y="-1000" width="7000" height="3000" fill="#f4efe4"/>${[...Array(30)].map((_, k) => `<rect x="${-1000 + k * 140}" y="-1000" width="6" height="3000" fill="#e6dcc8"/>`).join('')}
      <g transform="translate(1180 160)"><rect x="0" y="0" width="560" height="420" fill="#d9e6f6" ${S4}/><path d="M280 0 V420 M0 210 H560" stroke="${TN}" stroke-width="6"/><g id="neveLoja">${[...Array(40)].map((_, k) => `<circle id="nl${k}" r="${3 + rnd(k) * 4}" fill="#fff"/>`).join('')}</g>
        <path d="M20 420 Q140 360 260 400 Q400 350 540 410 V420 H20 Z" fill="#fff"/></g>${prat}
      ${[0, 1, 2].map((k) => `<g transform="translate(${300 + k * 600} 0)"><path d="M0 0 V80" stroke="${TN}" stroke-width="3"/><path d="M-40 80 H40 L28 120 H-28 Z" fill="${[AM, VD, '#fff'][k]}" ${S4}/></g>`).join('')}`],
    [1, `${chao(940, '#d8c3a0')}<rect x="900" y="700" width="700" height="240" fill="${AZ}" ${S4}/><rect x="880" y="680" width="740" height="30" fill="#e6dcc8" ${S4}/>
      <g transform="translate(1110 640)">${maquininha('mq1', .9)}</g>
      ${pessoa('lj0', { pele: PELES[2], roupa: VD, calca: TN, estilo: 'longo', cabelo: '#e0b860', cracha: AM })}
      ${pessoa('lj1', { pele: PELES[4], roupa: AM, casaco: AZ2, calca: TN, estilo: 'gorro', gorroCor: VD, cachecol: AMm, itemD: `<g transform="scale(1.3)">${CARTAO_MAO}</g>` })}
      ${pessoa('lj2', { pele: PELES[1], roupa: '#fff', casaco: VD2, calca: AZ2, estilo: 'coque', cabelo: '#c79a4a', cachecol: AZm, itemD: `<g transform="scale(1.2)">${CEL(AZ)}</g>` })}
      ${pessoa('lj3', { pele: PELES[0], roupa: AZm, casaco: AZ, calca: TN, estilo: 'curto', cabelo: CAB[1], barba: true, itemD: `<g transform="scale(1.3)">${CARTAO_MAO}</g>` })}`],
  ], [[fi(43) - .15, 1100, 560, 1.0], [fi(44) - .1, 1150, 600, 1.2], [wt(44, 'cartão') + .3, 1230, 620, 1.45], [wt(44, 'celular'), 1230, 620, 1.45], [fi(45) + .1, 1200, 600, 1.35]]);
}
function animaLoja(t) {
  for (let k = 0; k < 40; k++) tr('nl' + k, `translate(${rnd(k) * 560 + Math.sin(t + k) * 10} ${((rnd(k + 5) * 420 + t * (40 + rnd(k) * 30)) % 420)})`);
  pose('lj0', { x: 1420, y: 760, s: .7, vira: -1, bE: [10, -40], bD: [-20, 50], sob: resp(t, 1), pisca: pisca(t, 1), olhar: -6, boca: 'sorri' });
  // fila anda: o primeiro paga com cartão, o segundo com o celular, o terceiro espera com o cartão
  const t1 = wt(44, 'cartão'), t2 = wt(44, 'celular');
  const tap = (tt) => eo(p(t, tt - .5, tt - .1)) * (1 - p(t, tt + .5, tt + .9));
  const sai1 = p(t, t1 + .6, t1 + 1.6), a = andar(t, 1, 0);
  pose('lj1', { x: lerp(960, 300, eio(sai1)), y: 1000, s: .86, vira: sai1 > 0 ? -1 : 1, bE: [4, 0], bD: [lerp(-20, -96, tap(t1)), lerp(40, 70, tap(t1))], ...(sai1 > 0 && sai1 < 1 ? { pE: a.pE, pD: a.pD, sob: a.sob } : { sob: resp(t, 2) }), pisca: pisca(t, 2), olhar: 6, h: 6, op: 1 - p(sai1, .7, 1) });
  const v2 = p(t, t1 + .6, t1 + 1.4), m2 = v2 > 0 && v2 < 1, a2 = andar(t, 1, 1);
  pose('lj2', { x: lerp(560, 960, eio(v2)), y: 1010, s: .86, bE: [4, 0], bD: m2 ? a2.bD : [lerp(-30, -100, tap(t2)), lerp(110, 80, tap(t2))], ...(m2 ? { pE: a2.pE, pD: a2.pD, sob: a2.sob } : { sob: resp(t, 3) }), pisca: pisca(t, 3), olhar: 6, h: 6 });
  pose('lj3', { x: lerp(260, 560, eio(p(t, t1 + .8, t1 + 1.8))), y: 1020, s: .86, bE: [4, 0], bD: [-6, 20], sob: resp(t, 4), pisca: pisca(t, 4), olhar: 6 });
  const ok1 = p(t, t1, t1 + .25) * (1 - p(t, t1 + .9, t1 + 1.1)), ok2 = p(t, t2, t2 + .25) * (1 - p(t, ff(44), ff(44) + .2));
  op('mq1_ok', Math.max(ok1, ok2)); op('mq1_w', Math.max(tap(t1), tap(t2)) * (Math.sin(t * 20) > 0 ? 1 : .5)); $('mq1_t').textContent = Math.max(ok1, ok2) > .5 ? 'APROVADO' : 'APROXIME';
}
ANIMA.loja = animaLoja;
som(wt(44, 'cartão'), 'bip', .6); som(wt(44, 'celular'), 'bip', .6);
