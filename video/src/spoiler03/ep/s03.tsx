import React from 'react';
import {interpolate} from 'remotion';
import {MiniTarja, cl, ease3, ez, useT} from '../kit';
import {ACC, Anc, BLUE, COLD, COND, GRAY, GREEN, HEAD, ON_ACC, PAPER, RED_SOFT, SANS, SlideCfg} from './parts';

// S03 — quem paga a conta: dono de app, lojista, desenvolvedor, a prévia brasileira (Cade × Apple), usuário e a balança.

type R = (a: Anc | undefined) => number;

/** Ranking de uma loja on-line: o produto da própria plataforma sobe, a loja pequena cai. */
const Ranking: React.FC<{r: R; at: Anc; drop: Anc}> = ({r, at, drop}) => {
  const t = useT();
  const a = r(at);
  const k = interpolate(t, [r(drop), r(drop) + 1.0], [0, 1], {...cl, easing: ease3});
  const rows = [
    {n: 'PRODUTO DA PRÓPRIA PLATAFORMA', c: ACC, from: 3, to: 0},
    {n: 'ANÚNCIO PAGO', c: COLD, from: 2, to: 1},
    {n: 'SUA LOJA', c: GREEN, from: 0, to: 4},
    {n: 'LOJA GRANDE', c: COLD, from: 1, to: 2},
    {n: 'OUTRA LOJA', c: COLD, from: 4, to: 3},
  ];
  return (
    <div style={{position: 'absolute', left: 1080, top: 200, width: 680, height: 560, background: 'rgba(8,18,20,0.84)', borderRadius: 18, border: '2px solid rgba(255,255,255,0.12)', opacity: ez(t, a, 0.6)}}>
      <div style={{fontFamily: COND, fontWeight: 700, fontSize: 28, letterSpacing: 4, color: GRAY, padding: '22px 30px'}}>RESULTADOS PARA "VASO DE FLOR"</div>
      {rows.map((w, i) => {
        const y = 80 + (w.from + (w.to - w.from) * k) * 92;
        return (
          <div key={i} style={{position: 'absolute', left: 30, right: 30, top: y, height: 76, display: 'flex', alignItems: 'center', gap: 18, background: 'rgba(255,255,255,0.05)', borderLeft: `8px solid ${w.c}`, borderRadius: 8, padding: '0 20px'}}>
            <div style={{fontFamily: HEAD, fontSize: 34, color: w.c, width: 44}}>{Math.round(w.from + (w.to - w.from) * k) + 1}º</div>
            <div style={{fontFamily: COND, fontWeight: 600, fontSize: 30, letterSpacing: 1, color: PAPER}}>{w.n}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Tela de escolha: primeiro "guiada" (uma opção gigante pré-marcada), depois neutra (todas iguais). */
const Escolha: React.FC<{r: R; at: Anc; neutral: Anc}> = ({r, at, neutral}) => {
  const t = useT();
  const k = interpolate(t, [r(neutral), r(neutral) + 0.9], [0, 1], {...cl, easing: ease3});
  const opts = ['BUSCADOR A', 'BUSCADOR B', 'BUSCADOR C', 'BUSCADOR D'];
  return (
    <div style={{position: 'absolute', left: 1180, top: 120, width: 420, height: 720, borderRadius: 48, background: '#0A1214', border: '10px solid #22343A', boxShadow: '0 30px 80px rgba(0,0,0,0.6)', opacity: ez(t, r(at), 0.6), padding: '60px 30px'}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, color: PAPER, textAlign: 'center', marginBottom: 26}}>{k < 0.5 ? 'Continuar com…' : 'Escolha seu buscador'}</div>
      {opts.map((o, i) => {
        const big = i === 0 ? 1 - k : 0;
        return (
          <div key={o} style={{height: 84 + big * 120, marginBottom: 18, borderRadius: 16, background: i === 0 ? `rgba(242,201,76,${0.15 + 0.75 * (1 - k)})` : 'rgba(255,255,255,0.07)', border: `3px solid ${i === 0 && k < 0.5 ? ACC : 'rgba(255,255,255,0.15)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: COND, fontWeight: 600, fontSize: 32 + big * 14, color: i === 0 && k < 0.5 ? ON_ACC : PAPER, opacity: i === 0 ? 1 : 0.35 + 0.65 * k}}>
            {o}
            {i === 0 && k < 0.5 ? ' ✓' : ''}
          </div>
        );
      })}
    </div>
  );
};

/** Balança: inclina para o grande; no PL, tende a nivelar. */
const Balanca: React.FC<{r: R; at: Anc; level?: Anc}> = ({r, at, level}) => {
  const t = useT();
  const a = r(at);
  const lv = level !== undefined ? interpolate(t, [r(level), r(level) + 1.4], [0, 1], {...cl, easing: ease3}) : 0;
  const ang = interpolate(t, [a, a + 1.0], [0, 14], {...cl, easing: ease3}) * (1 - lv * 0.8);
  const o = ez(t, a, 0.6);
  const pan = (label: string, c: string, dy: number, x: number) => (
    <div style={{position: 'absolute', left: x - 150, top: 180 + dy, width: 300, textAlign: 'center'}}>
      <div style={{width: 2, height: 90, background: GRAY, margin: '0 auto'}} />
      <div style={{height: 26, borderRadius: '0 0 150px 150px', background: c}} />
      <div style={{fontFamily: HEAD, fontSize: 44, color: c, marginTop: 14}}>{label}</div>
    </div>
  );
  const dy = Math.sin((ang * Math.PI) / 180) * 260;
  return (
    <div style={{position: 'absolute', left: 1060, top: 170, width: 720, height: 560, opacity: o}}>
      <div style={{position: 'absolute', left: 355, top: 90, width: 10, height: 400, background: GRAY}} />
      <div style={{position: 'absolute', left: 260, top: 480, width: 200, height: 20, borderRadius: 10, background: GRAY}} />
      <div style={{position: 'absolute', left: 100, top: 82, width: 520, height: 14, borderRadius: 7, background: PAPER, transform: `rotate(${-ang}deg)`}} />
      <div style={{position: 'absolute', left: 344, top: 72, width: 32, height: 32, borderRadius: 16, background: ACC}} />
      {pan('PEQUENO', GREEN, -dy, 100)}
      {pan('GRANDE', ACC, dy, 620)}
    </div>
  );
};

export const C01: SlideCfg = {
  id: 'C01',
  bg: {tint: '#1C2A22'},
  blocks: [
    {
      kind: 'big',
      pos: {x: 0, y: 300, center: true},
      lines: [
        {at: 'Antes de ir', t: 'ANTES DA EUROPA, PENSA:', size: 60, cond: true, c: GRAY},
        {at: 'Quem paga', t: <span>QUEM PAGA A CONTA <span style={{color: ACC}}>HOJE?</span></span>, size: 140},
      ],
    },
  ],
};

export const C02: SlideCfg = {
  id: 'C02',
  bg: {v: 'v04-desenvolvedor-escritorio.mp4', len: 9.92, dim: 0.3},
  k: ['O dono de app', '1 · O DONO DE APP PEQUENO', ACC],
  blocks: [
    {
      kind: 'list',
      pos: {x: 150, y: 190},
      size: 50,
      items: [
        {at: 'Ele depende', t: 'DEPENDE DA LOJA DE APLICATIVOS', mark: '1'},
        {at: 'A comissão', t: 'A COMISSÃO COME PARTE DO QUE ELE GANHA', mark: '2'},
        {at: 'E ele não escolhe', t: 'NÃO ESCOLHE O CARDÁPIO', mark: '3'},
      ],
    },
    {kind: 'box', pos: {x: 150, y: 560}, at: 'Ou aceita', t: 'OU ACEITA, OU SAI.', size: 80},
  ],
  ficha: {
    at: 'A comissão',
    y: 470,
    title: 'COMISSÃO DAS GRANDES LOJAS',
    lines: [
      [['A comissão', 0.3], 'Padrão: até 30% de cada venda'],
      [['A comissão', 0.8], 'Pequeno desenvolvedor: 15% nos programas das lojas'],
    ],
  },
  src: 'Fonte: regras públicas da App Store e do Google Play',
};

export const C03: SlideCfg = {
  id: 'C03',
  bg: {v: 'v05-lojista-florista.mp4', len: 26.29, dim: 0.34},
  k: ['O pequeno lojista', '2 · O PEQUENO LOJISTA', ACC],
  blocks: [
    {
      kind: 'big',
      pos: {x: 150, y: 170},
      out: ['Ela pode favorecer', -0.2],
      lines: [
        {at: 'Ele depende', t: 'DEPENDE DO RANKING.', size: 70},
        {at: 'Se o produto', t: 'NÃO APARECE? NÃO VENDE.', size: 70},
        {at: 'E quem define', t: <span style={{color: ACC}}>QUEM DEFINE? A PLATAFORMA.</span>, size: 70},
      ],
    },
    {
      kind: 'list',
      pos: {x: 150, y: 190},
      size: 50,
      items: [
        {at: 'Ela pode favorecer', t: 'FAVORECE O PRÓPRIO SERVIÇO', mark: '!'},
        {at: 'mudar a regra', t: 'MUDA A REGRA', mark: '!'},
        {at: 'mudar o algoritmo', t: 'MUDA O ALGORITMO', mark: '!'},
      ],
    },
    {kind: 'box', pos: {x: 150, y: 600}, at: 'E o lojista', t: 'E O LOJISTA NÃO SABE POR QUÊ', size: 58},
    {kind: 'node', render: (r) => <Ranking r={r} at={'Ele depende'} drop={'Ela pode favorecer'} />},
  ],
  src: 'Ilustração · exemplo genérico de ranking',
};

export const C04: SlideCfg = {
  id: 'C04',
  bg: {v: 'v04-desenvolvedor-escritorio.mp4', len: 9.92, from: 3, dim: 0.26, blur: 3},
  k: ['O desenvolvedor', '3 · O DESENVOLVEDOR', ACC],
  t: [['Durante anos', 'DURANTE ANOS, NÃO PODIA:', 80]],
  blocks: [
    {
      kind: 'tags',
      pos: {x: 150, y: 330, w: 1620},
      cols: 2,
      ts: 50,
      h: 150,
      items: [
        {at: 'avisar', t: 'AVISAR DE PREÇO MENOR FORA DA LOJA', c: RED_SOFT, strike: 'avisar'},
        {at: 'Não podia mandar', t: 'MANDAR UM LINK PARA PAGAR FORA', c: RED_SOFT, strike: 'Não podia mandar'},
      ],
    },
    {kind: 'box', pos: {x: 150, y: 540}, at: 'A plataforma', t: 'A PLATAFORMA NO MEIO, COBRANDO PELO MEIO', size: 56},
    {kind: 'stamp', pos: {x: 150, y: 680}, at: 'Na Europa', t: 'NA EUROPA, VIROU MULTA', size: 58, rot: -3},
  ],
  overlay: (r) => <MiniTarjaAt at={r(['Na Europa', 0.6])} />,
  src: 'Regra antiga das lojas de apps (anti-steering) · valor da multa europeia: mais adiante',
};

const MiniTarjaAt: React.FC<{at: number}> = ({at}) => <MiniTarja at={at} style={{right: 160, bottom: 280}} size={54} />;

export const C05: SlideCfg = {
  id: 'C05',
  bg: {tint: '#152943'},
  k: ['E o Brasil já', 'O BRASIL JÁ TEVE UMA PRÉVIA', GREEN],
  t: [[['E o Brasil já', 0.5], <>CADE × APPLE · ACORDO DE <span style={{color: ACC}}>23/12/2025</span></>, 70]],
  blocks: [
    {
      kind: 'list',
      pos: {x: 150, y: 250},
      size: 46,
      out: ['Mas é um acordo', -0.2],
      items: [
        {at: 'Lojas alternativas', t: 'LOJAS ALTERNATIVAS NO IPHONE', c: GREEN},
        {at: 'Pagamento fora', t: 'PAGAMENTO FORA DA APP STORE', c: GREEN},
        {at: 'E o fim', t: 'PODE AVISAR DE PREÇO MAIS BAIXO FORA', c: GREEN},
      ],
    },
    {
      kind: 'stats',
      pos: {x: 150, y: 520},
      gap: 110,
      out: ['Mas é um acordo', -0.2],
      items: [
        {at: 'Prazo', v: 105, label: 'DIAS PARA IMPLEMENTAR', size: 120},
        {at: 'Multa', txt: 'R$ 150 MI', label: 'MULTA MÁXIMA SE DESCUMPRIR', size: 120},
      ],
    },
    {
      kind: 'big',
      pos: {x: 150, y: 290},
      lines: [
        {at: 'Mas é um acordo', t: 'UM ACORDO COM 1 EMPRESA.', size: 84},
        {at: 'O PL quer', t: <span style={{color: ACC}}>O PL QUER REGRA PARA O SETOR.</span>, size: 84},
      ],
    },
  ],
  ficha: {
    at: ['Cade fechou', 0.6],
    title: 'O ACORDO',
    c: GREEN,
    lines: [
      [['Cade fechou', 1.0], 'Termo de Compromisso de Cessação (TCC)'],
      [['Cade fechou', 1.5], 'Caso nasceu de denúncia do Mercado Livre (2022)'],
      [['Cade fechou', 2.0], 'Vale por 3 anos'],
    ],
  },
  src: 'Fonte: Cade — TCC com a Apple, 23/12/2025 (IstoÉ Dinheiro, Tecnoblog, MacMagazine)',
};

export const C06: SlideCfg = {
  id: 'C06',
  bg: {v: 'x-maos-celular.mp4', len: 15.02, dim: 0.3},
  blocks: [
    {
      kind: 'big',
      pos: {x: 150, y: 170},
      lines: [
        {at: 'Isso não é teoria', t: 'ISSO NÃO É TEORIA.', size: 90},
        {at: 'É rotina', t: <span style={{color: ACC}}>É ROTINA.</span>, size: 110},
        {at: 'E quando vira', t: 'NINGUÉM PERCEBE O CUSTO. SÓ SENTE:', size: 54, cond: true, c: GRAY},
      ],
    },
    {
      kind: 'tags',
      pos: {x: 150, y: 560},
      cols: 3,
      ts: 60,
      h: 120,
      items: [
        {at: 'no preço', t: 'NO PREÇO', c: ACC},
        {at: 'no prazo', t: 'NO PRAZO', c: ACC},
        {at: 'na falta', t: 'NA FALTA DE OPÇÃO', c: ACC},
      ],
    },
  ],
};

export const C07: SlideCfg = {
  id: 'C07',
  bg: {tint: '#1C2A22'},
  k: ['O usuário também', '4 · O USUÁRIO TAMBÉM PAGA', ACC],
  blocks: [
    {
      kind: 'big',
      pos: {x: 150, y: 200},
      lines: [
        {at: 'Ele vê', t: 'VÊ UMA TELA.', size: 80},
        {at: 'Ele acha', t: 'ACHA QUE É ESCOLHA.', size: 80},
        {at: 'Mas a tela', t: <span style={{color: RED_SOFT}}>A TELA FOI DESENHADA<br />POR QUEM TEM INTERESSE.</span>, size: 58},
      ],
      out: ['Tela de escolha neutra', -0.2],
    },
    {
      kind: 'big',
      pos: {x: 150, y: 220},
      lines: [
        {at: 'Tela de escolha neutra', t: 'TELA DE ESCOLHA NEUTRA:', size: 70, c: GRAY},
        {at: 'Escolha de verdade', t: <span style={{color: GREEN}}>ESCOLHA DE VERDADE.</span>, size: 92},
        {at: 'Não escolha guiada', t: 'NÃO ESCOLHA GUIADA.', size: 92},
      ],
    },
    {kind: 'node', render: (r) => <Escolha r={r} at={'Ele vê'} neutral={'Tela de escolha neutra'} />},
  ],
  src: 'Ilustração · tela de escolha genérica',
};

export const C08: SlideCfg = {
  id: 'C08',
  bg: {tint: '#2A2333'},
  k: ['A comissão', 'NÃO É SÓ A COMISSÃO', ACC],
  blocks: [
    {
      kind: 'list',
      pos: {x: 150, y: 200},
      size: 54,
      items: [
        {at: 'A comissão', t: 'COMISSÃO DA LOJA', mark: '+'},
        {at: 'não aparecer', t: 'CUSTO DE NÃO APARECER', mark: '+'},
        {at: 'de depender', t: 'CUSTO DE DEPENDER', mark: '+'},
        {at: 'para onde ir', t: 'CUSTO DE NÃO TER PARA ONDE IR', mark: '+'},
      ],
    },
    {kind: 'box', pos: {x: 150, y: 600}, at: 'Não é só uma taxa', t: 'NÃO É SÓ UMA TAXA.', size: 60},
    {kind: 'stamp', pos: {x: 900, y: 600}, at: 'É a sensação', t: 'A PORTA É UMA SÓ', size: 66, rot: -5},
  ],
};

export const C09: SlideCfg = {
  id: 'C09',
  bg: {tint: '#17302F'},
  blocks: [
    {
      kind: 'big',
      pos: {x: 150, y: 200},
      lines: [
        {at: 'Se você é pequeno', t: <span style={{color: GREEN}}>PEQUENO NÃO NEGOCIA.</span>, size: 80},
        {at: 'Você aceita', t: 'ACEITA.', size: 80},
        {at: 'Se você é grande', t: <span style={{color: ACC}}>GRANDE DESENHA A REGRA.</span>, size: 80},
      ],
    },
    {kind: 'node', render: (r) => <Balanca r={r} at={'Se você é pequeno'} />},
  ],
};

export const C10: SlideCfg = {
  id: 'C10',
  bg: {tint: '#17302F'},
  k: ['O PL quer', 'O PL QUER MEXER NESSA BALANÇA', ACC],
  blocks: [
    {
      kind: 'list',
      pos: {x: 150, y: 200},
      size: 46,
      out: ['Não é sobre punir', -0.2],
      items: [
        {at: 'Não com preço', t: 'PREÇO TABELADO', mark: '✕', markBg: RED_SOFT, strike: ['Não com preço', 0.5]},
        {at: 'transparência', t: 'TRANSPARÊNCIA', c: GREEN},
        {at: 'interoperabilidade', t: 'INTEROPERABILIDADE', c: GREEN},
        {at: 'acesso a dados', t: 'ACESSO A DADOS', c: GREEN},
        {at: 'proibição', t: 'SEM FAVORECER O PRÓPRIO SERVIÇO', c: GREEN},
      ],
    },
    {
      kind: 'big',
      pos: {x: 150, y: 260},
      lines: [
        {at: 'Não é sobre punir', t: 'NÃO É PUNIR SUCESSO.', size: 80, c: GRAY},
        {at: 'É sobre impedir', t: <span style={{color: ACC}}>É IMPEDIR QUE O SUCESSO</span>, size: 72},
        {at: ['É sobre impedir', 0.4], t: <span style={{color: ACC}}>FECHE A PORTA.</span>, size: 72},
      ],
    },
    {kind: 'node', render: (r) => <Balanca r={r} at={0.2} level={'transparência'} />},
  ],
  src: 'Fonte: PL 4.675/2025 — texto aprovado pela Câmara',
};

export const C11: SlideCfg = {
  id: 'C11',
  bg: {v: 'v01-parlamento-europeu.mp4', len: 8.53, dim: 0.26, blur: 2},
  k: ['A Europa já tentou', 'A EUROPA JÁ TENTOU', BLUE],
  blocks: [
    {
      kind: 'tags',
      pos: {x: 150, y: 190},
      cols: 3,
      ts: 46,
      h: 110,
      out: ['Então não é', -0.2],
      items: [
        {at: 'Tem multa', t: 'MULTA', c: GREEN},
        {at: 'Tem loja', t: 'LOJA ALTERNATIVA', c: GREEN},
        {at: 'Tem tela', t: 'TELA DE ESCOLHA', c: GREEN},
        {at: 'usuário confuso', t: 'USUÁRIO CONFUSO', c: RED_SOFT},
        {at: 'E pesquisa', t: 'PESQUISA MOSTRANDO ATRITO', c: RED_SOFT},
      ],
    },
    {
      kind: 'big',
      pos: {x: 150, y: 200},
      lines: [
        {at: 'Então não é', t: 'NÃO É VITÓRIA AUTOMÁTICA.', size: 80},
        {at: 'Nem fracasso', t: 'NEM FRACASSO AUTOMÁTICO.', size: 80},
      ],
    },
    {kind: 'stamp', pos: {x: 150, y: 470}, at: 'É disputa', t: 'É DISPUTA', size: 110, rot: -5},
    {kind: 'box', pos: {x: 900, y: 520}, at: 'E agora', t: 'AGORA: O PLACAR EUROPEU', size: 54, bg: BLUE, fg: PAPER},
  ],
  src: 'Fontes: Comissão Europeia (2025) · Nextrade (2025) · ECIPE/Ipsos (2025)',
};
