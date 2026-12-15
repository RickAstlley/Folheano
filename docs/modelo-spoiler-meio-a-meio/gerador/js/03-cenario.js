/* =========================================================
   PEÇAS DE CENÁRIO com detalhe (reaproveitadas nos blocos)
   ========================================================= */
const ceu = (cor = '#cfe0f6') => `<rect x="-3000" y="-2000" width="12000" height="5000" fill="${cor}"/>`;
const chao = (y, cor, x0 = -3000, w = 12000) => `<rect x="${x0}" y="${y}" width="${w}" height="1600" fill="${cor}"/><path d="M${x0} ${y} H${x0 + w}" stroke="${TN}" stroke-width="5"/>`;
/* cédula de real (paleta do Brasil) e de coroa */
const cedula = (v = '20', cor = VDc, w = 130, h = 66) => `<g><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="6" fill="${cor}" ${S4}/>
  <rect x="${-w / 2 + 8}" y="${-h / 2 + 8}" width="${w - 16}" height="${h - 16}" rx="4" fill="none" stroke="${escurece(cor, .3)}" stroke-width="2.5"/>
  <circle cx="${w / 2 - 30}" cy="0" r="${h / 4}" fill="#fff" opacity=".7"/><text x="${-w / 2 + 14}" y="${h / 2 - 14}" font-family="Mont" font-weight="900" font-size="${h * .36}" fill="${VD2}">${v}</text>
  <text x="${-w / 2 + 14}" y="${-h / 2 + 24}" font-family="Mont" font-weight="900" font-size="${h * .22}" fill="${VD2}">R$</text></g>`;
const coroa = (v = '100', w = 130, h = 66) => `<g><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="6" fill="${AZc}" ${S4}/>
  <rect x="${-w / 2 + 8}" y="${-h / 2 + 8}" width="${w - 16}" height="${h - 16}" rx="4" fill="none" stroke="${AZm}" stroke-width="2.5"/>
  <circle cx="${-w / 2 + 34}" cy="0" r="${h / 4}" fill="${AMc}" stroke="${AZ2}" stroke-width="2.5"/><text x="${w / 2 - 14}" y="${h / 2 - 14}" text-anchor="end" font-family="Mont" font-weight="900" font-size="${h * .36}" fill="${AZ2}">${v}</text>
  <text x="${w / 2 - 14}" y="${-h / 2 + 24}" text-anchor="end" font-family="Mont" font-weight="900" font-size="${h * .2}" fill="${AZ2}">KRONOR</text></g>`;
const cartao = (cor = AZ2, w = 110, h = 70) => `<g><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="9" fill="${cor}" ${S4}/><rect x="${-w / 2 + 12}" y="${-h / 2 + 16}" width="24" height="18" rx="3" fill="${AM}"/>
  <path d="M${-w / 2 + 12} ${h / 2 - 16} H${w / 2 - 30}" stroke="#fff" stroke-width="5" stroke-dasharray="10 6" opacity=".8"/></g>`;
const CARTAO_MAO = `<g transform="rotate(180) translate(0 -10)">${cartao(AZ2, 70, 44)}</g>`;
const CEDULA_MAO = `<g transform="rotate(180) translate(0 -14)">${cedula('20', VDc, 84, 44)}</g>`;
const COROA_MAO = `<g transform="rotate(180) translate(0 -14)">${coroa('100', 84, 44)}</g>`;
/* maquininha de cartão */
const maquininha = (id, s = 1) => `<g id="${id}" transform="scale(${s})"><rect x="-46" y="-80" width="92" height="160" rx="14" fill="${TN}" ${S4}/><rect x="-36" y="-68" width="72" height="50" rx="5" fill="${VDc}"/>
  <text id="${id}_t" x="0" y="-36" text-anchor="middle" font-family="Mont" font-weight="900" font-size="12" letter-spacing="-.3" fill="${VD2}">APROXIME</text>
  ${[0, 1, 2, 3].map((j) => [0, 1, 2].map((i) => `<rect x="${-30 + i * 22}" y="${-6 + j * 18}" width="16" height="12" rx="3" fill="${j === 3 && i === 2 ? VD : j === 3 && i === 0 ? AM : AZm}"/>`).join('')).join('')}
  <g id="${id}_ok" opacity="0"><circle cx="0" cy="-43" r="20" fill="${VD}"/><path d="M-9 -43 L-2 -36 L10 -50" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></g>
  <g id="${id}_w" opacity="0" fill="none" stroke="${AM}" stroke-width="5" stroke-linecap="round"><path d="M-20 -100 Q0 -112 20 -100"/><path d="M-32 -116 Q0 -134 32 -116"/></g></g>`;
/* árvore, poste, banco, carro, ônibus */
const arvore = (x, y, s = 1, c = VD) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 0 L-8 -150 H8 L12 0 Z" fill="#7a5a3a" ${S4}/>
  <circle cx="0" cy="-200" r="80" fill="${c}" ${S4}/><circle cx="-56" cy="-160" r="52" fill="${c}" ${S4}/><circle cx="58" cy="-166" r="56" fill="${c}" ${S4}/>
  <circle cx="-20" cy="-230" r="22" fill="#fff" opacity=".18"/></g>`;
const poste = (x, y, h = 420) => `<g transform="translate(${x} ${y})"><rect x="-7" y="${-h}" width="14" height="${h}" fill="${AZ2}" ${S4}/><path d="M0 ${-h} Q0 ${-h - 30} 60 ${-h - 30}" fill="none" stroke="${AZ2}" stroke-width="12"/>
  <path d="M50 ${-h - 36} H96 L88 ${-h - 18} H58 Z" fill="${AMm}" ${S4}/></g>`;
const carro = (id, cor = VD) => `<g id="${id}"><path d="M-150 -20 V-60 Q-150 -76 -130 -78 L-90 -82 L-50 -130 H60 L110 -82 L140 -78 Q156 -74 156 -54 V-20 Z" fill="${cor}" ${S4}/>
  <path d="M-40 -120 H0 V-84 H-74 Z M14 -120 H54 L92 -84 H14 Z" fill="${AZc}" ${S4}/><circle cx="-90" cy="-20" r="30" fill="${TN}"/><circle cx="-90" cy="-20" r="13" fill="#ccc"/>
  <circle cx="96" cy="-20" r="30" fill="${TN}"/><circle cx="96" cy="-20" r="13" fill="#ccc"/><rect x="138" y="-66" width="16" height="12" rx="3" fill="${AM}"/></g>`;
const onibus = (id, cor = AM, txtL = '') => `<g id="${id}"><rect x="-330" y="-250" width="660" height="220" rx="24" fill="${cor}" ${S4}/><rect x="-330" y="-90" width="660" height="30" fill="${VD}"/>
  ${[0, 1, 2, 3, 4].map((k) => `<rect x="${-300 + k * 112}" y="-226" width="96" height="86" rx="8" fill="${AZc}" ${S4}/>`).join('')}<rect x="250" y="-226" width="64" height="150" rx="6" fill="${AZc}" ${S4}/>
  <circle cx="-210" cy="-30" r="38" fill="${TN}"/><circle cx="-210" cy="-30" r="16" fill="#ccc"/><circle cx="200" cy="-30" r="38" fill="${TN}"/><circle cx="200" cy="-30" r="16" fill="#ccc"/>
  ${txtL ? `<text x="-60" y="-104" text-anchor="middle" font-family="Mont" font-weight="900" font-size="26" fill="${AZ}">${txtL}</text>` : ''}</g>`;
/* casa de morro (laje, caixa d'água, antena) */
const casaMorro = (x, y, w, h, cor, k = 0) => { const r = (n) => rnd(k * 31 + n);
  return `<g transform="translate(${x} ${y})"><rect x="0" y="${-h}" width="${w}" height="${h}" fill="${cor}" ${S4}/>
  ${r(1) > .4 ? `<rect x="${w * .15}" y="${-h * .55}" width="${w * .3}" height="${h * .32}" fill="${AZ2}" ${S4}/><path d="M${w * .3} ${-h * .55} V${-h * .23}" stroke="${TN}" stroke-width="3"/>` : ''}
  <rect x="${w * .58}" y="${-h * .62}" width="${w * .26}" height="${h * .62}" fill="${r(2) > .5 ? VD2 : AZ}" ${S4}/>
  <rect x="-6" y="${-h - 12}" width="${w + 12}" height="14" fill="#c9c9c9" ${S4}/>
  ${r(3) > .5 ? `<rect x="${w * .62}" y="${-h - 52}" width="44" height="40" rx="4" fill="${AZ2}" ${S4}/>` : `<path d="M${w * .2} ${-h - 12} V${-h - 70} M${w * .2 - 20} ${-h - 64} H${w * .2 + 20} M${w * .2 - 14} ${-h - 50} H${w * .2 + 14}" stroke="${TN}" stroke-width="4"/>`}
  ${r(4) > .7 ? `<path d="M-6 ${-h - 12} V${-h - 30} M${w + 6} ${-h - 12} V${-h - 30}" stroke="${TN}" stroke-width="5"/>` : ''}</g>`; };
/* moldura de quadro e balão de pensamento */
const balaoPensa = (id, conteudo, w = 260, h = 170) => `<g id="${id}" opacity="0"><circle cx="-60" cy="${h / 2 + 46}" r="12" fill="#fff" ${S4}/><circle cx="-90" cy="${h / 2 + 76}" r="7" fill="#fff" ${S4}/>
  <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="#fff" ${S4}/>${conteudo}</g>`;
const placa = (id, texto, w, cor = AM, fs = 40) => `<g id="${id}"><path d="M0 0 V170" stroke="#7a5a3a" stroke-width="14"/><rect x="${-w / 2}" y="-90" width="${w}" height="110" rx="10" fill="${cor}" ${S4}/>
  ${txt(0, -18, fs, AZ, texto)}</g>`;
