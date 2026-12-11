import React from 'react';
import {MiniTarja} from '../kit';
import {ACC, BLUE, COLD, GRAY, GREEN, PAPER, RED_SOFT, SlideCfg} from './parts';

// S04 — a Europa: o que é o DMA (≠ DSA), quem foi designado, limiares, obrigações, sanções e a revisão de 2026.

const DMA_SRC = 'Fonte: Comissão Europeia — Digital Markets Act, Regulamento (UE) 2022/1925';

export const D01: SlideCfg = {
  id: 'D01',
  bg: {v: 'v01-parlamento-europeu.mp4', len: 8.53, dim: 0.28, blur: 2},
  k: ['Olha a Europa', 'UNIÃO EUROPEIA · 27 PAÍSES', BLUE],
  t: [
    ['A lei é', 'DIGITAL MARKETS ACT', 110, PAPER],
    ['Regulamento', 'REGULAMENTO (UE) 2022/1925', 50, ACC],
  ],
  blocks: [
    {
      kind: 'tags',
      pos: {x: 150, y: 430},
      cols: 2,
      ts: 64,
      ss: 32,
      h: 190,
      items: [
        {at: 'O DMA é', t: 'DMA = CONCORRÊNCIA', s: 'quem controla a porta e como abre', c: ACC},
        {at: 'O DSA é', t: 'DSA = CONTEÚDO', s: 'Regulamento (UE) 2022/2065 · moderação', c: COLD},
      ],
    },
    {kind: 'stamp', pos: {x: 0, y: 680, center: true}, at: 'São coisas', t: 'NÃO CONFUNDIR', size: 70, rot: -4},
  ],
  src: DMA_SRC + ' · Digital Services Act, Regulamento (UE) 2022/2065',
};

export const D02: SlideCfg = {
  id: 'D02',
  bg: {tint: '#152943'},
  k: ['Em seis de setembro', '06/09/2023 · OS PRIMEIROS GATEKEEPERS', BLUE],
  t: [[['Em seis de setembro', 0.6], 'A COMISSÃO DESIGNOU 6', 72]],
  blocks: [
    {
      kind: 'tags',
      pos: {x: 150, y: 260},
      cols: 3,
      ts: 50,
      ss: 26,
      h: 128,
      items: [
        {at: 'Alphabet', t: 'ALPHABET', s: 'Google, YouTube, Android', c: BLUE},
        {at: 'Amazon', t: 'AMAZON', s: 'marketplace, anúncios', c: BLUE},
        {at: 'Apple', t: 'APPLE', s: 'iOS, App Store, Safari', c: BLUE},
        {at: 'ByteDance', t: 'BYTEDANCE', s: 'TikTok', c: BLUE},
        {at: 'Meta', t: 'META', s: 'Facebook, Instagram, WhatsApp', c: BLUE},
        {at: 'Microsoft', t: 'MICROSOFT', s: 'Windows, LinkedIn', c: BLUE},
      ],
    },
    {
      kind: 'tags',
      pos: {x: 150, y: 600},
      cols: 3,
      ts: 44,
      ss: 26,
      h: 128,
      items: [
        {at: 'serviços essenciais', t: '22 SERVIÇOS ESSENCIAIS', s: 'lojas, busca, redes, mensagens…', c: ACC},
        {at: 'Booking', t: 'BOOKING · 7º', s: 'designado em maio de 2024', c: GREEN},
        {at: 'X não', t: 'X (TWITTER)', s: 'avaliado e não designado', c: RED_SOFT, strike: ['X não', 0.4]},
      ],
    },
  ],
  src: 'Fonte: Comissão Europeia — decisões de designação (06/09/2023 e 13/05/2024) · X não designado (out/2024)',
};

export const D03: SlideCfg = {
  id: 'D03',
  bg: {tint: '#17302F'},
  k: ['Os limiares', 'QUEM VIRA GATEKEEPER · OS LIMIARES', BLUE],
  blocks: [
    {
      kind: 'stats',
      pos: {x: 150, y: 190, w: 1100},
      gap: 60,
      items: [
        {at: 'sete bilhões', txt: '€ 7,5 BI', label: 'FATURAMENTO NA UE', size: 92},
        {at: 'setenta e cinco', txt: '€ 75 BI', label: 'OU VALOR DE MERCADO', size: 92},
        {at: 'quarenta e cinco', txt: '45 MI', label: 'USUÁRIOS POR MÊS NA UE', size: 92},
      ],
    },
    {
      kind: 'big',
      pos: {x: 150, y: 560},
      lines: [
        {at: 'Quem passa', t: 'QUEM PASSA, ENTRA.', size: 80},
        {at: 'Quem entra', t: <span style={{color: ACC}}>QUEM ENTRA, TEM OBRIGAÇÃO.</span>, size: 80},
      ],
    },
  ],
  ficha: {
    at: ['quarenta e cinco', 0.8],
    y: 190,
    title: 'E AINDA',
    c: BLUE,
    lines: [
      [['quarenta e cinco', 1.1], '10 mil usuários empresariais por ano'],
      [['quarenta e cinco', 1.5], 'Serviço em pelo menos 3 países da UE'],
      [['quarenta e cinco', 1.9], 'Números batidos nos últimos 3 anos'],
    ],
  },
  src: DMA_SRC + ', art. 3',
};

export const D04: SlideCfg = {
  id: 'D04',
  bg: {tint: '#152943'},
  k: ['As obrigações valem', 'EM VIGOR DESDE 07/03/2024 · O QUE MUDOU', ACC],
  blocks: [
    {
      kind: 'tags',
      pos: {x: 150, y: 200},
      cols: 3,
      ts: 40,
      ss: 27,
      h: 190,
      items: [
        {at: 'Lojas alternativas', t: 'LOJAS ALTERNATIVAS', s: 'e instalar app de fora (sideloading)', c: GREEN},
        {at: 'Telas de escolha', t: 'TELA DE ESCOLHA', s: 'de navegador e de buscador', c: GREEN},
        {at: 'Proibição de self', t: 'SEM AUTOFAVORECIMENTO', s: '"self-preferencing" proibido', c: GREEN},
        {at: 'Proibição de combinar', t: 'DADOS SEPARADOS', s: 'cruzar entre serviços só com consentimento', c: GREEN},
        {at: 'Interoperabilidade', t: 'MENSAGENS ABERTAS', s: 'WhatsApp e Messenger falam com outros apps', c: GREEN},
        {at: 'Portabilidade', t: 'PORTABILIDADE', s: 'você leva seus dados', c: GREEN},
      ],
    },
  ],
  src: DMA_SRC + ', arts. 5, 6 e 7',
};

export const D05: SlideCfg = {
  id: 'D05',
  bg: {v: 'v06-rua-antuerpia.mp4', len: 16.73, dim: 0.3, blur: 2},
  k: ['É uma lista', 'UMA LISTA DE PORTAS', ACC],
  blocks: [
    {
      kind: 'list',
      pos: {x: 150, y: 190},
      size: 44,
      items: [
        {at: 'O usuário pode', t: 'INSTALAR DE OUTRO LUGAR', mark: '→', c: GREEN},
        {at: 'outro navegador', t: 'ESCOLHER OUTRO NAVEGADOR', mark: '→', c: GREEN},
        {at: 'outro buscador', t: 'ESCOLHER OUTRO BUSCADOR', mark: '→', c: GREEN},
        {at: 'levar', t: 'LEVAR OS DADOS', mark: '→', c: GREEN},
        {at: 'trocar mensagem', t: 'FALAR COM QUEM USA OUTRO APP', mark: '→', c: GREEN},
      ],
    },
    {
      kind: 'list',
      pos: {x: 1060, y: 270},
      size: 44,
      items: [
        {at: 'O gatekeeper', t: 'SE FAVORECER', mark: '✕', markBg: RED_SOFT},
        {at: 'Não pode juntar', t: 'JUNTAR DADOS SEM CONSENTIMENTO', mark: '✕', markBg: RED_SOFT},
      ],
    },
    {kind: 'box', pos: {x: 1060, y: 170}, at: 'O gatekeeper', t: 'O PORTEIRO NÃO PODE:', size: 44, bg: RED_SOFT, fg: PAPER},
  ],
  src: DMA_SRC,
};

export const D06: SlideCfg = {
  id: 'D06',
  bg: {tint: '#2A2333'},
  k: ['E a regra tem dente', 'E A REGRA TEM DENTE · AS SANÇÕES', ACC],
  blocks: [
    {
      kind: 'tags',
      pos: {x: 150, y: 200},
      cols: 4,
      ts: 74,
      ss: 28,
      h: 260,
      out: ['Na lei', -0.2],
      items: [
        {at: 'Multa de até', t: 'ATÉ 10%', s: 'do faturamento mundial', c: ACC},
        {at: 'Até vinte', t: 'ATÉ 20%', s: 'se a infração se repetir', c: ACC},
        {at: 'Multa diária', t: '5% / DIA', s: 'do faturamento médio diário, até cumprir', c: ACC},
        {at: 'remédios', t: 'VENDA DE PARTES', s: 'se o descumprimento for sistemático', c: RED_SOFT},
      ],
    },
    {
      kind: 'big',
      pos: {x: 150, y: 250},
      lines: [
        {at: 'Na lei', t: 'NA LEI, ESTÁ TUDO ESCRITO.', size: 96},
        {at: 'A pergunta', t: <span style={{color: ACC}}>QUANTO DISSO FOI USADO?</span>, size: 110},
      ],
    },
  ],
  src: DMA_SRC + ', arts. 18, 30 e 31',
};

export const D07: SlideCfg = {
  id: 'D07',
  bg: {v: 'v01-parlamento-europeu.mp4', len: 8.53, from: 2, dim: 0.24, blur: 4},
  k: ['Em vinte e oito', '28/04/2026 · REVISÃO OFICIAL DO DMA', BLUE],
  t: [['adequado', 'ADEQUADO À FINALIDADE', 100]],
  blocks: [
    {kind: 'stamp', pos: {x: 1220, y: 130}, at: 'Sem necessidade', t: 'SEM MUDANÇA', size: 60, rot: -7},
    {
      kind: 'stats',
      pos: {x: 150, y: 400},
      gap: 100,
      items: [
        {at: 'gatekeepers', v: 7, label: 'GATEKEEPERS', size: 150},
        {at: 'serviços', v: 23, label: 'SERVIÇOS', size: 150},
        {at: 'processos', v: 7, label: 'PROCESSOS', size: 150},
        {at: 'encerrados', v: 2, label: 'ENCERRADOS COM MULTA', size: 150, c: GREEN},
      ],
    },
  ],
  src: 'Fonte: Comissão Europeia — relatório de revisão do DMA, COM(2026) 178, 28/04/2026',
};

export const D08: SlideCfg = {
  id: 'D08',
  bg: {tint: '#17302F'},
  k: ['Olha o dado', 'NÃO É LEI PARADA', ACC],
  blocks: [
    {
      kind: 'list',
      pos: {x: 150, y: 190},
      size: 52,
      out: ['A Europa não', -0.2],
      items: [
        {at: 'Tem processo', t: 'PROCESSO', c: GREEN},
        {at: 'Tem multa', t: 'MULTA', c: GREEN},
        {at: 'Tem revisão', t: 'REVISÃO', c: GREEN},
      ],
    },
    {
      kind: 'list',
      pos: {x: 900, y: 190},
      size: 52,
      out: ['A Europa não', -0.2],
      items: [
        {at: 'recurso', t: 'RECURSO', mark: '!', markBg: RED_SOFT},
        {at: 'Tem atraso', t: 'ATRASO', mark: '!', markBg: RED_SOFT},
        {at: 'Tem empresa', t: 'EMPRESA RECLAMANDO', mark: '!', markBg: RED_SOFT},
      ],
    },
    {
      kind: 'big',
      pos: {x: 150, y: 200},
      lines: [
        {at: 'A Europa não', t: 'NÃO ACABOU COM AS GIGANTES.', size: 80, c: GRAY},
        {at: 'Ela colocou', t: 'COLOCOU REGRA NA PORTA.', size: 92},
        {at: 'E o teste', t: <span style={{color: ACC}}>O TESTE: A REGRA MUDA O COMPORTAMENTO?</span>, size: 60},
      ],
    },
  ],
  src: 'Fonte: Comissão Europeia — revisão do DMA (2026) · recursos no Tribunal Geral da UE',
};

export const D09: SlideCfg = {
  id: 'D09',
  bg: {v: 'v06-rua-antuerpia.mp4', len: 16.73, from: 6, dim: 0.3},
  blocks: [
    {
      kind: 'big',
      pos: {x: 150, y: 170},
      out: ['Agora repara', -0.2],
      lines: [
        {at: 'Agora vem', t: 'AGORA, A PARTE QUE NINGUÉM CONTA:', size: 70},
        {at: 'O outro lado', t: <span style={{color: RED_SOFT}}>O OUTRO LADO.</span>, size: 90},
        {at: 'As vitórias', t: <span style={{color: GREEN}}>AS VITÓRIAS CITADAS.</span>, size: 90},
        {at: 'E o atrito', t: <span style={{color: ACC}}>E O ATRITO.</span>, size: 90},
      ],
    },
    {
      kind: 'big',
      pos: {x: 150, y: 220},
      lines: [
        {at: 'Agora repara', t: 'NÃO É LEI CONTRA PRODUTO.', size: 90, c: GRAY},
        {at: 'É uma lei contra porteiro', t: <span style={{color: ACC}}>É CONTRA PORTEIRO QUE DECIDE O JOGO.</span>, size: 80},
        {at: 'Segura', t: 'SEGURA.', size: 110},
      ],
    },
  ],
  overlay: (r) => <MiniTarja at={r('Segura')} style={{right: 200, bottom: 300}} size={70} />,
};

