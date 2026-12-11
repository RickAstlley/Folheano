import React from 'react';
import {COND, HEAD, PAPER, useT, ez, blurIn} from '../kit';
import {ACC, Anc, BLUE, CardBox, Flag, GRAY, GREEN, RED_SOFT, SlideCfg} from './parts';

// S06 — Brasil × Europa lado a lado: semelhanças, critérios, fase, placar e a separação concorrência × conteúdo.

type R = (a: Anc | undefined) => number;
type Col = {flag: 'br' | 'ue'; title: string; c: string; at: Anc; lines: [Anc, React.ReactNode][]};

/** Duas colunas lado a lado (Brasil × União Europeia), cada linha entra na sua frase. */
export const Compare: React.FC<{r: R; cols: [Col, Col]; y?: number; size?: number}> = ({r, cols, y = 190, size = 44}) => {
  const t = useT();
  return (
    <div style={{position: 'absolute', left: 150, top: y, display: 'flex', gap: 60}}>
      {cols.map((c, i) => {
        const k = ez(t, r(c.at), 0.6);
        return (
          <div key={i} style={{opacity: Math.min(1, k * 1.3), filter: blurIn(k, 10), transform: `translateY(${(1 - k) * 30}px)`}}>
            <CardBox w={780} c={c.c} style={{minHeight: 520}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 20, marginBottom: 12}}>
                <Flag c={c.flag} w={74} />
                <div style={{fontFamily: COND, fontWeight: 700, fontSize: 38, letterSpacing: 4, color: c.c}}>{c.title}</div>
              </div>
              {c.lines.map(([a, tx], j) => {
                const kk = ez(t, r(a), 0.5);
                return (
                  <div key={j} style={{fontFamily: HEAD, fontSize: size, lineHeight: 1.16, color: PAPER, marginTop: 16, opacity: kk, filter: blurIn(kk, 8), transform: `translateX(${(1 - kk) * -24}px)`}}>
                    {tx}
                  </div>
                );
              })}
            </CardBox>
          </div>
        );
      })}
    </div>
  );
};

/** Efeitos das linhas de um Compare (ticks). */
export const compareAnchors = (cols: [Col, Col]) => cols.flatMap((c) => [c.at, ...c.lines.map((l) => l[0])]);

const BR = (at: Anc, lines: [Anc, React.ReactNode][], title = 'BRASIL · PL 4.675/2025'): Col => ({flag: 'br', title, c: GREEN, at, lines});
const UE = (at: Anc, lines: [Anc, React.ReactNode][], title = 'UNIÃO EUROPEIA · DMA'): Col => ({flag: 'ue', title, c: BLUE, at, lines});
const Y = (s: string) => <span style={{color: ACC}}>{s}</span>;

export const F01: SlideCfg = {
  id: 'F01',
  bg: {tint: '#152943'},
  k: ['Agora compara', 'AGORA COMPARA · BRASIL × EUROPA', ACC],
  t: [['Semelhança', 'SEMELHANÇA: OS DOIS SÃO PREVENTIVOS', 80]],
  blocks: [
    {
      kind: 'steps',
      pos: {x: 150, y: 380},
      ts: 56,
      items: [
        {at: 'Designam', t: 'DESIGNAM', s: 'antes do abuso'},
        {at: 'Impõem', t: 'OBRIGAM', s: 'deveres por empresa'},
        {at: 'Acompanham', t: 'ACOMPANHAM', s: 'revisão e fiscalização'},
      ],
    },
    {
      kind: 'node',
      render: () => (
        <div style={{position: 'absolute', right: 150, top: 640, display: 'flex', gap: 24, alignItems: 'center'}}>
          <Flag c="br" w={110} />
          <div style={{fontFamily: HEAD, fontSize: 70, color: ACC}}>=</div>
          <Flag c="ue" w={110} />
        </div>
      ),
    },
  ],
  src: 'Fontes: PL 4.675/2025 · Digital Markets Act',
};

export const F02: SlideCfg = {
  id: 'F02',
  bg: {tint: '#17302F'},
  k: ['Os dois falam', 'OS DOIS FALAM DE', ACC],
  blocks: [
    {
      kind: 'tags',
      pos: {x: 150, y: 190},
      cols: 3,
      ts: 42,
      ss: 26,
      h: 150,
      out: ['Os dois miram', -0.2],
      items: [
        {at: 'transparência', t: 'TRANSPARÊNCIA', s: 'BR ✓ · UE ✓', c: GREEN},
        {at: 'Interoperabilidade', t: 'INTEROPERABILIDADE', s: 'BR ✓ · UE ✓', c: GREEN},
        {at: 'Acesso', t: 'ACESSO A DADOS', s: 'BR ✓ · UE ✓', c: GREEN},
        {at: 'Não discriminação', t: 'NÃO DISCRIMINAÇÃO', s: 'BR ✓ · UE ✓', c: GREEN},
        {at: 'Proibição', t: 'SEM AUTOFAVORECIMENTO', s: 'BR ✓ · UE ✓', c: GREEN},
        {at: 'Tela de escolha', t: 'TELA DE ESCOLHA', s: 'BR ✓ · UE ✓', c: GREEN},
      ],
    },
    {kind: 'box', pos: {x: 150, y: 200}, at: 'Os dois miram', t: 'O MESMO ALVO: CONTROLADORES DE ACESSO', size: 54},
    {
      kind: 'tags',
      pos: {x: 150, y: 360},
      cols: 4,
      ts: 46,
      h: 120,
      items: [
        {at: 'Ecossistema', t: 'ECOSSISTEMA', c: ACC},
        {at: 'Poder', t: 'PODER DE MERCADO', c: ACC},
        {at: 'Efeito', t: 'EFEITO DE REDE', c: ACC},
        {at: ['Dados', 0, 1], t: 'DADOS', c: ACC},
      ],
    },
  ],
  src: 'Fontes: PL 4.675/2025 · Digital Markets Act',
};

const F03cols: [Col, Col] = [
  BR('Faturamento', [
    ['Faturamento', <>{Y('R$ 50 BI')} NO MUNDO OU {Y('R$ 5 BI')} NO BRASIL</>],
    ['Mais atuar', '+ CONTROLADOR DE ACESSO OU ECOSSISTEMA'],
    ['Mais seis', <>+ {Y('6 CARACTERÍSTICAS')} AO MESMO TEMPO</>],
  ]),
  UE('Na Europa', [
    ['Na Europa', <>{Y('€ 7,5 BI')} NA UE OU {Y('€ 75 BI')} DE VALOR</>],
    ['E quarenta', <>+ {Y('45 MI')} DE USUÁRIOS POR MÊS</>],
    [['E quarenta', 1.2], '+ 10 MIL USUÁRIOS EMPRESARIAIS'],
  ]),
];
export const F03: SlideCfg = {
  id: 'F03',
  bg: {tint: '#152943'},
  k: ['Olha a diferença', 'A DIFERENÇA · QUEM ENTRA NA REGRA', ACC],
  blocks: [{kind: 'node', render: (r) => <Compare r={r} cols={F03cols} y={180} size={54} />}],
  src: 'Fontes: PL 4.675/2025 · DMA, art. 3',
};

export const F04: SlideCfg = {
  id: 'F04',
  bg: {tint: '#17302F'},
  blocks: [
    {
      kind: 'big',
      pos: {x: 150, y: 170},
      lines: [
        {at: 'A Europa combina', t: <><span style={{color: BLUE}}>UE:</span> NÚMEROS + DESIGNAÇÃO</>, size: 80},
        {at: 'O Brasil combina', t: <><span style={{color: GREEN}}>BRASIL:</span> FATURAMENTO + ESTRUTURA</>, size: 80},
      ],
    },
    {
      kind: 'big',
      pos: {x: 150, y: 470},
      lines: [
        {at: 'Não é só tamanho', t: 'NÃO É SÓ TAMANHO.', size: 90, c: GRAY},
        {at: 'É jeito', t: <span style={{color: ACC}}>É JEITO DE OPERAR.</span>, size: 110},
      ],
    },
  ],
};

const F05cols: [Col, Col] = [
  UE('O DMA já', [
    ['O DMA já', <>{Y('EM VIGOR')} DESDE 07/03/2024</>],
    ['A Europa já multou', <>{Y('JÁ MULTOU')} (2025 E 2026)</>],
    ['A Europa já tem', <>{Y('REVISÃO OFICIAL')} (ABR/2026)</>],
  ]),
  BR('O PL ainda', [
    ['O PL ainda', 'NO SENADO'],
    ['Falta sanção', 'FALTA SANÇÃO'],
    ['O Brasil ainda não', 'NINGUÉM DESIGNADO'],
    ['O Brasil ainda está', <span style={{color: ACC}}>NO COMEÇO</span>],
  ]),
];
export const F05: SlideCfg = {
  id: 'F05',
  bg: {tint: '#152943'},
  k: ['Outra diferença', 'OUTRA DIFERENÇA · A FASE', ACC],
  blocks: [{kind: 'node', render: (r) => <Compare r={r} cols={F05cols} y={180} size={62} />}],
  src: 'Fontes: Comissão Europeia (2024–2026) · Congresso Nacional',
};

export const F06: SlideCfg = {
  id: 'F06',
  bg: {v: 'v06-rua-antuerpia.mp4', len: 16.73, from: 3, dim: 0.32, blur: 2},
  blocks: [
    {
      kind: 'big',
      pos: {x: 150, y: 190},
      lines: [
        {at: 'Isso muda', t: 'ISSO MUDA O TEMPO.', size: 90, c: GRAY},
        {at: 'A Europa testou', t: <><span style={{color: BLUE}}>A EUROPA TESTOU.</span></>, size: 100},
        {at: 'O Brasil pode', t: <span style={{color: GREEN}}>O BRASIL PODE APRENDER.</span>, size: 100},
        {at: 'Mas também', t: <span style={{color: RED_SOFT}}>OU HERDAR O ATRITO.</span>, size: 100},
      ],
    },
  ],
};

const F07cols: [Col, Col] = [
  UE('A Europa tem', [
    ['A Europa tem', <>{Y('7')} GATEKEEPERS</>],
    ['serviços', <>{Y('23')} SERVIÇOS</>],
    ['processos', <>{Y('7')} PROCESSOS</>],
    ['encerrados', <>{Y('2')} COM MULTA ATÉ ABR/2026</>],
  ], 'UNIÃO EUROPEIA · PLACAR'),
  BR('O Brasil tem', [
    ['O Brasil tem', <>{Y('1')} PROJETO APROVADO NA CÂMARA</>],
    ['trezentos', <>{Y('311 × 160')}</>],
    ['Relator', 'RELATOR: ALIEL MACHADO'],
    ['E uma estimativa', <>{Y('ATÉ R$ 50,6 BI')} (ESTIMATIVA)</>],
  ], 'BRASIL · PLACAR'),
];
export const F07: SlideCfg = {
  id: 'F07',
  bg: {tint: '#17302F'},
  k: ['A Europa tem', 'PLACAR DE CADA LADO', ACC],
  blocks: [
    {kind: 'node', render: (r) => <Compare r={r} cols={F07cols} y={170} size={54} />},
    {kind: 'stamp', pos: {x: 1220, y: 640}, at: 'Não é promessa', t: 'ESTUDO, NÃO PROMESSA', size: 50, rot: -6},
  ],
  src: 'Fontes: Comissão Europeia — revisão do DMA (28/04/2026) · Câmara (03/12/2026) · Ministério da Fazenda (estimativa)',
};

export const F08: SlideCfg = {
  id: 'F08',
  bg: {tint: '#152943'},
  blocks: [
    {
      kind: 'big',
      pos: {x: 0, y: 200, center: true},
      lines: [
        {at: 'A semelhança', t: <>A SEMELHANÇA É <span style={{color: GREEN}}>O ALVO.</span></>, size: 100},
        {at: 'A diferença é a fase', t: <>A DIFERENÇA É <span style={{color: ACC}}>A FASE.</span></>, size: 100},
        {at: 'E fase muda', t: 'E A FASE MUDA O TIPO DE ERRO.', size: 70, c: GRAY},
      ],
    },
  ],
};

export const F09: SlideCfg = {
  id: 'F09',
  bg: {tint: '#2A2333'},
  k: ['E tem uma diferença', 'UMA DIFERENÇA POLÍTICA', ACC],
  t: [['Isso separa', <>CONCORRÊNCIA <span style={{color: ACC}}>≠</span> MODERAÇÃO</>, 90]],
  blocks: [
    {
      kind: 'tags',
      pos: {x: 150, y: 360},
      cols: 2,
      ts: 44,
      ss: 28,
      h: 200,
      out: ['Isso é dado', -0.2],
      items: [
        {at: 'não regula', t: 'BRASIL: PL SEM CONTEÚDO', s: 'artigo veta obrigação que viole a liberdade de expressão', c: GREEN},
        {at: 'Na Europa', t: 'UE: DMA ≠ DSA', s: 'DMA = concorrência · DSA = conteúdo (leis separadas)', c: BLUE},
      ],
    },
    {
      kind: 'big',
      pos: {x: 150, y: 380},
      lines: [
        {at: 'Isso é dado', t: 'ISSO É DADO. NÃO É OPINIÃO.', size: 70, c: GRAY},
        {at: 'E separar', t: <span style={{color: ACC}}>SEPARAR É UMA ESCOLHA POLÍTICA.</span>, size: 80},
        {at: 'Não é detalhe', t: 'NÃO É DETALHE TÉCNICO.', size: 70},
      ],
    },
  ],
  src: 'Fontes: PL 4.675/2025 · Regulamentos (UE) 2022/1925 (DMA) e 2022/2065 (DSA)',
};

export const F10: SlideCfg = {
  id: 'F10',
  bg: {tint: '#0E1A1C'},
  blocks: [
    {
      kind: 'big',
      pos: {x: 0, y: 320, center: true},
      lines: [
        {at: 'Agora o veredito', t: <>AGORA, <span style={{color: ACC}}>O VEREDITO.</span></>, size: 130},
        {at: 'Sem torcida', t: 'SEM TORCIDA.', size: 80, c: GRAY},
      ],
    },
  ],
};
