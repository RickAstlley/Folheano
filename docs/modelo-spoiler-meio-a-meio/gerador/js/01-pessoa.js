/* =========================================================
   PERSONAGEM 2D articulado (pés na origem, ~490 px de altura)
   Opções: pele, roupa, calca, cabelo, estilo (curto|longo|coque|bone|careca|grisalho|gorro|cacheado),
   gola, oculos, barba, bigode, saia, avental, casaco, cachecol, capacete, bolsa, velho,
   itemE/itemD (svg na mão), cracha.
   ========================================================= */
const escurece = (hex, k = .18) => { const n = parseInt(hex.slice(1), 16); const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(v * (1 - k)))));
  return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''); };
function pessoa(id, o = {}) {
  const pele = o.pele || PELES[0], roupa = o.roupa || AZ2, calca = o.calca || TN, cab = o.velho ? '#d9d9d9' : (o.cabelo || CAB[0]);
  const peleS = escurece(pele, .14), roupaS = escurece(roupa, .16), manga = o.casaco || roupa, mangaS = escurece(manga, .16);
  const mao = (lado) => `<g transform="translate(0 80)"><circle r="13" fill="${pele}" ${S4}/><ellipse cx="${lado * 9}" cy="-4" rx="5" ry="8" fill="${pele}" stroke="${TN}" stroke-width="3" transform="rotate(${lado * -25})"/></g>`;
  const braco = (lado) => `<g transform="translate(${lado * 52} -168)"><g id="${id}_b${lado < 0 ? 'E' : 'D'}">
      <path d="M-14 -4 Q0 -13 14 -4 L12 86 H-12 Z" fill="${manga}" ${S4}/><path d="M${lado * 3} -6 Q${lado * 12} 30 ${lado * 10} 84 H${lado * 12} L${lado * 14} -4 Z" fill="${mangaS}" opacity=".7"/>
      <g transform="translate(0 82)"><g id="${id}_a${lado < 0 ? 'E' : 'D'}">
        <path d="M-12 -2 H12 L10 66 H-10 Z" fill="${manga}" ${S4}/><rect x="-11" y="58" width="22" height="9" rx="3" fill="${mangaS}" ${S4}/>
        ${mao(lado)}
        <g transform="translate(0 82)">${lado < 0 ? (o.itemE || '') : (o.itemD || '')}</g>
      </g></g></g></g>`;
  const perna = (lado) => `<g transform="translate(${lado * 21} 0)"><g id="${id}_p${lado < 0 ? 'E' : 'D'}">
      ${o.saia ? `<path d="M-9 -4 H9 L8 178 H-8 Z" fill="${pele}" ${S4}/>` : `<path d="M-17 -4 H17 L15 178 H-15 Z" fill="${calca}" ${S4}/><path d="M${lado * 4} 0 L${lado * 6} 176" stroke="${escurece(calca, .25)}" stroke-width="3" opacity=".6"/>`}
      <path d="M-17 172 H${lado < 0 ? 12 : 27} Q${lado < 0 ? 24 : 38} 174 ${lado < 0 ? 24 : 38} 188 H-17 Z" fill="${o.sapato || '#3a2a1e'}" ${S4}/>
      <path d="M-17 186 H${lado < 0 ? 24 : 38}" stroke="#fff" stroke-width="3" opacity=".35"/></g></g>`;
  const cabelos = {
    curto: `<path d="M-42 -62 Q-46 -114 0 -112 Q46 -114 42 -62 Q34 -90 6 -92 Q-28 -94 -42 -62 Z" fill="${cab}" ${S4}/><path d="M-20 -104 Q0 -110 22 -102" stroke="#fff" stroke-width="4" opacity=".25" fill="none"/>`,
    cacheado: `${[...Array(9)].map((_, k) => `<circle cx="${-36 + k * 9}" cy="${-98 - Math.sin(k) * 8}" r="17" fill="${cab}" ${S4}/>`).join('')}<path d="M-44 -60 Q-48 -96 -30 -100 M44 -60 Q48 -96 30 -100" stroke="${cab}" stroke-width="16" stroke-linecap="round"/>`,
    longo: `<path d="M-46 -40 Q-54 -118 0 -114 Q54 -118 46 -40 L46 10 Q30 -4 34 -60 Q22 -90 -2 -90 Q-26 -90 -34 -60 Q-30 -4 -46 10 Z" fill="${cab}" ${S4}/><path d="M-22 -104 Q0 -112 24 -104" stroke="#fff" stroke-width="4" opacity=".25" fill="none"/>`,
    coque: `<circle cx="0" cy="-120" r="21" fill="${cab}" ${S4}/><path d="M-42 -58 Q-46 -112 0 -110 Q46 -112 42 -58 Q34 -88 0 -90 Q-34 -88 -42 -58 Z" fill="${cab}" ${S4}/>`,
    bone: `<path d="M-44 -66 Q-44 -116 0 -114 Q44 -116 44 -66 Z" fill="${o.bone || VD}" ${S4}/><path d="M10 -70 Q50 -75 74 -64 Q48 -57 10 -62 Z" fill="${escurece(o.bone || VD)}" ${S4}/><circle cx="0" cy="-114" r="5" fill="${escurece(o.bone || VD)}"/>`,
    gorro: `<path d="M-45 -62 Q-46 -122 0 -122 Q46 -122 45 -62 Z" fill="${o.gorroCor || AZ2}" ${S4}/><rect x="-47" y="-72" width="94" height="16" rx="7" fill="${escurece(o.gorroCor || AZ2)}" ${S4}/><circle cx="0" cy="-126" r="11" fill="#fff" ${S4}/>`,
    careca: `<path d="M-41 -58 Q-46 -76 -37 -86 M41 -58 Q46 -76 37 -86" fill="none" stroke="${cab}" stroke-width="9" stroke-linecap="round"/><path d="M-16 -100 Q0 -104 16 -100" stroke="#fff" stroke-width="5" opacity=".3" fill="none"/>`,
    grisalho: `<path d="M-42 -58 Q-48 -110 0 -110 Q48 -110 42 -58 Q36 -84 0 -86 Q-36 -84 -42 -58 Z" fill="#d9d9d9" ${S4}/>`,
  };
  const est = o.velho && !o.estilo ? 'grisalho' : (o.estilo || 'curto');
  const sob = o.velho ? '#bbbbbb' : escurece(cab, .1);
  return `<g id="${id}"><ellipse cx="4" cy="2" rx="62" ry="12" fill="${TN}" opacity=".18"/><g id="${id}_c">
    <g transform="translate(0 -190)">
      ${perna(-1)}${perna(1)}
      <g id="${id}_t">
        ${braco(-1)}
        ${o.saia ? `<path d="M-58 -4 L-74 70 Q0 84 74 70 L58 -4 Z" fill="${o.saia}" ${S4}/>` : ''}
        <path d="M-52 -176 Q0 -192 52 -176 Q60 -90 58 6 Q0 18 -58 6 Q-60 -90 -52 -176 Z" fill="${roupa}" ${S4}/>
        <path d="M24 -180 Q52 -176 56 -100 Q58 -40 58 6 Q40 12 26 12 Q40 -80 24 -180 Z" fill="${roupaS}" opacity=".55"/>
        ${o.casaco ? `<path d="M-52 -176 Q-60 -90 -58 6 L-14 12 L-6 -176 Z M52 -176 Q60 -90 58 6 L14 12 L6 -176 Z" fill="${o.casaco}" ${S4}/><path d="M-10 -170 V8 M10 -170 V8" stroke="${TN}" stroke-width="3"/>` : ''}
        ${o.avental ? `<path d="M-38 -120 H38 L44 20 H-44 Z" fill="${o.avental}" ${S4}/><rect x="-20" y="-70" width="40" height="28" rx="4" fill="none" ${S4}/>` : ''}
        ${!o.casaco && !o.avental ? `<rect x="18" y="-140" width="24" height="22" rx="3" fill="none" stroke="${roupaS}" stroke-width="3"/><circle cx="0" cy="-130" r="3" fill="${roupaS}"/><circle cx="0" cy="-100" r="3" fill="${roupaS}"/><circle cx="0" cy="-70" r="3" fill="${roupaS}"/>` : ''}
        ${o.saia ? '' : `<path d="M-56 -6 H56" stroke="${escurece(calca, .3)}" stroke-width="6"/>`}
        ${o.bolsa ? `<path d="M-46 -176 L44 -20" stroke="${escurece(o.bolsa, .3)}" stroke-width="7"/>` : ''}
        ${o.cracha ? `<rect x="-38" y="-130" width="30" height="40" rx="4" fill="#fff" ${S4}/><rect x="-34" y="-124" width="22" height="10" fill="${o.cracha}"/>` : ''}
        ${o.gola ? `<path d="M-22 -184 L0 -148 L22 -184" fill="${o.gola}" ${S4}/>` : `<path d="M-20 -184 Q0 -164 20 -184" fill="${pele}" ${S4}/>`}
        ${o.cachecol ? `<path d="M-30 -186 Q0 -168 30 -186 L32 -170 Q0 -150 -32 -170 Z" fill="${o.cachecol}" ${S4}/><path d="M14 -168 L22 -110 L36 -112 L28 -170 Z" fill="${o.cachecol}" ${S4}/>` : ''}
        <g transform="translate(0 -184)"><g id="${id}_h">
          <rect x="-12" y="-16" width="24" height="20" fill="${peleS}" ${S4}/>
          <ellipse cx="-40" cy="-56" rx="8" ry="12" fill="${pele}" ${S4}/><ellipse cx="40" cy="-56" rx="8" ry="12" fill="${pele}" ${S4}/>
          <ellipse cx="0" cy="-58" rx="40" ry="48" fill="${pele}" ${S4}/>
          <path d="M18 -96 Q40 -80 38 -40 Q30 -16 10 -12 Q34 -40 18 -96 Z" fill="${peleS}" opacity=".5"/>
          ${o.velho ? `<path d="M-26 -38 Q-20 -34 -14 -38 M14 -38 Q20 -34 26 -38" stroke="${peleS}" stroke-width="3" fill="none"/><path d="M-18 -84 Q0 -88 18 -84" stroke="${peleS}" stroke-width="3" fill="none"/>` : ''}
          ${o.barba ? `<path d="M-38 -50 Q-40 6 0 10 Q40 6 38 -50 Q30 -22 0 -24 Q-30 -22 -38 -50 Z" fill="${o.velho ? '#e6e6e6' : cab}" ${S4}/>` : ''}
          ${cabelos[est]}
          ${o.capacete ? `<path d="M-46 -64 Q-46 -122 0 -122 Q46 -122 46 -64 Z" fill="${AM}" ${S4}/><rect x="-52" y="-72" width="104" height="12" rx="5" fill="${AM2}" ${S4}/>` : ''}
          <circle cx="-22" cy="-38" r="8" fill="#ff8a7a" opacity=".22"/><circle cx="22" cy="-38" r="8" fill="#ff8a7a" opacity=".22"/>
          <g transform="translate(0 -56)"><g id="${id}_o">
            <ellipse cx="-14" cy="0" rx="5" ry="6.5" fill="${TN}"/><ellipse cx="14" cy="0" rx="5" ry="6.5" fill="${TN}"/>
            <circle cx="-12.5" cy="-2.5" r="1.8" fill="#fff"/><circle cx="15.5" cy="-2.5" r="1.8" fill="#fff"/></g></g>
          <g id="${id}_sb"><path d="M-22 -72 Q-14 -77 -6 -72" stroke="${sob}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M6 -72 Q14 -77 22 -72" stroke="${sob}" stroke-width="4" fill="none" stroke-linecap="round"/></g>
          <path d="M2 -52 Q8 -42 2 -38" stroke="${peleS}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
          ${o.bigode ? `<path d="M-14 -34 Q0 -40 14 -34 Q0 -28 -14 -34 Z" fill="${o.velho ? '#dddddd' : cab}" ${S4}/>` : ''}
          <path id="${id}_m" d="M-10 -28 Q0 -21 10 -28" fill="none" stroke="${TN}" stroke-width="4" stroke-linecap="round"/>
          ${o.oculos ? `<g fill="rgba(255,255,255,.25)" stroke="${TN}" stroke-width="3.5"><circle cx="-14" cy="-56" r="11"/><circle cx="14" cy="-56" r="11"/><path d="M-3 -56 H3 M-25 -58 L-38 -62 M25 -58 L38 -62" fill="none"/></g>` : ''}
        </g></g>
        ${o.bolsa ? `<rect x="30" y="-30" width="44" height="40" rx="8" fill="${o.bolsa}" ${S4}/>` : ''}
        ${braco(1)}
      </g>
    </g></g></g>`;
}
const BOCAS = { neutra: 'M-10 -28 Q0 -21 10 -28', sorri: 'M-13 -30 Q0 -14 13 -30', triste: 'M-10 -24 Q0 -31 10 -24', o: 'M-6 -28 A6 7 0 1 0 6 -28 A6 7 0 1 0 -6 -28', reta: 'M-9 -27 H9', fala: 'M-10 -29 Q0 -18 10 -29 Q0 -25 -10 -29' };
/* pose: x, y, s, vira (-1 olha p/ esquerda), bE/bD [ombro, cotovelo], pE/pD, h (cabeça), t (tronco), pisca, sob (balanço), olhar, boca, sobr (-1 brava … 1 surpresa) */
function pose(id, q) {
  const s = q.s || 1, v = q.vira || 1;
  tr(id, `translate(${q.x} ${q.y}) scale(${s * v} ${s})`);
  tr(id + '_c', `translate(0 ${q.sob || 0})`);
  const [bE1, bE2] = q.bE || [4, 0], [bD1, bD2] = q.bD || [-4, 0];
  tr(id + '_bE', `rotate(${bE1})`); tr(id + '_aE', `rotate(${bE2})`);
  tr(id + '_bD', `rotate(${bD1})`); tr(id + '_aD', `rotate(${bD2})`);
  tr(id + '_pE', `rotate(${q.pE || 0})`); tr(id + '_pD', `rotate(${q.pD || 0})`);
  tr(id + '_t', `rotate(${q.t || 0})`); tr(id + '_h', `rotate(${q.h || 0})`);
  tr(id + '_o', `translate(${q.olhar || 0} 0) scale(1 ${q.pisca == null ? 1 : q.pisca})`);
  tr(id + '_sb', `translate(0 ${-(q.sobr || 0) * 5})`);
  const m = $(id + '_m'); if (m) { const b = BOCAS[q.boca || 'neutra']; if (m.getAttribute('d') !== b) m.setAttribute('d', b); }
  if (q.op != null) op(id, q.op);
}
const pisca = (t, k) => { const c = (t + k * 1.37) % 3.2; return c < .12 ? Math.abs(c - .06) / .06 : 1; };
const resp = (t, k) => Math.sin(t * 2.1 + k) * 2.2;
function andar(t, vel = 1, k = 0) { const f = t * 6.2 * vel + k; const s = Math.sin(f);
  return { pE: s * 24, pD: -s * 24, bE: [-s * 18 + 3, -10 - Math.max(0, s) * 18], bD: [s * 18 - 3, 10 + Math.max(0, -s) * 18], sob: -Math.abs(Math.cos(f)) * 7 }; }
/* entrada andando: de x0 até x1 entre t0 e t1; devolve x, vira, pernas e op (some antes de entrar) */
function chega(t, t0, t1, x0, x1, k = 0) { const u = p(t, t0, t1), mov = u > 0 && u < 1, a = andar(t, 1, k);
  return { x: lerp(x0, x1, eio(u)), vira: x1 >= x0 ? 1 : -1, ...(mov ? { pE: a.pE, pD: a.pD, sob: a.sob, bE: a.bE, bD: a.bD } : {}) }; }
