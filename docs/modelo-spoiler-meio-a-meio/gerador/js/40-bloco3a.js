/* ===== BLOCO 3a: a lei sueca, comida e remédio, o exagero das redes, a porta de emergência (113–131) ===== */
/* fachada de loja com toldo listrado, vitrine e porta (pés no chão em y) */
const fachada = (x, y, w, h, cor, nome, toldo, vitrine = '') => `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="${cor}" ${S4}/>
  <rect x="${-w / 2 - 10}" y="${-h - 70}" width="${w + 20}" height="76" fill="${toldo}" ${S4}/>${txt(0, -h - 18, 40, '#fff', nome, 'stroke-width="0"')}
  ${[...Array(Math.round(w / 70))].map((_, k) => `<path d="M${-w / 2 + k * 70} ${-h + 6} h70 l-8 46 h-54 Z" fill="${k % 2 ? toldo : '#fff'}" ${S4}/>`).join('')}
  <rect x="${-w / 2 + 30}" y="${-h + 80}" width="${w - 200}" height="${h - 180}" fill="#cfe6fb" ${S4}/>${vitrine}
  <rect x="${w / 2 - 150}" y="-270" width="120" height="270" fill="${AZ}" ${S4}/><circle cx="${w / 2 - 50}" cy="-140" r="8" fill="${AM}"/></g>`;
const cruzVerde = (s = 1) => `<g transform="scale(${s})"><rect x="-14" y="-40" width="28" height="80" fill="${VD}" ${S4}/><rect x="-40" y="-14" width="80" height="28" fill="${VD}" ${S4}/></g>`;
const produtos = (w, k0) => [...Array(Math.floor(w / 34))].map((_, k) => `<rect x="${k * 34}" y="${-30 - rnd(k + k0) * 20}" width="26" height="${30 + rnd(k + k0) * 20}" rx="3" fill="${[VD, AM, AZm, '#fff', VDc][(k + k0) % 5]}" stroke="${TN}" stroke-width="2.5"/>`).join('');
const xVermelho = (s = 1) => `<g transform="scale(${s})"><circle r="40" fill="#fff" ${S4}/><path d="M-18 -18 L18 18 M18 -18 L-18 18" stroke="${AZ}" stroke-width="10" stroke-linecap="round"/></g>`;
const okVerde = (s = 1) => `<g transform="scale(${s})"><circle r="40" fill="${VD}" ${S4}/><path d="M-18 0 L-5 14 L20 -14" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const insulina = (s = 1) => `<g transform="scale(${s})"><rect x="-90" y="-16" width="180" height="32" rx="16" fill="#fff" ${S4}/><rect x="-30" y="-16" width="60" height="32" fill="${AZc}" ${S4}/><rect x="90" y="-10" width="30" height="20" rx="6" fill="${AZ2}" ${S4}/><path d="M-90 0 H-120" stroke="${TN}" stroke-width="4"/></g>`;
const tenis = (s = 1, cor = AM) => `<g transform="scale(${s})"><path d="M-60 10 V-26 Q-60 -40 -44 -40 H-10 L20 -14 L58 -6 Q70 -2 70 10 Z" fill="${cor}" ${S4}/><rect x="-62" y="8" width="134" height="14" rx="6" fill="#fff" ${S4}/><path d="M-30 -30 L0 -16 M-34 -20 L-6 -8" stroke="#fff" stroke-width="5"/></g>`;

/* 37. LEI: a Suécia volta um pedaço; 1º de julho de 2026, lei nova (113–114) */
{
  cena('lei', fi(113) - .15, fi(115) + .1, [
    [0, `${ceu('#d4e3f5')}${nuvem('le1', 200, 120, 1.1)}${nuvem('le2', 1500, 80, 1)}${nuvem('le3', 2600, 150, 1.2)}`],
    [.5, `${[...Array(10)].map((_, i) => predio(-900 + i * 420, 760, 360, 200 + rnd(i + 1100) * 200, ['#fff', AMc, AZc][i % 3], AZm, i + 1100, .3)).join('')}`],
    [1, `${chao(900, '#d8d2c4')}<rect x="-3000" y="900" width="12000" height="40" fill="#c4bba8"/>
      <g transform="translate(960 0)"><rect x="-560" y="380" width="1120" height="420" fill="#fff" ${S4}/><path d="M-620 390 L0 160 L620 390 Z" fill="${AZc}" ${S4}/><path d="M-520 380 L0 200 L520 380" fill="none" stroke="${AZm}" stroke-width="6"/>
        ${[...Array(9)].map((_, k) => `<rect x="${-480 + k * 118}" y="420" width="44" height="380" fill="#eef2f8" ${S4}/><rect x="${-490 + k * 118}" y="404" width="64" height="20" fill="#fff" ${S4}/>`).join('')}
        ${[0, 1, 2].map((k) => `<rect x="${-640 + k * 20}" y="${800 + k * 34}" width="${1280 - k * 40}" height="34" fill="#e7e2d6" ${S4}/>`).join('')}
        <path d="M-700 900 V200 M700 900 V200" stroke="#7a5a3a" stroke-width="10"/><g id="leF1" transform="translate(-696 200) scale(.8)">${bandeiraSE('leS1')}</g><g id="leF2" transform="translate(704 200) scale(.8)">${bandeiraSE('leS2')}</g>
        ${txt(0, 300, 46, AZ, 'RIKSDAG', 'stroke-width="0"')}</g>
      <g transform="translate(960 0)"><rect x="-90" y="760" width="180" height="140" fill="#8a6a44" ${S4}/><path d="M-120 760 L120 760 L100 720 H-100 Z" fill="#a07a50" ${S4}/></g>
      ${pessoa('le0', { pele: PELES[2], roupa: '#fff', casaco: AZ2, calca: TN, estilo: 'longo', cabelo: '#e0b860', cachecol: AM, itemD: CARTAO_MAO })}
      <g id="leDoc" opacity="0"><rect x="-150" y="-200" width="300" height="400" rx="8" fill="#fff" ${S4}/><rect x="-150" y="-200" width="300" height="70" rx="8" fill="${AZ2}"/>${txt(0, -150, 44, '#fff', 'LAG', 'stroke-width="0"')}
        ${[...Array(8)].map((_, k) => `<rect x="-110" y="${-100 + k * 34}" width="${k % 3 === 2 ? 140 : 220}" height="12" rx="6" fill="#d7dbe3"/>`).join('')}
        <g id="leCarimbo" opacity="0" transform="translate(40 130) rotate(-12)"><rect x="-110" y="-44" width="220" height="88" rx="10" fill="none" stroke="${VD}" stroke-width="9"/>${txt(0, 14, 40, VD, '1/7/2026', 'stroke-width="0"')}</g></g>`],
  ], [[fi(113) - .15, 960, 520, .85], [wt(113, 'voltar'), 760, 600, 1.05], [fi(114) + .2, 960, 560, 1.0], [wt(114, 'vigor'), 960, 520, 1.15], [fi(115) + .1, 960, 520, 1.2]]);
}
function animaLei(t) {
  [['le1', 200, 120, 1.1], ['le2', 1500, 80, 1], ['le3', 2600, 150, 1.2]].forEach(([id, x, y, s], k) => tr(id, `translate(${x + t * (9 + k * 3)} ${y}) scale(${s})`));
  tr('leF1', `translate(-696 200) scale(.8) skewY(${Math.sin(t * 3.5) * 4})`); tr('leF2', `translate(704 200) scale(.8) skewY(${Math.sin(t * 3.5 + 1) * 4})`);
  // a sueca segue andando para a direita e, no "voltar um pedaço", dá meia-volta e volta uns passos
  const ida = p(t, fi(113) - .3, wt(113, 'voltar') - .2), volta = p(t, wt(113, 'voltar'), ff(113) + .3), a = andar(t, 1, 2);
  const x = lerp(lerp(-100, 820, eio(ida)), 560, eio(volta)), mv = (ida > 0 && ida < 1) || (volta > 0 && volta < 1);
  pose('le0', { x, y: 900, s: .9, vira: volta > 0 ? -1 : 1, ...(mv ? { pE: a.pE, pD: a.pD, sob: a.sob, bE: a.bE, bD: a.bD } : { sob: resp(t, 2), bD: [-14, 40] }), pisca: pisca(t, 2), olhar: 6, boca: 'neutra',
    op: 1 - p(t, fi(114) + 1, fi(114) + 1.4) });
  // a lei cai no púlpito e leva o carimbo da data
  const d = p(t, wt(114, 'julho') - .3, wt(114, 'julho') + .2); op('leDoc', d > 0 ? 1 : 0); tr('leDoc', `translate(960 ${lerp(-300, 540, eo(d))}) rotate(${(1 - eo(d)) * -20}) scale(${lerp(.8, 1, d)})`);
  const c = p(t, wt(114, 'vigor') - .1, wt(114, 'vigor') + .1); op('leCarimbo', c > 0 ? 1 : 0); tr('leCarimbo', `translate(40 130) rotate(-12) scale(${lerp(2, 1, eo(c))})`);
}
ANIMA.lei = animaLei;
TIT.push([wt(114, '1º') - .1, ff(114) + .1, '1º jul. 2026', 'entra em vigor uma lei nova na Suécia']);
som(wt(114, 'julho') + .15, 'papel', .3); som(wt(114, 'vigor'), 'carimbo', .5);

/* 38. MERCADO E FARMÁCIA aceitam nota; teto de 5.920 coroas; banco recebe depósito (115–117) */
{
  const mercadoVit = `<g transform="translate(-250 -320)">${[0, 1, 2].map((k) => `<g transform="translate(0 ${k * 70})"><rect x="0" y="0" width="300" height="8" fill="#8a6a44"/>${produtos(300, k * 7)}</g>`).join('')}</g>`;
  const apotekVit = `<g transform="translate(-140 -230)">${cruzVerde(1.4)}</g>`;
  cena('apotek', fi(115) - .15, fi(118) + .1, [
    [0, `${ceu('#d4e3f5')}${nuvem('apn1', 300, 100, 1)}${nuvem('apn2', 1800, 70, 1.1)}`],
    [.5, `${[...Array(12)].map((_, i) => predio(-900 + i * 380, 700, 330, 180 + rnd(i + 1200) * 200, ['#fff', AMc, AZc, VDc][i % 4], AZm, i + 1200, .3)).join('')}`],
    [1, `${chao(920, '#d8d2c4')}<rect x="-3000" y="920" width="12000" height="40" fill="#c4bba8"/>
      ${fachada(600, 920, 800, 520, '#fff', 'MATBUTIK', VD, mercadoVit)}${fachada(1560, 920, 600, 520, '#fff', 'APOTEK', VD2, apotekVit)}
      <g transform="translate(2600 920)"><rect x="-380" y="-560" width="760" height="560" fill="#eef2f8" ${S4}/>${[...Array(5)].map((_, k) => `<rect x="${-340 + k * 150}" y="-520" width="60" height="520" fill="#fff" ${S4}/>`).join('')}
        <rect x="-400" y="-620" width="800" height="70" fill="${AZ2}" ${S4}/>${txt(0, -570, 44, '#fff', 'BANK', 'stroke-width="0"')}
        <g transform="translate(120 -260)"><rect x="-110" y="-150" width="220" height="300" rx="14" fill="${AZ}" ${S4}/><rect x="-80" y="-120" width="160" height="90" rx="6" fill="${AZc}"/>${txt(0, -64, 22, AZ, 'INSÄTTNING', 'stroke-width="0"')}
          <rect x="-70" y="10" width="140" height="18" rx="8" fill="${TN}"/><g id="apDep" opacity="0">${coroa('500', 110, 56)}</g><path d="M-60 60 H60 M-60 90 H60" stroke="#fff" stroke-width="6" opacity=".5"/></g></g>
      ${pessoa('ap0', { pele: PELES[1], roupa: AM, calca: TN, estilo: 'coque', cabelo: CAB[1], avental: VD, cracha: AZ2 })}
      <g transform="translate(600 0)"><rect x="-120" y="700" width="420" height="220" fill="${VD2}" ${S4}/><rect x="-140" y="680" width="460" height="30" rx="6" fill="#fff" ${S4}/><rect x="180" y="620" width="100" height="62" rx="6" fill="${TN}" ${S4}/><rect x="190" y="630" width="80" height="34" fill="${VDc}"/></g>
      <g id="apPilha">${[...Array(12)].map((_, k) => `<g id="apN${k}" opacity="0"><g transform="scale(.6)">${coroa(['500', '200', '100'][k % 3])}</g></g>`).join('')}</g>
      <g id="apTeto" opacity="0"><path d="M-140 0 H140" stroke="${AM}" stroke-width="10" stroke-dasharray="20 12"/><rect x="-150" y="-60" width="300" height="46" rx="23" fill="${AM}" ${S4}/>${txt(0, -26, 30, AZ, 'TETO', 'stroke-width="0"')}</g>
      ${pessoa('ap1', { pele: PELES[2], roupa: '#fff', casaco: VD2, calca: TN, velho: true, estilo: 'careca', bigode: true, oculos: true, cachecol: AM, itemD: COROA_MAO })}
      <g id="apOk" opacity="0">${okVerde(1)}</g><g id="apOk2" opacity="0">${okVerde(1)}</g>
      ${pessoa('ap2', { pele: PELES[4], roupa: AZm, casaco: AZ2, calca: TN, estilo: 'longo', cabelo: '#e0b860', bolsa: AM, itemD: COROA_MAO })}`],
  ], [[fi(115) - .15, 700, 520, 1.15], [wt(115, 'farmácia'), 1000, 500, .9], [wt(115, 'aceitar') - .2, 720, 480, 1.2], [ff(115), 760, 480, 1.25], [wt(116, '5') - .2, 820, 500, 1.3], [ff(116), 840, 500, 1.3], [fi(117) + .8, 2550, 460, 1.1], [ff(117), 2620, 490, 1.25], [fi(118) + .1, 2620, 490, 1.27]]);
}
function animaApotek(t) {
  tr('apn1', `translate(${300 + t * 10} 100)`); tr('apn2', `translate(${1800 + t * 12} 70) scale(1.1)`);
  const aceita = wt(115, 'aceitar'), c = chega(t, fi(115) - .3, wt(115, 'são') - .2, -200, 360, 1);
  const entrega = eio(p(t, aceita - .4, aceita)) * (1 - eio(p(t, aceita + .5, aceita + .9)));
  pose('ap1', { s: .9, y: 920, ...c, vira: 1, bD: [lerp(-14, -80, entrega), lerp(40, 70, entrega)], bE: [-6, -20], sob: c.sob ?? resp(t, 1), pisca: pisca(t, 1), olhar: 6, boca: t > aceita + .3 ? 'sorri' : 'neutra' });
  pose('ap0', { x: 820, y: 900, s: .86, vira: -1, bE: [-10, -40], bD: [lerp(8, -70, eio(p(t, aceita - .2, aceita + .2)) * (1 - p(t, aceita + .6, aceita + 1))), 60], sob: resp(t, 2), pisca: pisca(t, 2), olhar: 6, boca: 'sorri' });
  pop('apOk', t, aceita + .25, 690, 560, 1, ff(115) + .2);
  // farmácia também (na palavra "farmácia" um check na porta)
  pop('apOk2', t, wt(115, 'farmácia'), 1560, 300, 1.2, ff(115) + .2);
  // teto: a pilha de notas cresce até a linha
  const t5 = wt(116, '5');
  for (let k = 0; k < 12; k++) { const u = p(t, wt(116, 'teto') + k * .14, wt(116, 'teto') + k * .14 + .25);
    op('apN' + k, u > 0 ? 1 - p(t, fi(117) + .3, fi(117) + .6) : 0); tr('apN' + k, `translate(${640 + (k % 2) * 8} ${lerp(500, 668 - k * 12, eo(u))}) rotate(${(k % 3 - 1) * 4})`); }
  const te = p(t, t5 - .2, t5 + .2); op('apTeto', ss(te) * (1 - p(t, fi(117) + .3, fi(117) + .6))); tr('apTeto', `translate(644 ${520}) scale(${te ? back(te) : 0})`);
  // no banco: a moça deposita as notas na máquina
  const c2 = chega(t, fi(117) + .2, wt(117, 'lugar'), 1900, 2560, 3), dep = p(t, wt(117, 'depositar') - .3, wt(117, 'depositar') + .5);
  pose('ap2', { s: .9, y: 920, ...c2, vira: 1, bD: [lerp(-14, -84, eio(dep) * (1 - p(t, ff(117), ff(117) + .4))), lerp(40, 80, dep)], bE: [-6, -20], sob: c2.sob ?? resp(t, 3), pisca: pisca(t, 3), olhar: 6, boca: 'neutra', op: t > fi(117) ? 1 : 0 });
  const ent = p(t, wt(117, 'dinheiro'), wt(117, 'dinheiro') + .6); op('apDep', ent > 0 && ent < 1 ? 1 : 0); tr('apDep', `translate(0 ${lerp(-10, 30, ent)}) scale(1 ${1 - ent * .8})`);
}
ANIMA.apotek = animaApotek;
TIT.push([wt(115, 'obrigados') - .1, ff(115) + .1, 'mercado e farmácia', 'obrigados a aceitar dinheiro vivo']);
TIT.push([wt(116, '5') - .1, ff(116) + .2, '5.920 coroas', 'teto por compra']);
TIT.push([wt(117, 'garantir') - .1, ff(117) + .1, 'depósito garantido', 'os bancos têm que receber a nota']);
som(wt(115, 'aceitar') + .25, 'ding', .3); som(wt(116, 'teto'), 'papel', .2); som(wt(116, '5') - .1, 'pop', .3); som(wt(117, 'depositar') + .1, 'papel', .25); som(fi(117) + .3, 'whoosh', .25);

/* 39. COMIDA E REMÉDIO: o tênis pode esperar, a insulina não (118–122) */
{
  const tenisVit = `<g transform="translate(-160 -220)">${[0, 1, 2].map((k) => `<g transform="translate(${k * 120} ${k % 2 * 30})">${tenis(.9, [AM, VD, AZm][k])}</g>`).join('')}</g>`;
  cena('insulina', fi(118) - .15, fi(123) + .1, [
    [0, `${ceu('#d4e3f5')}${nuvem('in1n', 400, 110, 1)}${nuvem('in2n', 2200, 70, 1.1)}`],
    [.5, `${[...Array(12)].map((_, i) => predio(-900 + i * 380, 700, 330, 180 + rnd(i + 1300) * 200, ['#fff', AMc, AZc, VDc][i % 4], AZm, i + 1300, .3)).join('')}`],
    [1, `${chao(920, '#d8d2c4')}<rect x="-3000" y="920" width="12000" height="40" fill="#c4bba8"/>
      ${fachada(300, 920, 700, 520, AMc, 'SKOR', AZ2, tenisVit)}${fachada(1700, 920, 700, 520, '#fff', 'APOTEK', VD2, `<g transform="translate(-160 -230)">${cruzVerde(1.4)}</g>`)}
      ${poste(1000, 920, 460)}${arvore(2300, 920, 1, VD)}
      <g id="inCal" opacity="0"><rect x="-80" y="-90" width="160" height="170" rx="10" fill="#fff" ${S4}/><rect x="-80" y="-90" width="160" height="46" rx="10" fill="${AZ2}"/><path d="M-50 -100 V-76 M50 -100 V-76" stroke="${TN}" stroke-width="8" stroke-linecap="round"/>
        ${txt(0, 30, 70, AZ, '?', 'stroke-width="0"')}</g>
      ${pessoa('in1', { pele: PELES[0], roupa: VD, casaco: AZ2, calca: TN, estilo: 'curto', cabelo: CAB[2], barba: true, bolsa: AM })}
      <g id="inPen" opacity="0">${insulina(1.1)}</g>
      <g id="inCesta" opacity="0"><circle cy="20" r="230" fill="#fff" ${S4}/><path d="M-170 -20 H170 L140 150 H-140 Z" fill="${AM}" ${S4}/>${[...Array(6)].map((_, k) => `<path d="M${-130 + k * 52} -10 L${-110 + k * 44} 140" stroke="${AM2}" stroke-width="5"/>`).join('')}<path d="M-120 -20 Q0 -170 120 -20" fill="none" stroke="${TN}" stroke-width="10"/>
        <g id="inComida"><rect x="-130" y="-110" width="70" height="90" rx="8" fill="#fff" ${S4}/><rect x="-130" y="-80" width="70" height="26" fill="${AZm}"/><path d="M-40 -60 Q-10 -110 30 -80 Q50 -40 -20 -30 Z" fill="#d9a35a" ${S4}/></g>
        <g id="inRemedio"><rect x="50" y="-100" width="90" height="70" rx="6" fill="#fff" ${S4}/><g transform="translate(95 -65) scale(.45)">${cruzVerde()}</g></g></g>`],
  ], [[fi(118) - .15, 1000, 560, 1.0], [fi(119), 1000, 580, 1.05], [ff(120), 1000, 600, 1.1], [wt(121, 'deixar'), 420, 580, 1.15], [ff(121), 380, 580, 1.2], [fi(122) + .3, 1500, 600, 1.3], [fi(123) + .1, 1520, 600, 1.35]]);
}
function animaInsulina(t) {
  tr('in1n', `translate(${400 + t * 10} 110)`); tr('in2n', `translate(${2200 + t * 12} 70) scale(1.1)`);
  // cesta: comida e remédio
  const ce = p(t, fi(118) + .2, fi(118) + .6), ceS = p(t, ff(120) + .1, ff(120) + .4);
  op('inCesta', ss(ce) * (1 - ceS)); tr('inCesta', `translate(1330 430) scale(${ce ? back(ce) * (1 - ceS * .3) : 0})`);
  const cm = 1 + .15 * Math.sin(p(t, wt(120, 'Comida'), wt(120, 'Comida') + .5) * Math.PI), rm = 1 + .15 * Math.sin(p(t, wt(120, 'remédio'), wt(120, 'remédio') + .5) * Math.PI);
  tr('inComida', `translate(-60 -60) scale(${cm}) translate(60 60)`); tr('inRemedio', `translate(95 -65) scale(${rm}) translate(-95 65)`);
  // o homem vai até a loja de tênis, olha, dá de ombros; depois corre para a farmácia
  const v1 = [fi(121) - .3, wt(121, 'comprar')], v2 = [fi(122) - .4, fi(122) + .5], a = andar(t, 1.3, 1);
  let x = lerp(1000, 520, eio(p(t, v1[0], v1[1]))); x = lerp(x, 1480, eio(p(t, v2[0], v2[1])));
  const mv = (t > v1[0] && t < v1[1]) || (t > v2[0] && t < v2[1]), dir = t > v2[0] ? 1 : t > v1[0] ? -1 : 1;
  const ombro = p(t, wt(121, 'outro') - .2, wt(121, 'outro') + .2) * (1 - p(t, ff(121), ff(121) + .3)), segura = p(t, wt(122, 'insulina') - .2, wt(122, 'insulina') + .2);
  pose('in1', { x, y: 920, s: .92, vira: dir, ...(mv ? { pE: a.pE, pD: a.pD, sob: a.sob, bE: a.bE } : { sob: resp(t, 1), bE: [lerp(-6, 60, ombro), lerp(-20, -110, ombro)] }), bD: segura ? [lerp(-14, -90, segura), lerp(40, 100, segura)] : [lerp(-14, -60, ombro), lerp(40, 110, ombro)],
    pisca: pisca(t, 1), olhar: 6, h: ombro * 8, boca: t > fi(122) ? 'reta' : ombro > .5 ? 'sorri' : 'neutra' });
  pop('inCal', t, wt(121, 'outro') - .2, 300, 470, 1, ff(121) + .2);
  const pe = p(t, wt(122, 'insulina') - .1, wt(122, 'insulina') + .3); op('inPen', ss(pe)); tr('inPen', `translate(1680 400) rotate(${-20 + Math.sin(t * 3) * 3}) scale(${pe ? back(pe) : 0})`);
}
ANIMA.insulina = animaInsulina;
TIT.push([wt(119, 'ninguém') - .1, ff(120) + .1, 'comida e remédio', 'onde ninguém pode ficar sem pagar']);
TIT.push([wt(122, 'insulina') - .1, ff(122) + .3, 'a insulina, não']);
som(fi(118) + .2, 'pop', .3); som(wt(121, 'outro') - .2, 'pop', .25); som(wt(122, 'insulina'), 'ding', .3);

/* 40. O EXAGERO DAS REDES: "A Suécia voltou pro dinheiro." Voltou pouco. (123–125) */
{
  const post = (k, titulo) => `<g transform="translate(0 ${-150 + k * 220})"><rect x="-230" y="-90" width="460" height="190" rx="14" fill="#fff" ${S4}/><circle cx="-190" cy="-56" r="20" fill="${[AZm, VDc, AMc][k % 3]}" ${S4}/><rect x="-158" y="-64" width="120" height="14" rx="7" fill="#d7dbe3"/>
    ${titulo ? `<g transform="translate(-200 -20)"><text font-family="Mont" font-weight="900" font-size="30" fill="${AZ}"><tspan x="0" y="10">A SUÉCIA VOLTOU</tspan><tspan x="0" y="46">PRO DINHEIRO!</tspan></text></g><g transform="translate(150 20) scale(.5)">${bandeiraSE('rdS' + k)}</g>` : `<rect x="-200" y="-20" width="380" height="80" rx="8" fill="#eef2f8"/>`}
    <g transform="translate(-200 76)"><path d="M0 -8 C-10 -20 -24 -6 0 10 C24 -6 10 -20 0 -8 Z" fill="${AM}" ${S4}/></g><text id="rdL${k}" x="-176" y="84" font-family="Mont" font-weight="900" font-size="22" fill="${AZ}">0</text>
    <g transform="translate(40 76)"><path d="M-12 0 L12 -12 V12 Z" fill="${VD}" ${S4}/></g><text id="rdC${k}" x="62" y="84" font-family="Mont" font-weight="900" font-size="22" fill="${AZ}">0</text></g>`;
  cena('redes', fi(123) - .15, fi(126) + .1, [
    [0, `<rect x="-3000" y="-2000" width="12000" height="5000" fill="${AZ}"/>${[...Array(30)].map((_, k) => `<g id="rdB${k}" opacity=".5"><path d="M0 -8 C-12 -22 -28 -6 0 14 C28 -6 12 -22 0 -8 Z" fill="${[AM, VD, '#fff'][k % 3]}"/></g>`).join('')}`],
    [1, `<g transform="translate(1350 600) scale(.85)"><rect x="-290" y="-520" width="580" height="1040" rx="70" fill="${TN}" ${S4}/><rect x="-262" y="-480" width="524" height="960" rx="40" fill="#eef2f8"/><clipPath id="rdClip"><rect x="-262" y="-420" width="524" height="900"/></clipPath>
        <rect x="-262" y="-480" width="524" height="70" rx="30" fill="${AZ2}"/>${txt(0, -432, 30, '#fff', 'feed', 'stroke-width="0"')}
        <g clip-path="url(#rdClip)"><g id="rdFeed">${post(0, true)}${post(1, false)}${post(2, true)}${post(3, false)}</g></g></g>
      ${pessoa('rd0', { pele: PELES[3], roupa: AM, calca: AZ2, estilo: 'cacheado', cabelo: CAB[2], itemD: CEL(AZ) })}
      <g id="rdSelo" opacity="0"><g transform="rotate(-10)"><rect x="-320" y="-80" width="640" height="160" rx="16" fill="${AZ}" stroke="${AM}" stroke-width="14"/>${txt(0, 28, 84, AM, 'VOLTOU POUCO', 'stroke-width="0"')}</g></g>`],
  ], [[fi(123) - .15, 1000, 560, .95], [fi(124), 1330, 470, 1.3], [ff(124), 1340, 460, 1.35], [fi(125) + .2, 1150, 560, 1.0], [fi(126) + .1, 1150, 560, .98]]);
}
function animaRedes(t) {
  for (let k = 0; k < 30; k++) { const v = (t * (30 + (k % 5) * 8) + k * 97) % 1300; tr('rdB' + k, `translate(${(k * 263) % 1920} ${1150 - v}) scale(${1 + (k % 3) * .5})`); }
  tr('rdFeed', `translate(0 ${-((t - fi(123)) * 40) % 440})`);
  const vir = p(t, fi(123) + .5, ff(124));
  [0, 2].forEach((k) => { conta('rdL' + k, t, fi(123) + .5, ff(124), 0, 48000 + k * 9000, (v) => v > 999 ? brN(v / 1000, 1) + ' mil' : Math.round(v)); conta('rdC' + k, t, fi(123) + .7, ff(124), 0, 12000 + k * 3000, (v) => v > 999 ? brN(v / 1000, 1) + ' mil' : Math.round(v)); });
  [1, 3].forEach((k) => { $('rdL' + k).textContent = '12'; $('rdC' + k).textContent = '2'; });
  pose('rd0', { x: 700, y: 1060, s: 1.15, vira: 1, bE: [-6, -20], bD: [-36, 128], sob: resp(t, 1), pisca: pisca(t, 1), olhar: 6, h: 8, boca: vir > .3 && t < fi(125) ? 'o' : t > fi(125) ? 'reta' : 'neutra' });
  const s = p(t, wt(125, 'Voltou') - .05, wt(125, 'Voltou') + .2); op('rdSelo', s > 0 ? 1 - p(t, ff(125) + .4, ff(125) + .7) : 0); tr('rdSelo', `translate(1350 600) scale(${lerp(2.4, 1, eo(s))})`);
}
ANIMA.redes = animaRedes;
TIT.push([wt(123, 'exagero') - .1, ff(123) + .1, 'exagero', 'que saiu muito nas redes']);
som(wt(125, 'Voltou'), 'carimbo', .5); som(fi(124) + .1, 'pop', .25);

/* 41. AS REGRAS: só mercado e farmácia; restaurante e roupa ainda recusam; folheto sem multa (126–128) */
{
  const sinalNao = `<g transform="translate(-160 -200)"><rect x="-80" y="-50" width="160" height="100" rx="8" fill="#fff" ${S4}/>${txt(0, -6, 18, AZ, 'INGA', 'stroke-width="0"')}${txt(0, 18, 18, AZ, 'KONTANTER', 'stroke-width="0"')}</g>`;
  cena('regras', fi(126) - .15, fi(129) + .1, [
    [0, `${ceu('#d4e3f5')}${nuvem('rg1n', 300, 90, 1)}${nuvem('rg2n', 2400, 70, 1.2)}`],
    [.5, `${[...Array(14)].map((_, i) => predio(-900 + i * 380, 700, 330, 180 + rnd(i + 1400) * 200, ['#fff', AMc, AZc, VDc][i % 4], AZm, i + 1400, .3)).join('')}`],
    [1, `${chao(920, '#d8d2c4')}<rect x="-3000" y="920" width="12000" height="40" fill="#c4bba8"/>
      ${fachada(300, 920, 560, 500, '#fff', 'MATBUTIK', VD, `<g transform="translate(-200 -300)">${[0, 1].map((k) => `<g transform="translate(0 ${k * 70})"><rect width="220" height="8" fill="#8a6a44"/>${produtos(220, k * 5)}</g>`).join('')}</g>`)}
      ${fachada(960, 920, 560, 500, '#fff', 'APOTEK', VD2, `<g transform="translate(-130 -220)">${cruzVerde(1.2)}</g>`)}
      ${fachada(1700, 920, 620, 500, AMc, 'RESTAURANG', AZ2, `${sinalNao}<g transform="translate(-40 -230)"><circle r="40" fill="#fff" ${S4}/><path d="M-60 -10 V30 M60 -10 V30" stroke="${TN}" stroke-width="6"/></g>`)}
      ${fachada(2440, 920, 620, 500, '#fff', 'KLÄDER', AZ, `${sinalNao}<g transform="translate(-20 -260)"><path d="M-40 -40 L-10 -54 Q0 -40 10 -54 L40 -40 L30 -10 L20 -14 V40 H-20 V-14 L-30 -10 Z" fill="${VD}" ${S4}/></g>`)}
      ${[0, 1].map((k) => `<g id="rgOk${k}" opacity="0">${okVerde(1.1)}</g>`).join('')}${[0, 1].map((k) => `<g id="rgX${k}" opacity="0">${xVermelho(1.1)}</g>`).join('')}
      ${pessoa('rg0', { pele: PELES[2], roupa: '#fff', calca: TN, estilo: 'curto', cabelo: CAB[0], avental: AZ, gola: true })}
      ${pessoa('rg1', { pele: PELES[5], roupa: VDc, casaco: VD2, calca: TN, estilo: 'cacheado', cabelo: CAB[1], itemD: COROA_MAO })}
      <g id="rgHud" opacity="0"><rect x="-420" y="-250" width="840" height="560" rx="24" fill="#fff" ${S4}/><g transform="translate(-200 0) scale(2.4)">${folhetoCapa()}</g>${txt(-200, 262, 36, AZ, 'recomendação', 'stroke-width="0"')}
        <g transform="translate(220 0)"><rect x="-140" y="-180" width="280" height="360" rx="10" fill="#fff" ${S4}/><rect x="-140" y="-180" width="280" height="70" rx="10" fill="${AM}"/>${txt(0, -132, 40, AZ, 'MULTA', 'stroke-width="0"')}
          ${[...Array(5)].map((_, k) => `<rect x="-100" y="${-80 + k * 40}" width="${k % 2 ? 150 : 200}" height="14" rx="7" fill="#d7dbe3"/>`).join('')}<g id="rgRisco"><path d="M-130 -170 L130 170 M130 -170 L-130 170" stroke="${AZ}" stroke-width="20" stroke-linecap="round"/></g></g></g>`],
  ], [[fi(126) - .15, 640, 560, 1.0], [wt(126, 'mercado'), 420, 560, 1.15], [wt(126, 'farmácia'), 900, 560, 1.15], [wt(126, 'só'), 1350, 560, .8], [fi(127) + .5, 1750, 560, 1.15], [ff(127), 2300, 560, 1.1], [fi(128) + .2, 1500, 560, .9], [fi(129) + .1, 1500, 560, .92]]);
}
function animaRegras(t) {
  tr('rg1n', `translate(${300 + t * 10} 90)`); tr('rg2n', `translate(${2400 + t * 12} 70) scale(1.2)`);
  pop('rgOk0', t, wt(126, 'mercado'), 300, 300, 1.2); pop('rgOk1', t, wt(126, 'farmácia'), 960, 300, 1.2);
  pop('rgX0', t, wt(127, 'Restaurante'), 1700, 300, 1.2); pop('rgX1', t, wt(127, 'roupa'), 2440, 300, 1.2);
  // cliente oferece a nota no restaurante; o garçom recusa com a mão
  const c = chega(t, fi(126) + .5, wt(127, 'Restaurante') - .1, 900, 1560, 2), of = p(t, wt(127, 'continuam') - .2, wt(127, 'continuam') + .2), rec = p(t, wt(127, 'recusar') - .2, wt(127, 'recusar') + .2);
  const sai = p(t, ff(127) - .2, ff(127) + .8), a = andar(t, 1, 2);
  pose('rg1', { s: .9, y: 920, ...c, x: sai > 0 ? lerp(1560, 1100, eio(sai)) : c.x, vira: sai > 0 ? -1 : 1, ...(sai > 0 && sai < 1 ? { pE: a.pE, pD: a.pD, sob: a.sob } : {}), bD: [lerp(-14, -80, of * (1 - sai)), lerp(40, 70, of)], bE: [-6, -20], sob: c.sob ?? resp(t, 2), pisca: pisca(t, 2), olhar: 6, boca: rec > .5 ? 'triste' : 'neutra' });
  pose('rg0', { x: 1800, y: 920, s: .9, vira: -1, bE: [-10, -40], bD: [lerp(8, -100, rec * (1 - sai)), lerp(60, 0, rec * (1 - sai))], sob: resp(t, 3), pisca: pisca(t, 3), olhar: 6, h: rec > .5 && rec < 1 ? Math.sin(t * 12) * 6 : 0, boca: 'reta' });
  // o folheto é recomendação; a multa sai riscada
  const h = p(t, wt(128, 'folheto') - .2, wt(128, 'folheto') + .2), hS = p(t, ff(128) - .1, ff(128) + .25);
  op('rgHud', ss(h) * (1 - hS)); tr('rgHud', `translate(1500 560) scale(${h ? back(h) * 1.25 * (1 - hS * .3) : 0})`);
  const r = p(t, wt(128, 'multado') - .1, wt(128, 'multado') + .3); op('rgRisco', r > 0 ? 1 : 0); tr('rgRisco', `scale(${lerp(1.6, 1, eo(r))})`);
}
ANIMA.regras = animaRegras;
TIT.push([wt(126, 'só') - .1, ff(126) + .2, 'só isso']);
TIT.push([wt(128, 'ninguém') - .1, ff(128) + .1, 'sem multa', 'ninguém é multado por não ter nota']);
som(wt(126, 'mercado'), 'pop', .3); som(wt(126, 'farmácia'), 'pop', .3); som(wt(127, 'recusar'), 'erro', .25); som(wt(128, 'multado'), 'carimbo', .4);

/* 42. A PORTA DE EMERGÊNCIA: 5% baixinhos, a Suécia segue no cartão (129–131) */
{
  cena('porta', fi(129) - .15, fi(132) + .1, [
    [0, `<rect x="-3000" y="-2000" width="12000" height="5000" fill="#e9eef6"/>`],
    [1, `${chao(900, '#cfd5df')}${[...Array(14)].map((_, r) => [...Array(30)].map((_, c) => `<g transform="translate(${-1200 + c * 150 + (r % 2) * 75} ${-300 + r * 90})">${r % 3 === 1 ? `<g transform="scale(.7)">${cartao([AZ2, VD, AZm][c % 3])}</g>` : `<rect x="-60" y="-34" width="120" height="68" rx="8" fill="${['#dfe6f0', '#d3dcea'][(r + c) % 2]}"/>`}</g>`).join('')).join('')}
      <g transform="translate(960 0)"><rect x="-180" y="420" width="360" height="480" fill="#fff" ${S4}/><g id="poPorta"><rect x="-160" y="440" width="320" height="460" fill="${VD}" ${S4}/><rect x="80" y="640" width="50" height="16" rx="6" fill="#fff" ${S4}/></g>
        <rect id="poLuz" x="-160" y="440" width="320" height="460" fill="${AMc}" opacity="0"/>
        <g transform="translate(0 370)"><rect x="-130" y="-42" width="260" height="84" rx="8" fill="${VD}" ${S4}/><circle cx="-80" cy="-14" r="10" fill="#fff"/><path d="M-80 -2 L-92 22 M-80 -2 L-64 20 M-82 4 L-104 0 M-80 4 L-58 -6" stroke="#fff" stroke-width="7" stroke-linecap="round"/>${txt(40, 12, 26, '#fff', 'NÖDUTGÅNG', 'stroke-width="0"')}</g></g>
      ${pessoa('pemg', { pele: PELES[2], roupa: AMm, calca: TN, saia: VD, velho: true, estilo: 'coque', oculos: true, itemD: COROA_MAO })}`],
    [-1, `<g id="poGraf" opacity="0"><rect x="-360" y="-280" width="720" height="560" rx="24" fill="#fff" ${S4}/><path d="M-300 200 H300" stroke="${TN}" stroke-width="5"/>
        <rect id="poB1" x="-230" y="-200" width="180" height="400" fill="${AZ2}" ${S4}/><rect id="poB2" x="50" y="180" width="180" height="20" fill="${VD}" ${S4}/>
        ${txt(-140, 250, 36, AZ, 'cartão e app', 'stroke-width="0"')}${txt(140, 250, 36, AZ, 'nota', 'stroke-width="0"')}${txt(-140, -220, 44, AZ, '95%', 'stroke-width="0"')}<g id="poL5">${txt(140, 160, 44, VD, '5%', 'stroke-width="0"')}</g></g>`],
  ], [[fi(129) - .15, 960, 520, .9], [ff(129), 960, 520, .95], [fi(130) + .2, 960, 400, .8], [fi(131) + .3, 960, 640, 1.2], [ff(131), 960, 660, 1.35], [fi(132) + .1, 960, 660, 1.38]]);
}
function animaPorta(t) {
  const g = p(t, fi(129) - .1, fi(129) + .3), gS = p(t, ff(129) + .1, ff(129) + .4);
  op('poGraf', ss(g) * (1 - gS)); tr('poGraf', `translate(960 620) scale(${g ? back(g) * (1 - gS * .3) : 0})`);
  const b = 1 + .3 * Math.sin(p(t, wt(129, 'baixinhos') - .2, wt(129, 'baixinhos') + .5) * Math.PI);
  tr('poB2', `translate(140 200) scale(1 ${b}) translate(-140 -200)`); tr('poL5', `translate(0 ${-(b - 1) * 20})`);
  const ab = eio(p(t, wt(131, 'abriu') - .1, wt(131, 'abriu') + .5)); tr('poPorta', `translate(-160 0) scale(${1 - ab * .85} 1) translate(160 0)`); op('poLuz', ab * .8);
  const c = chega(t, wt(131, 'porta') - .3, ff(131) + .4, 500, 920, 2);
  pose('pemg', { s: .88, y: 900, ...c, vira: 1, bD: [-14, 40], bE: [-6, -20], sob: c.sob ?? resp(t, 2), pisca: pisca(t, 2), olhar: 6, boca: 'sorri', op: t > wt(131, 'abriu') ? 1 - p(t, ff(131) + .2, ff(131) + .5) : 0 });
}
ANIMA.porta = animaPorta;
TIT.push([wt(129, '5') - .1, ff(129) + .1, '5%', 'continuam lá, baixinhos']);
TIT.push([wt(131, 'porta') - .1, ff(131) + .3, 'porta de emergência']);
som(fi(129) - .1, 'pop', .3); som(wt(131, 'abriu'), 'porta', .35);
