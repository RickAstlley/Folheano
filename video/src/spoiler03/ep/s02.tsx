import React from 'react';
import {ACC, BLUE, COLD, GRAY, GREEN, PAPER, RED_SOFT, SlideCfg} from './parts';

// S02 — o PL 4.675/2025 de perto: quem é o Cade, critérios, obrigações, prazos, limites, estimativa e o caminho até a regra valer.

const PL_SRC = 'Fonte: PL 4.675/2025 — texto aprovado pela Câmara dos Deputados — 03/12/2026';

export const B01: SlideCfg = {
  id: 'B01',
  bg: {tint: '#17302F'},
  k: ['Agora olha', 'O TEXTO DE PERTO · PL 4.675/2025', ACC],
  t: [['Agora olha', 'O QUE O PROJETO CRIA', 92]],
  blocks: [
    {
      kind: 'list',
      pos: {x: 150, y: 290, w: 1100},
      size: 46,
      items: [
        {at: 'superintendência', mark: '1', t: <>NOVA ÁREA NO CADE <span style={{fontSize: '0.62em', color: GRAY}}>· Superintendência de Mercados Digitais</span></>},
        {at: 'designar', mark: '2', t: <>DESIGNA EMPRESAS <span style={{fontSize: '0.62em', color: GRAY}}>· “agentes de relevância sistêmica”</span></>},
        {at: 'impor', mark: '3', t: <>IMPÕE DEVERES <span style={{fontSize: '0.62em', color: GRAY}}>· antes do abuso</span></>},
      ],
    },
    {kind: 'stamp', pos: {x: 150, y: 560}, at: 'Modelo preventivo', t: 'MODELO PREVENTIVO', size: 64, rot: -4},
    {kind: 'big', pos: {x: 150, y: 680}, lines: [{at: 'Não é esperar', t: 'NÃO ESPERA O PROCESSO ACABAR:', size: 40, cond: true, c: GRAY}, {at: 'É agir antes', t: <span style={{color: ACC}}>AGE ANTES.</span>, size: 70}]},
  ],
  ficha: {
    at: ['Agora olha', 0.6],
    title: 'O QUE É O CADE',
    lines: [
      [['Agora olha', 0.9], 'Conselho Administrativo de Defesa Econômica'],
      [['Agora olha', 1.3], 'Autarquia federal · Lei 12.529/2011'],
      [['Agora olha', 1.7], 'Hoje: julga fusões e pune condutas caso a caso'],
      ['superintendência', 'Com o PL: ganha uma área só para mercados digitais'],
    ],
  },
  src: PL_SRC + ' · Lei 12.529/2011',
};

export const B02: SlideCfg = {
  id: 'B02',
  bg: {v: 'v03-celular-loja-apps.mp4', len: 57.96, from: 8, dim: 0.28, blur: 2},
  blocks: [
    {
      kind: 'big',
      pos: {x: 0, y: 260, center: true},
      lines: [
        {at: 'A lógica', t: 'A LÓGICA É ESSA', size: 56, cond: true, c: GRAY},
        {at: 'se a empresa', t: 'CONTROLA A PORTA DE ENTRADA?', size: 100},
        {at: 'ela tem', t: <span style={{color: ACC}}>TEM OBRIGAÇÃO DE PORTA.</span>, size: 120},
      ],
    },
  ],
  src: PL_SRC,
};

export const B03: SlideCfg = {
  id: 'B03',
  bg: {tint: '#152943'},
  k: ['Os critérios', 'QUEM ENTRA NA REGRA · CRITÉRIOS CUMULATIVOS', ACC],
  t: [['Precisa cumprir', 'PRECISA CUMPRIR TODOS', 84]],
  blocks: [
    {
      kind: 'list',
      pos: {x: 150, y: 330},
      size: 54,
      out: ['Mercados de', -0.3],
      items: [
        {at: 'Faturamento', t: <>FATURAMENTO: <span style={{color: ACC}}>R$ 50 BI</span> NO MUNDO OU <span style={{color: ACC}}>R$ 5 BI</span> NO BRASIL</>},
        {at: 'Atuar como', t: 'CONTROLADOR DE ACESSO OU ECOSSISTEMA'},
        {at: 'E ter', t: <>E <span style={{color: ACC}}>6 CARACTERÍSTICAS</span> AO MESMO TEMPO</>},
      ],
    },
    {
      kind: 'tags',
      pos: {x: 150, y: 300},
      cols: 3,
      ts: 50,
      ss: 32,
      h: 230,
      items: [
        {at: 'Mercados de', t: 'MÚLTIPLOS LADOS', s: 'liga quem vende a quem compra', c: ACC},
        {at: 'Poder de', t: 'EFEITOS DE REDE', s: 'quanto mais gente usa, mais difícil sair', c: ACC},
        {at: 'Integrações', t: 'INTEGRAÇÃO VERTICAL', s: 'é dona da vitrine e também vende nela', c: ACC},
        {at: 'Dependência', t: 'DEPENDÊNCIA DE TERCEIROS', s: 'quem vende ali não tem para onde ir', c: ACC},
        {at: 'Volume', t: 'MUITOS DADOS', s: 'sabe o que todo mundo procura', c: ACC},
        {at: 'Contestabilidade', t: 'POUCA CONTESTAÇÃO', s: 'é difícil um rival desafiar', c: ACC},
      ],
    },
  ],
  src: PL_SRC + ' · explicações em linguagem simples',
};

export const B04: SlideCfg = {
  id: 'B04',
  bg: {v: 'v10-celular-rua.mp4', len: 31.95, from: 2, dim: 0.3},
  blocks: [
    {
      kind: 'big',
      pos: {x: 150, y: 170},
      lines: [
        {at: 'Olha o tamanho', t: 'OLHA O TAMANHO DISSO', size: 56, cond: true, c: GRAY},
        {at: 'Não é qualquer', t: 'NÃO É QUALQUER EMPRESA.', size: 96},
        {at: 'É quem manda', t: <span style={{color: ACC}}>É QUEM MANDA NO FLUXO.</span>, size: 110},
      ],
    },
    {
      kind: 'list',
      pos: {x: 150, y: 600},
      size: 56,
      items: [
        {at: 'Quem decide quem aparece', t: 'QUEM DECIDE QUEM APARECE', mark: '?'},
        {at: 'Quem decide quem paga', t: 'QUEM DECIDE QUEM PAGA', mark: '?'},
      ],
    },
  ],
};

export const B05: SlideCfg = {
  id: 'B05',
  bg: {tint: '#17302F'},
  k: ['O que o Cade', 'O QUE O CADE PODERÁ EXIGIR', ACC],
  blocks: [
    {
      kind: 'tags',
      pos: {x: 150, y: 210},
      cols: 3,
      ts: 50,
      ss: 32,
      h: 240,
      items: [
        {at: 'Transparência', t: 'TRANSPARÊNCIA', s: 'regras, ranking e preço explicados', c: GREEN},
        {at: 'Interoperabilidade', t: 'INTEROPERABILIDADE', s: 'serviço de rival consegue conversar', c: GREEN},
        {at: 'Acesso a dados', t: 'ACESSO A DADOS', s: 'quem gera o dado consegue usar', c: GREEN},
        {at: 'Não discriminar', t: 'NÃO DISCRIMINAR', s: 'mesma regra para todo mundo', c: GREEN},
        {at: 'Proibição', t: 'SEM AUTOFAVORECIMENTO', s: <>"self-preferencing": pôr o próprio produto na frente</>, c: GREEN},
        {at: 'Telas de escolha', t: 'TELA DE ESCOLHA NEUTRA', s: 'você escolhe o padrão, sem empurrão', c: GREEN},
      ],
    },
  ],
  src: PL_SRC,
};

export const B06: SlideCfg = {
  id: 'B06',
  bg: {tint: '#152943'},
  k: ['A designação', 'QUANTO TEMPO DURA', ACC],
  t: [['A designação', 'DESIGNAÇÃO: ATÉ 6 ANOS', 92]],
  blocks: [
    {
      kind: 'ruler',
      pos: {x: 150, y: 300},
      at: ['A designação', 0.3],
      out: ['É um regime', -0.2],
      items: [
        {at: ['A designação', 0.4], f: 0.02, t: 'ANO 0', s: 'empresa designada', c: GREEN},
        {at: 'Revisão', f: 1 / 6, t: 'ANO 1', s: 'revisão da designação', c: ACC, up: false},
        {at: 'Obrigações', f: 2 / 6, t: 'ANO 2', s: 'obrigações reavaliadas', c: ACC},
        {at: ['A designação', 1.0], f: 0.98, t: 'ANO 6', s: 'fim do prazo máximo', c: BLUE, up: false},
      ],
    },
    {
      kind: 'big',
      pos: {x: 150, y: 330},
      lines: [
        {at: 'É um regime', t: 'É UM REGIME COM PRAZO.', size: 100},
        {at: 'Com revisão', t: <span style={{color: ACC}}>COM REVISÃO.</span>, size: 100},
        {at: 'Com acompanhamento', t: <span style={{color: GREEN}}>COM ACOMPANHAMENTO.</span>, size: 100},
      ],
    },
  ],
  src: PL_SRC,
};

export const B07: SlideCfg = {
  id: 'B07',
  bg: {v: 'v07-paulista-drone.mp4', len: 42.97, from: 6, dim: 0.26, blur: 3},
  k: ['Quem pode', 'QUEM PODE SER ATINGIDO · EXEMPLOS DO DEBATE', ACC],
  blocks: [
    {
      kind: 'tags',
      pos: {x: 150, y: 190},
      cols: 4,
      ts: 46,
      h: 110,
      items: [
        {at: 'Google', t: 'GOOGLE', c: COLD},
        {at: 'Apple', t: 'APPLE', c: COLD},
        {at: 'Microsoft', t: 'MICROSOFT', c: COLD},
        {at: 'Amazon', t: 'AMAZON', c: COLD},
        {at: 'Mercado', t: 'MERCADO LIVRE', c: COLD},
        {at: 'iFood', t: 'IFOOD', c: COLD},
        {at: 'Uber', t: 'UBER', c: COLD},
        {at: 'Airbnb', t: 'AIRBNB', c: COLD},
      ],
    },
    {
      kind: 'tags',
      pos: {x: 150, y: 480},
      cols: 4,
      ts: 36,
      h: 90,
      items: [
        {at: 'redes sociais', t: 'REDES SOCIAIS', c: BLUE},
        {at: 'nuvem', t: 'NUVEM', c: BLUE},
        {at: 'busca', t: 'BUSCA', c: BLUE},
        {at: 'publicidade', t: 'PUBLICIDADE DIGITAL', c: BLUE},
      ],
    },
    {kind: 'stamp', pos: {x: 520, y: 640}, at: 'A lista é ampla', t: 'NENHUMA FOI DESIGNADA AINDA', size: 64, rot: -4},
  ],
  src: 'Exemplos citados no debate do PL 4.675/2025 · a designação só vem depois da lei, caso a caso',
};

export const B08: SlideCfg = {
  id: 'B08',
  bg: {tint: '#2A2333'},
  k: ['Mas tem limite', 'MAS TEM LIMITE', ACC],
  blocks: [
    {
      kind: 'list',
      pos: {x: 150, y: 200},
      size: 58,
      out: ['Isso é importante', -0.2],
      items: [
        {at: 'conteúdo', t: 'NÃO REGULA CONTEÚDO', mark: '✕', markBg: RED_SOFT},
        {at: 'moderação', t: 'NÃO REGULA MODERAÇÃO DE REDES SOCIAIS', mark: '✕', markBg: RED_SOFT},
        {at: 'Tem artigo', t: 'ARTIGO VETA OBRIGAÇÃO QUE VIOLE A LIBERDADE DE EXPRESSÃO', mark: '§', markBg: ACC},
      ],
    },
    {
      kind: 'big',
      pos: {x: 0, y: 260, center: true},
      lines: [
        {at: 'Não é lei de conteúdo', t: <span style={{color: GRAY}}>NÃO É LEI DE CONTEÚDO.</span>, size: 96},
        {at: 'É lei de concorrência', t: <span style={{color: ACC}}>É LEI DE CONCORRÊNCIA E DE ACESSO.</span>, size: 96},
      ],
    },
  ],
  src: PL_SRC,
};

export const B09: SlideCfg = {
  id: 'B09',
  bg: {v: 'v02-congresso-brasilia.mp4', len: 10.75, dim: 0.26, blur: 3},
  k: ['E tem mais', 'ONDE O PL ESTÁ AGORA', GREEN],
  blocks: [
    {
      kind: 'steps',
      pos: {x: 150, y: 250},
      ts: 60,
      items: [
        {at: 'E tem mais', t: 'CÂMARA ✓', s: '03/12/2026 · 311 × 160', c: GREEN},
        {at: 'Falta o Senado', t: 'SENADO', s: 'falta votar'},
        {at: 'Falta sanção', t: 'SANÇÃO', s: 'falta a assinatura do presidente'},
      ],
    },
    {kind: 'stamp', pos: {x: 0, y: 560, center: true}, at: 'Não é lei', t: 'AINDA NÃO É LEI', size: 96, rot: -4},
  ],
  src: 'Fonte: Câmara dos Deputados — votação de 03/12/2026',
};

export const B10: SlideCfg = {
  id: 'B10',
  bg: {v: 'v08-reuniao-escritorio.mp4', len: 15.04, dim: 0.26, blur: 2},
  k: ['O estudo', 'ESTUDO DO MINISTÉRIO DA FAZENDA', ACC],
  blocks: [
    {kind: 'stats', pos: {x: 150, y: 170}, items: [{at: 'economia', txt: 'ATÉ R$ 50,6 BI', label: 'economia estimada para empresas brasileiras', size: 150}]},
    {kind: 'stamp', pos: {x: 1000, y: 230}, at: 'É uma estimativa', t: 'ESTIMATIVA', size: 76, rot: -7},
    {
      kind: 'big',
      pos: {x: 150, y: 560},
      lines: [
        {at: 'não é caixa', t: 'NÃO É CAIXA GARANTIDO. É PROJEÇÃO.', size: 60, cond: true, c: PAPER},
        {at: 'E projeção', t: <span style={{color: ACC}}>ORIENTA A ESCOLHA, NÃO FECHA O DEBATE.</span>, size: 64},
      ],
    },
  ],
  src: 'Fonte: Ministério da Fazenda — estimativa de impacto do PL 4.675/2025 (projeção, não valor garantido)',
};

export const B11: SlideCfg = {
  id: 'B11',
  bg: {tint: '#17302F'},
  k: ['E depois do Senado', 'O CAMINHO ATÉ A PRIMEIRA OBRIGAÇÃO', ACC],
  blocks: [
    {
      kind: 'steps',
      pos: {x: 110, y: 220, w: 1700},
      ts: 34,
      items: [
        {at: 'E depois do Senado', t: 'SENADO', c: GREEN},
        {at: 'sancionado', t: 'SANÇÃO', c: GREEN},
        {at: 'montar', t: 'NOVA ÁREA NO CADE'},
        {at: 'abrir os processos', t: 'PROCESSO DE DESIGNAÇÃO'},
        {at: 'Cada empresa', t: 'OBRIGAÇÕES', c: ACC},
      ],
    },
    {
      kind: 'big',
      pos: {x: 150, y: 460},
      lines: [
        {at: 'Ou seja', t: 'ENTRE A LEI E A PRIMEIRA OBRIGAÇÃO,', size: 74},
        {at: 'ainda tem caminho', t: <span style={{color: ACC}}>AINDA TEM CAMINHO.</span>, size: 96},
      ],
      out: ['A Europa já', -0.2],
    },
    {
      kind: 'big',
      pos: {x: 150, y: 460},
      lines: [
        {at: 'A Europa já', t: <span style={{color: BLUE}}>A EUROPA JÁ PERCORREU.</span>, size: 96},
        {at: 'com acertos', t: 'COM ACERTOS E COM ATRITO.', size: 74},
      ],
    },
  ],
  src: PL_SRC + ' · cada empresa só tem obrigação depois de designada',
};
