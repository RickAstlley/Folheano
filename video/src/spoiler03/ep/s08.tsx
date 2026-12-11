import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {COND, HEAD, LogoMark, PAPER, SANS, blurIn, cl, ez, useScene, useT} from '../kit';
import {ACC, Anc, BLUE, Flag, GRAY, GREEN, RED_SOFT, SlideCfg} from './parts';

// S08 a S10 — a pergunta final (o que acompanhar), o fecho e a chamada do próximo episódio.

type R = (a: Anc | undefined) => number;

/** Caixa de comentário genérica (sem comentários inventados): campo vazio com a pergunta. */
const Comenta: React.FC<{r: R; at: Anc; q: React.ReactNode}> = ({r, at, q}) => {
  const t = useT();
  const a = r(at);
  const k = ez(t, a, 0.6);
  const caret = Math.floor(t * 2) % 2 === 0 ? 1 : 0;
  return (
    <div style={{position: 'absolute', left: 360, right: 360, top: 470, opacity: Math.min(1, k * 1.3), filter: blurIn(k, 10), transform: `translateY(${(1 - k) * 30}px)`}}>
      <div style={{fontFamily: COND, fontWeight: 700, fontSize: 30, letterSpacing: 5, color: GRAY, marginBottom: 14}}>COMENTÁRIOS</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, background: 'rgba(8,18,20,0.85)', border: `3px solid ${ACC}`, borderRadius: 60, padding: '24px 36px'}}>
        <div style={{width: 64, height: 64, borderRadius: 32, background: 'rgba(244,241,232,0.15)'}} />
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: PAPER}}>
          {q}
          <span style={{opacity: caret, color: ACC}}> |</span>
        </div>
      </div>
    </div>
  );
};

export const H01: SlideCfg = {
  id: 'H01',
  bg: {v: 'v02-congresso-brasilia.mp4', len: 10.75, from: 4, dim: 0.3, blur: 2},
  blocks: [
    {kind: 'big', pos: {x: 0, y: 260, center: true}, lines: [{at: 'O Brasil vai', t: <>O BRASIL VAI PELO <span style={{color: ACC}}>MESMO CAMINHO?</span></>, size: 110}]},
    {kind: 'box', pos: {x: 0, y: 500, center: true}, at: 'Comenta', t: 'COMENTA', size: 80},
  ],
};

export const H02: SlideCfg = {
  id: 'H02',
  bg: {tint: '#152943'},
  k: ['Pensa comigo', 'ONDE ESTAMOS', ACC],
  blocks: [
    {
      kind: 'list',
      pos: {x: 150, y: 180},
      size: 50,
      out: ['Então a pergunta', -0.2],
      items: [
        {at: 'O PL está', t: 'BRASIL: PL NO SENADO', mark: '→', c: GREEN},
        {at: 'A Europa já', t: 'EUROPA: JÁ MULTOU', mark: '→', c: BLUE},
        {at: 'O usuário europeu', t: 'USUÁRIO EUROPEU MAL SABE DA LEI', mark: '!', markBg: RED_SOFT},
        {at: 'E o Google', t: 'GOOGLE SEGUE COM MAIS DE 90% DA BUSCA', mark: '!', markBg: RED_SOFT},
      ],
    },
    {
      kind: 'big',
      pos: {x: 150, y: 240},
      lines: [
        {at: 'Então a pergunta', t: 'A PERGUNTA NÃO É SÓ:', size: 60, cond: true, c: GRAY},
        {at: 'se a lei passa', t: 'A LEI PASSA?', size: 110},
        {at: 'É se ela muda', t: <span style={{color: ACC}}>ELA MUDA A VIDA DE QUEM USA?</span>, size: 100},
      ],
    },
  ],
  src: 'Fontes: Congresso Nacional · Comissão Europeia (2024–2026) · ECIPE/Ipsos (jul/2025) · StatCounter (buscas, Europa)',
};

export const H03: SlideCfg = {
  id: 'H03',
  bg: {tint: '#17302F'},
  k: ['E dá para', 'O QUE ACOMPANHAR DAQUI PARA A FRENTE', ACC],
  blocks: [
    {
      kind: 'list',
      pos: {x: 150, y: 190},
      size: 44,
      out: ['A regra só', -0.2],
      items: [
        {at: 'Primeiro', t: 'A VOTAÇÃO NO SENADO', mark: '1'},
        {at: 'Depois, a sanção', t: 'A SANÇÃO', mark: '2'},
        {at: 'quais empresas', t: 'QUAIS EMPRESAS O CADE VAI DESIGNAR', mark: '3'},
        {at: 'quais obrigações', t: 'QUAIS OBRIGAÇÕES CADA UMA VAI TER', mark: '4'},
      ],
    },
    {kind: 'big', pos: {x: 150, y: 260}, lines: [{at: 'A regra só', t: <>A REGRA SÓ CONTA QUANDO <span style={{color: ACC}}>APARECE NA SUA TELA.</span></>, size: 96}]},
  ],
  ficha: {
    at: 'termômetro',
    y: 190,
    title: 'TERMÔMETRO · CADE × APPLE',
    c: GREEN,
    lines: [
      ['loja alternativa', 'Loja alternativa no iPhone'],
      ['pagamento', 'Pagamento por fora da App Store'],
      [['pagamento', 1.0], 'Acordo de 23/12/2025 · 105 dias para implementar'],
    ],
    leave: ['A regra só', -0.2],
  },
  src: 'Fontes: Congresso Nacional — tramitação do PL 4.675/2025 · Cade — TCC com a Apple (23/12/2025)',
};

const Cabecas: React.FC<{r: R}> = ({r}) => {
  const t = useT();
  return (
    <div style={{position: 'absolute', left: 150, top: 170, display: 'flex', gap: 410}}>
      <div style={{fontFamily: HEAD, fontSize: 64, color: GREEN, opacity: ez(t, r('avanço'), 0.5)}}>AVANÇO</div>
      <div style={{fontFamily: HEAD, fontSize: 64, color: RED_SOFT, opacity: ez(t, r('atrito'), 0.5)}}>ATRITO</div>
    </div>
  );
};

export const H04: SlideCfg = {
  id: 'H04',
  bg: {tint: '#152943'},
  k: ['E a Europa mostra', 'A EUROPA MOSTRA AS DUAS COISAS', ACC],
  blocks: [
    {
      kind: 'list',
      pos: {x: 150, y: 260},
      size: 54,
      items: [
        {at: 'Mostra multa', t: 'MULTA', c: GREEN},
        {at: 'Mostra loja', t: 'LOJA ALTERNATIVA', c: GREEN},
        {at: 'Mostra tela', t: 'TELA DE ESCOLHA', c: GREEN},
      ],
    },
    {kind: 'list', pos: {x: 900, y: 260}, size: 54, items: [{at: 'E mostra usuário', t: 'USUÁRIO QUE NEM SABE DA LEI', mark: '!', markBg: RED_SOFT}]},
    {
      kind: 'node',
      render: (r) => <Cabecas r={r} />,
    },
    {kind: 'stamp', pos: {x: 900, y: 520}, at: 'são verdadeiras', t: 'AS DUAS SÃO VERDADEIRAS', size: 50, rot: -4},
  ],
};

export const H05: SlideCfg = {
  id: 'H05',
  bg: {v: 'v05-lojista-florista.mp4', len: 26.29, from: 10, dim: 0.3, blur: 2},
  k: ['Então o Brasil', 'O BRASIL TEM UMA CHANCE', GREEN],
  blocks: [
    {
      kind: 'list',
      pos: {x: 150, y: 180},
      size: 44,
      items: [
        {at: 'Pode olhar', t: 'OLHAR O TESTE EUROPEU', c: GREEN},
        {at: 'o que funcionou', t: 'VER O QUE FUNCIONOU', c: GREEN},
        {at: 'o que atritou', t: 'VER O QUE ATRITOU', c: GREEN},
        {at: 'Pode desenhar', t: 'DESENHAR MELHOR', c: GREEN},
      ],
    },
    {
      kind: 'tags',
      pos: {x: 1000, y: 180, w: 760},
      cols: 1,
      ts: 40,
      h: 96,
      items: [
        {at: 'quem vende', t: 'OUVIR QUEM VENDE', c: ACC},
        {at: 'quem desenvolve', t: 'OUVIR QUEM DESENVOLVE', c: ACC},
        {at: 'quem busca', t: 'OUVIR QUEM BUSCA', c: ACC},
      ],
    },
    {kind: 'list', pos: {x: 150, y: 620}, size: 54, items: [{at: 'Ou pode só', t: 'OU SÓ COPIAR O TEXTO E ACHAR QUE RESOLVEU', mark: '✕', markBg: RED_SOFT, strike: ['e achar', 0.4]}]},
  ],
};

export const H06: SlideCfg = {
  id: 'H06',
  bg: {tint: '#0E1A1C'},
  blocks: [
    {
      kind: 'big',
      pos: {x: 0, y: 260, center: true},
      lines: [
        {at: 'A diferença entre', t: <><span style={{color: GRAY}}>COPIAR</span> × <span style={{color: ACC}}>APRENDER</span></>, size: 150},
        {at: 'é o que acontece', t: 'A DIFERENÇA É O QUE ACONTECE DEPOIS.', size: 70},
      ],
    },
  ],
};

export const H07: SlideCfg = {
  id: 'H07',
  bg: {v: 'x-maos-celular.mp4', len: 15.02, from: 2, dim: 0.34, blur: 3},
  blocks: [
    {
      kind: 'big',
      pos: {x: 0, y: 190, center: true},
      lines: [
        {at: 'Deixa nos', t: 'DEIXA NOS COMENTÁRIOS', size: 96},
        {at: 'Sem torcida', t: <>SEM TORCIDA. <span style={{color: ACC}}>COM EXPERIÊNCIA.</span></>, size: 64, cond: true},
      ],
    },
    {kind: 'node', render: (r) => <Comenta r={r} at={'O que mudou'} q="O que mudou no seu dia?" />},
  ],
};

export const I01: SlideCfg = {
  id: 'I01',
  bg: {v: 'v10-celular-rua.mp4', len: 31.95, from: 18, dim: 0.34},
  blocks: [
    {
      kind: 'big',
      pos: {x: 150, y: 170},
      lines: [
        {at: 'A regra só', t: 'A REGRA SÓ VIRA VITÓRIA', size: 96},
        {at: 'quando muda', t: <span style={{color: ACC}}>QUANDO MUDA O DIA DE QUEM ESTÁ</span>, size: 76},
        {at: 'do outro lado', t: <span style={{color: ACC}}>DO OUTRO LADO DA TELA.</span>, size: 76},
      ],
    },
    {
      kind: 'list',
      pos: {x: 150, y: 540},
      size: 50,
      items: [
        {at: 'Não só o papel', t: 'NÃO SÓ O PAPEL DA AUTORIDADE', mark: '✕', markBg: GRAY},
        {at: 'Não só o discurso', t: 'NÃO SÓ O DISCURSO DA EMPRESA', mark: '✕', markBg: GRAY},
      ],
    },
  ],
};

export const I02: SlideCfg = {
  id: 'I02',
  bg: {v: 'v05-lojista-florista.mp4', len: 26.29, from: 2, dim: 0.3},
  blocks: [
    {
      kind: 'tags',
      pos: {x: 150, y: 300},
      cols: 3,
      ts: 60,
      h: 150,
      items: [
        {at: 'O dia do lojista', t: 'O DIA DO LOJISTA', c: ACC},
        {at: 'O dia do desenvolvedor', t: 'DO DESENVOLVEDOR', c: ACC},
        {at: 'O dia de quem', t: 'DE QUEM BUSCA', c: ACC},
      ],
    },
  ],
};

export const I03: SlideCfg = {
  id: 'I03',
  bg: {v: 'v07-paulista-drone.mp4', len: 42.97, from: 20, dim: 0.32},
  blocks: [
    {
      kind: 'tags',
      pos: {x: 150, y: 170},
      cols: 3,
      ts: 80,
      h: 140,
      out: ['E o Brasil está', -0.2],
      items: [
        {at: 'a lei é pressão', t: 'PRESSÃO', c: ACC},
        {at: 'É porta', t: 'PORTA', c: ACC},
        {at: 'É teste', t: 'TESTE', c: ACC},
      ],
    },
    {
      kind: 'big',
      pos: {x: 150, y: 200},
      lines: [
        {at: 'E o Brasil está', t: <>O BRASIL ESTÁ <span style={{color: GREEN}}>NO COMEÇO</span> DESSE TESTE.</>, size: 80},
        {at: 'O começo', t: 'O COMEÇO NÃO É O FIM.', size: 96},
        {at: 'Mas também', t: <span style={{color: ACC}}>MAS NÃO É DESCULPA PARA PARAR.</span>, size: 80},
      ],
    },
  ],
};

/** Tela preta com a última frase em branco. */
export const I04: React.FC = () => {
  const t = useT();
  const sc = useScene();
  const a = sc('I04').start + 0.3;
  const k = ez(t, a, 1.0);
  const k2 = ez(t, a + 2.2, 1.0);
  return (
    <AbsoluteFill style={{background: '#000', alignItems: 'center', justifyContent: 'center', padding: '0 240px 140px', textAlign: 'center'}}>
      <div style={{fontFamily: HEAD, fontSize: 84, lineHeight: 1.16, color: PAPER, opacity: k, filter: blurIn(k, 12)}}>O TESTE SÓ TERMINA QUANDO O USUÁRIO SENTE A DIFERENÇA</div>
      <div style={{fontFamily: HEAD, fontSize: 84, lineHeight: 1.16, color: ACC, opacity: k2, filter: blurIn(k2, 12), marginTop: 10}}>SEM PRECISAR SABER O NOME DA LEI.</div>
    </AbsoluteFill>
  );
};

/** Chamada do próximo episódio: Pix, Brasil × Suécia, logo. Corte seco no fim. */
export const J01: React.FC = () => {
  const t = useT();
  const sc = useScene();
  const a = sc('J01').start + 0.2;
  const k = ez(t, a, 0.6);
  const f = ez(t, a + 0.6, 0.6);
  const lg = ez(t, sc('J01').end - 2.4, 0.6);
  const pix = interpolate(t, [a, a + 1.2], [0.6, 1], cl);
  return (
    <AbsoluteFill style={{background: '#0B1517', alignItems: 'center', justifyContent: 'center', paddingBottom: 160}}>
      <div style={{fontFamily: COND, fontWeight: 700, fontSize: 40, letterSpacing: 8, color: GRAY, opacity: k}}>NO PRÓXIMO EPISÓDIO</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 60, marginTop: 30, opacity: f, transform: `scale(${0.9 + 0.1 * f})`}}>
        <Flag c="br" w={180} />
        <svg width={170} height={170} viewBox="0 0 100 100" style={{transform: `rotate(45deg) scale(${pix})`}}>
          <rect x={18} y={18} width={64} height={64} rx={16} fill="none" stroke={ACC} strokeWidth={9} />
          <rect x={38} y={38} width={24} height={24} rx={6} fill={ACC} />
        </svg>
        <Flag c="se" w={180} />
      </div>
      <div style={{fontFamily: HEAD, fontSize: 130, color: PAPER, marginTop: 20, opacity: f}}>
        PIX <span style={{color: ACC}}>×</span> SUÉCIA
      </div>
      <div style={{position: 'absolute', bottom: 260, opacity: lg, transform: `scale(${0.9 + 0.1 * lg})`}}>
        <LogoMark scale={1} />
      </div>
    </AbsoluteFill>
  );
};

